// Bot de Discord que mestra Ordem Paranormal.
import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import { Client, GatewayIntentBits, Events, Partials } from "discord.js";
import * as campanhas from "./campanha.js";
import { rodada, primeiraMensagem } from "./mestre.js";
import { rolarExpressao, testeAtributo } from "./dados.js";
import { listarMaterial } from "./livro.js";
import * as voz from "./voz.js";

const ESPERA = Number(process.env.ESPERA_SEGUNDOS || 6) * 1000;

const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ],
  partials: [Partials.Channel],
});

// ---------- envio de mensagens ----------

function dividir(texto, max = 1900) {
  const partes = [];
  let resto = texto;
  while (resto.length > max) {
    let corte = resto.lastIndexOf("\n", max);
    if (corte < max / 2) corte = resto.lastIndexOf(" ", max);
    if (corte < 1) corte = max;
    partes.push(resto.slice(0, corte));
    resto = resto.slice(corte).trimStart();
  }
  if (resto) partes.push(resto);
  return partes;
}

async function enviarNarracao(canal, { texto, rolagens }) {
  const corpo = [texto, rolagens.length ? `\n🎲 ${rolagens.join("\n🎲 ")}` : ""].join("").trim();
  for (const parte of dividir(corpo || "*(silêncio)*")) await canal.send(parte);
  if (canal.guild) voz.falar(canal.guild.id, texto);
}

function erroAmigavel(e) {
  if (e instanceof Anthropic.AuthenticationError) return "A chave da Anthropic (ANTHROPIC_API_KEY) está errada.";
  if (e instanceof Anthropic.RateLimitError) return "Limite de uso da API atingido. Esperem um pouco e tentem de novo.";
  if (e instanceof Anthropic.APIError) return `A IA respondeu com erro ${e.status}. Tentem de novo.`;
  return "Algo deu errado do lado do mestre. Tentem de novo.";
}

// ---------- fila por canal: junta mensagens dos jogadores e responde uma vez ----------

const filas = new Map(); // canalId -> { mensagens: [], timer, ocupado }

function enfileirar(canal, linha) {
  let f = filas.get(canal.id);
  if (!f) filas.set(canal.id, (f = { mensagens: [], timer: null, ocupado: false }));
  f.mensagens.push(linha);
  clearTimeout(f.timer);
  f.timer = setTimeout(() => processar(canal), ESPERA);
}

async function processar(canal) {
  const f = filas.get(canal.id);
  if (!f || f.ocupado || !f.mensagens.length) return;
  const campanha = campanhas.carregar(canal.id);
  if (!campanha?.ativa) return void (f.mensagens = []);
  f.ocupado = true;
  const lote = f.mensagens.splice(0);
  try {
    await canal.sendTyping();
    const digitando = setInterval(() => canal.sendTyping().catch(() => {}), 8000);
    try {
      const r = await rodada(campanha, { role: "user", content: lote.join("\n") });
      await enviarNarracao(canal, r);
    } finally {
      clearInterval(digitando);
    }
  } catch (e) {
    console.error(e);
    await canal.send(`⚠️ ${erroAmigavel(e)}`);
  } finally {
    f.ocupado = false;
    if (f.mensagens.length) processar(canal);
  }
}

bot.on(Events.MessageCreate, (msg) => {
  if (msg.author.bot || !msg.content.trim()) return;
  if (msg.content.startsWith("//")) return; // conversa entre jogadores, o mestre ignora
  const campanha = campanhas.carregar(msg.channelId);
  if (!campanha?.ativa) return;
  const ficha = campanha.fichas[msg.author.id];
  const quem = `${msg.member?.displayName || msg.author.username} → ${ficha ? ficha.nome : "sem personagem"}`;
  enfileirar(msg.channel, `[${quem}]: ${msg.content}`);
});

// ---------- comandos ----------

async function cmdMesa(i) {
  const sub = i.options.getSubcommand();
  const canalId = i.channelId;
  let campanha = campanhas.carregar(canalId);

  if (sub === "iniciar") {
    if (campanha) {
      return i.reply({ content: "Já existe uma campanha aqui. Use `/mesa retomar` ou `/mesa apagar`.", ephemeral: true });
    }
    campanha = campanhas.nova(canalId, {
      tema: i.options.getString("tema"),
      tom: i.options.getString("tom"),
      modo: i.options.getString("modo") || "mundano",
    });
    campanhas.salvar(campanha);
    await i.reply("🕯️ A mesa foi aberta. Celbit está preparando a cena…\n*Dica: criem as fichas com `/ficha criar`. Mensagens que começam com `//` o mestre ignora.*");
    try {
      await i.channel.sendTyping();
      const r = await rodada(campanha, await primeiraMensagem(campanha));
      await enviarNarracao(i.channel, r);
    } catch (e) {
      console.error(e);
      await i.channel.send(`⚠️ ${erroAmigavel(e)}`);
    }
    return;
  }
  if (!campanha) return i.reply({ content: "Não há campanha neste canal. Use `/mesa iniciar`.", ephemeral: true });

  if (sub === "pausar") {
    campanha.ativa = false;
    campanhas.salvar(campanha);
    voz.calar(i.guildId);
    return i.reply("⏸️ Mesa pausada. O mestre não vai responder até `/mesa retomar`.");
  }
  if (sub === "retomar") {
    campanha.ativa = true;
    campanhas.salvar(campanha);
    await i.reply("▶️ Mesa retomada.");
    enfileirar(i.channel, "(fora do jogo) Estamos voltando de uma pausa. Faça um resumo curto de onde paramos e retome a cena.");
    return;
  }
  if (sub === "apagar") {
    campanhas.apagar(canalId);
    return i.reply("🗑️ Campanha apagada.");
  }
  if (sub === "material") {
    const m = listarMaterial();
    return i.reply({
      content: `**Regras:** ${m.regras.join(", ") || "nenhuma"}\n**Livro/aventura:** ${m.livro.join(", ") || "nenhum — coloque PDFs/textos na pasta livro/ e reinicie a campanha"}`,
      ephemeral: true,
    });
  }
}

async function cmdFicha(i) {
  const sub = i.options.getSubcommand();
  const campanha = campanhas.carregar(i.channelId);
  if (!campanha) return i.reply({ content: "Primeiro comece a mesa com `/mesa iniciar`.", ephemeral: true });

  if (sub === "criar") {
    const dados = {
      nome: i.options.getString("nome"),
      classe: i.options.getString("classe"),
      origem: i.options.getString("origem") || "",
      agi: i.options.getInteger("agi"),
      for: i.options.getInteger("for"),
      int: i.options.getInteger("int"),
      pre: i.options.getInteger("pre"),
      vig: i.options.getInteger("vig"),
      profissao: i.options.getString("profissao") || "",
      pericias: (i.options.getString("pericias") || "").split(",").map((s) => s.trim()).filter(Boolean),
    };
    const atributos = { VIG: dados.vig, PRE: dados.pre };
    Object.assign(dados, campanhas.statusIniciais(dados.classe, atributos));
    for (const k of ["pv", "pe", "san"]) {
      const v = i.options.getInteger(k);
      if (v !== null) dados[k] = v;
    }
    const ficha = campanhas.fichaPadrao(i.user.id, i.member?.displayName || i.user.username, dados);
    campanha.fichas[i.user.id] = ficha;
    campanhas.salvar(campanha);
    await i.reply(`📜 Ficha criada:\n${campanhas.resumoFicha(ficha)}`);
    if (campanha.historico.length) {
      enfileirar(i.channel, `(fora do jogo) Novo personagem entrou na mesa:\n${campanhas.resumoFicha(ficha)}\nApresente-o na cena quando fizer sentido.`);
    }
    return;
  }
  if (sub === "ver") {
    const alvo = i.options.getUser("jogador") || i.user;
    const ficha = campanha.fichas[alvo.id];
    return i.reply({ content: ficha ? campanhas.resumoFicha(ficha) : "Essa pessoa ainda não tem ficha.", ephemeral: true });
  }
  if (sub === "todas") {
    const todas = Object.values(campanha.fichas).map(campanhas.resumoFicha).join("\n\n");
    return i.reply(todas || "Ninguém criou ficha ainda.");
  }
}

async function cmdRolar(i) {
  try {
    const r = rolarExpressao(i.options.getString("dados"));
    await i.reply(`🎲 ${r.detalhes} = **${r.total}**`);
  } catch (e) {
    await i.reply({ content: e.message, ephemeral: true });
  }
}

async function cmdTeste(i) {
  const r = testeAtributo(i.options.getInteger("atributo"), i.options.getInteger("bonus") || 0, i.options.getInteger("dt"));
  const pericia = i.options.getString("pericia") || "Teste";
  const dt = r.dt !== undefined ? ` vs DT ${r.dt} → **${r.sucesso ? "SUCESSO" : "FALHA"}**` : "";
  const linha = `${pericia}: [${r.rolagens.join(", ")}] (${r.regra}) ${r.escolhido} + ${r.bonus} = **${r.total}**${dt}`;
  await i.reply(`🎲 ${linha}`);
  // o mestre fica sabendo da rolagem feita pelo jogador
  const campanha = campanhas.carregar(i.channelId);
  if (campanha?.ativa && campanha.historico.length) {
    const ficha = campanha.fichas[i.user.id];
    enfileirar(i.channel, `[${i.member?.displayName || i.user.username} → ${ficha?.nome || "sem personagem"}] rolou com /teste: ${linha.replace(/\*/g, "")}`);
  }
}

async function cmdVoz(i) {
  const sub = i.options.getSubcommand();
  if (sub === "entrar") {
    const canal = i.member?.voice?.channel;
    if (!canal) return i.reply({ content: "Entre num canal de voz primeiro.", ephemeral: true });
    await i.deferReply();
    try {
      await voz.entrar(canal);
      await i.editReply(`🔊 Entrei em **${canal.name}**. Vou narrar em voz alta.`);
      voz.falar(i.guildId, "Boa noite. Aqui é o Celbit, e a mesa está pronta.");
    } catch (e) {
      console.error(e);
      await i.editReply("Não consegui entrar no canal de voz (confira as permissões Conectar e Falar).");
    }
    return;
  }
  if (sub === "sair") {
    voz.sair(i.guildId);
    return i.reply("🔇 Saí do canal de voz.");
  }
  if (sub === "calar") {
    voz.calar(i.guildId);
    return i.reply({ content: "🤫", ephemeral: true });
  }
}

const tratadores = { mesa: cmdMesa, ficha: cmdFicha, rolar: cmdRolar, teste: cmdTeste, voz: cmdVoz };

bot.on(Events.InteractionCreate, async (i) => {
  if (!i.isChatInputCommand()) return;
  try {
    await tratadores[i.commandName]?.(i);
  } catch (e) {
    console.error(e);
    const msg = { content: "⚠️ Erro ao executar o comando.", ephemeral: true };
    if (i.deferred || i.replied) await i.followUp(msg).catch(() => {});
    else await i.reply(msg).catch(() => {});
  }
});

bot.once(Events.ClientReady, (c) => console.log(`Celbit online como ${c.user.tag}`));

if (!process.env.DISCORD_TOKEN) {
  console.error("Preencha DISCORD_TOKEN no arquivo .env (veja o README).");
  process.exit(1);
}
bot.login(process.env.DISCORD_TOKEN);
