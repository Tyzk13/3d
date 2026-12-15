// O "cérebro" do mestre: conversa com o Claude e executa as ferramentas de dados e fichas.
import Anthropic from "@anthropic-ai/sdk";
import { SISTEMA } from "./prompt.js";
import { rolarExpressao, testeAtributo } from "./dados.js";
import { blocosDeReferencia } from "./livro.js";
import { salvar, resumoFicha } from "./campanha.js";

const client = new Anthropic();
const MODELO = process.env.CLAUDE_MODEL || "claude-opus-5-5";
const ESFORCO = process.env.CLAUDE_EFFORT || "medium";
const BETAS = ["server-side-fallback-2026-07-01", "compact-2026-01-12"];

const FERRAMENTAS = [
  {
    name: "teste_atributo",
    description:
      "Faz um teste de Ordem Paranormal: rola d20s iguais ao atributo e pega o maior (atributo 0: 2d20, pega o menor), soma o bônus e compara com a DT. Use para qualquer teste de perícia ou atributo de personagem ou NPC.",
    input_schema: {
      type: "object",
      properties: {
        quem: { type: "string", description: "Nome do personagem ou NPC que testa" },
        pericia: { type: "string", description: "Perícia ou atributo testado, ex.: Investigação" },
        atributo: { type: "integer", description: "Valor do atributo-base (0 a 5+)" },
        bonus: { type: "integer", description: "Bônus total somado (perícia, itens, etc.)" },
        dt: { type: "integer", description: "Dificuldade; omita em testes opostos" },
      },
      required: ["quem", "pericia", "atributo", "bonus"],
    },
  },
  {
    name: "rolar_dados",
    description: "Rola uma expressão de dados como 1d8+2, 2d6, 3d10-1. Use para dano, efeitos e tabelas.",
    input_schema: {
      type: "object",
      properties: {
        expressao: { type: "string" },
        motivo: { type: "string", description: "Para que é a rolagem, ex.: dano da faca" },
      },
      required: ["expressao", "motivo"],
    },
  },
  {
    name: "ver_fichas",
    description: "Mostra as fichas atuais de todos os personagens dos jogadores.",
    input_schema: { type: "object", properties: {} },
  },
  {
    name: "alterar_ficha",
    description:
      "Altera a ficha de um personagem: soma ou subtrai PV, PE e SAN (valores negativos para perder), adiciona/remove itens e condições, muda NEX ou acrescenta notas.",
    input_schema: {
      type: "object",
      properties: {
        personagem: { type: "string", description: "Nome do personagem" },
        pv: { type: "integer" },
        pe: { type: "integer" },
        san: { type: "integer" },
        nex: { type: "integer", description: "Novo valor de NEX" },
        adicionar_itens: { type: "array", items: { type: "string" } },
        remover_itens: { type: "array", items: { type: "string" } },
        adicionar_condicoes: { type: "array", items: { type: "string" } },
        remover_condicoes: { type: "array", items: { type: "string" } },
        nota: { type: "string" },
      },
      required: ["personagem"],
    },
  },
];

function acharFicha(campanha, nome) {
  const alvo = String(nome || "").trim().toLowerCase();
  return Object.values(campanha.fichas).find(
    (f) => f.nome.toLowerCase() === alvo || f.nome.toLowerCase().split(" ")[0] === alvo.split(" ")[0],
  );
}

function limitar(recurso, delta) {
  recurso.atual = Math.max(-recurso.max, Math.min(recurso.max, recurso.atual + delta));
}

function executar(campanha, nome, entrada, registro) {
  switch (nome) {
    case "teste_atributo": {
      const r = testeAtributo(entrada.atributo, entrada.bonus, entrada.dt);
      const dt = r.dt !== undefined ? ` vs DT ${r.dt} → ${r.sucesso ? "SUCESSO" : "FALHA"}` : "";
      registro.push(
        `${entrada.quem} — ${entrada.pericia}: [${r.rolagens.join(", ")}] (${r.regra}) ${r.escolhido} + ${r.bonus} = **${r.total}**${dt}`,
      );
      return r;
    }
    case "rolar_dados": {
      const r = rolarExpressao(entrada.expressao);
      registro.push(`${entrada.motivo}: ${r.detalhes} = **${r.total}**`);
      return r;
    }
    case "ver_fichas": {
      const fichas = Object.values(campanha.fichas);
      return fichas.length ? fichas : "Nenhum personagem criado ainda.";
    }
    case "alterar_ficha": {
      const f = acharFicha(campanha, entrada.personagem);
      if (!f) throw new Error(`Personagem "${entrada.personagem}" não encontrado.`);
      const mudancas = [];
      for (const k of ["pv", "pe", "san"]) {
        if (entrada[k]) {
          limitar(f[k], entrada[k]);
          mudancas.push(`${k.toUpperCase()} ${entrada[k] > 0 ? "+" : ""}${entrada[k]} (${f[k].atual}/${f[k].max})`);
        }
      }
      if (entrada.nex) {
        f.nex = entrada.nex;
        mudancas.push(`NEX ${f.nex}%`);
      }
      for (const i of entrada.adicionar_itens || []) f.inventario.push(i), mudancas.push(`+${i}`);
      for (const i of entrada.remover_itens || []) {
        f.inventario = f.inventario.filter((x) => x.toLowerCase() !== i.toLowerCase());
        mudancas.push(`-${i}`);
      }
      for (const c of entrada.adicionar_condicoes || []) f.condicoes.push(c), mudancas.push(`condição: ${c}`);
      for (const c of entrada.remover_condicoes || []) {
        f.condicoes = f.condicoes.filter((x) => x.toLowerCase() !== c.toLowerCase());
        mudancas.push(`sem ${c}`);
      }
      if (entrada.nota) f.notas = `${f.notas}\n${entrada.nota}`.trim();
      if (mudancas.length) registro.push(`${f.nome}: ${mudancas.join(", ")}`);
      return resumoFicha(f);
    }
    default:
      throw new Error(`Ferramenta desconhecida: ${nome}`);
  }
}

/** Monta a primeira mensagem da campanha (material de referência + abertura). */
export async function primeiraMensagem(campanha) {
  const referencias = await blocosDeReferencia(client);
  if (referencias.length) {
    referencias[referencias.length - 1].cache_control = { type: "ephemeral", ttl: "1h" };
  }
  const pedido = [
    "Uma nova mesa vai começar.",
    campanha.modo === "agentes"
      ? "Modo: os personagens são agentes da Ordo Realitas."
      : "Modo: MESA DE MUNDANOS. Os personagens são pessoas comuns, sem treinamento paranormal e sem a Ordem por trás. Siga as orientações de mesa de mundanos.",
    campanha.tema ? `Tema/aventura pedido pelo grupo: ${campanha.tema}.` : "",
    campanha.tom ? `Tom desejado: ${campanha.tom}.` : "",
    "Personagens até agora:",
    Object.values(campanha.fichas).map(resumoFicha).join("\n\n") || "(nenhum ainda)",
    "Faça a abertura da sessão: situe o grupo e termine pedindo a primeira decisão.",
  ]
    .filter(Boolean)
    .join("\n");
  return { role: "user", content: [...referencias, { type: "text", text: pedido }] };
}

/**
 * Envia uma nova mensagem dos jogadores ao mestre e devolve { texto, rolagens }.
 * O histórico é só acrescentado (nunca editado), como o raciocínio preservado exige.
 */
export async function rodada(campanha, mensagemUsuario) {
  campanha.historico.push(mensagemUsuario);
  const registro = [];
  let textoFinal = "";

  for (let passo = 0; passo < 12; passo++) {
    const resposta = await client.beta.messages.create({
      model: MODELO,
      max_tokens: 16000,
      betas: BETAS,
      fallbacks: "default",
      system: SISTEMA,
      tools: FERRAMENTAS,
      output_config: { effort: ESFORCO },
      context_management: { edits: [{ type: "compact_20260112" }] },
      cache_control: { type: "ephemeral" },
      messages: campanha.historico,
    });

    // guarda o conteúdo inteiro (raciocínio, ferramentas, compactação)
    campanha.historico.push({ role: "assistant", content: resposta.content });

    const textos = resposta.content.filter((b) => b.type === "text").map((b) => b.text);
    if (textos.length) textoFinal = textos.join("\n").trim();

    if (resposta.stop_reason === "refusal") {
      textoFinal =
        textoFinal ||
        "*(O mestre não conseguiu narrar esta cena. Tentem descrever a ação de outro jeito.)*";
      break;
    }
    if (resposta.stop_reason !== "tool_use") break;

    const resultados = [];
    for (const bloco of resposta.content) {
      if (bloco.type !== "tool_use") continue;
      try {
        const saida = executar(campanha, bloco.name, bloco.input ?? {}, registro);
        resultados.push({
          type: "tool_result",
          tool_use_id: bloco.id,
          content: typeof saida === "string" ? saida : JSON.stringify(saida),
        });
      } catch (erro) {
        resultados.push({
          type: "tool_result",
          tool_use_id: bloco.id,
          content: String(erro.message || erro),
          is_error: true,
        });
      }
    }
    campanha.historico.push({ role: "user", content: resultados });
  }

  salvar(campanha);
  return { texto: textoFinal, rolagens: registro };
}
