// Voz do mestre: transforma o texto em fala (pt-BR) e toca no canal de voz do Discord.
// Usa as vozes neurais do Microsoft Edge (gratuitas, sem chave).
import {
  joinVoiceChannel,
  createAudioPlayer,
  createAudioResource,
  AudioPlayerStatus,
  VoiceConnectionStatus,
  entersState,
  getVoiceConnection,
  StreamType,
} from "@discordjs/voice";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const VOZ = process.env.VOZ_MESTRE || "pt-BR-AntonioNeural";
const VELOCIDADE = process.env.VOZ_VELOCIDADE || "-5%";
const TOM = process.env.VOZ_TOM || "-8Hz";

const salas = new Map(); // guildId -> { player, fila, tocando }

function escaparXml(t) {
  return t.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);
}

/** Tira markdown, emojis e a linha de regras (🎲) para a fala soar natural. */
export function textoParaFala(texto) {
  return texto
    .split("\n")
    .filter((l) => !l.trim().startsWith("🎲"))
    .join("\n")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[*_`~>#|]/g, "")
    .replace(/\[(.*?)\]\(.*?\)/g, "$1")
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

/** Quebra em pedaços de até ~800 caracteres, cortando em fim de frase. */
function pedacos(texto, max = 800) {
  const frases = texto.match(/[^.!?…\n]+[.!?…]*\s*/g) || [texto];
  const saida = [];
  let atual = "";
  for (const f of frases) {
    if ((atual + f).length > max && atual) {
      saida.push(atual.trim());
      atual = "";
    }
    atual += f;
  }
  if (atual.trim()) saida.push(atual.trim());
  return saida;
}

async function sintetizar(texto) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOZ, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(escaparXml(texto), { rate: VELOCIDADE, pitch: TOM });
  const partes = [];
  for await (const p of audioStream) partes.push(p);
  tts.close();
  return Buffer.concat(partes);
}

export async function entrar(canalDeVoz) {
  const conexao = joinVoiceChannel({
    channelId: canalDeVoz.id,
    guildId: canalDeVoz.guild.id,
    adapterCreator: canalDeVoz.guild.voiceAdapterCreator,
    selfDeaf: true,
  });
  await entersState(conexao, VoiceConnectionStatus.Ready, 20_000);
  const player = createAudioPlayer();
  conexao.subscribe(player);
  const sala = { player, fila: [], tocando: false };
  player.on("error", (e) => console.error("Erro no áudio:", e.message));
  salas.set(canalDeVoz.guild.id, sala);
  return conexao;
}

export function sair(guildId) {
  getVoiceConnection(guildId)?.destroy();
  salas.delete(guildId);
}

export function estaNaVoz(guildId) {
  return salas.has(guildId);
}

async function tocarFila(sala) {
  if (sala.tocando) return;
  sala.tocando = true;
  // sintetiza o próximo pedaço enquanto o atual toca
  let proximo = sala.fila.length ? sintetizar(sala.fila.shift()) : null;
  while (proximo) {
    let audio;
    try {
      audio = await proximo;
    } catch (e) {
      console.error("Falha ao gerar voz:", e.message);
      audio = null;
    }
    proximo = sala.fila.length ? sintetizar(sala.fila.shift()) : null;
    if (!audio) continue;
    const { Readable } = await import("node:stream");
    sala.player.play(createAudioResource(Readable.from(audio), { inputType: StreamType.Arbitrary }));
    await entersState(sala.player, AudioPlayerStatus.Playing, 10_000).catch(() => {});
    await new Promise((ok) => {
      if (sala.player.state.status === AudioPlayerStatus.Idle) return ok();
      sala.player.once(AudioPlayerStatus.Idle, ok);
    });
  }
  sala.tocando = false;
}

/** Coloca o texto na fila de fala do servidor (se o bot estiver num canal de voz). */
export function falar(guildId, texto) {
  const sala = salas.get(guildId);
  if (!sala) return;
  const limpo = textoParaFala(texto);
  if (!limpo) return;
  sala.fila.push(...pedacos(limpo));
  tocarFila(sala).catch((e) => console.error("Erro na fala:", e));
}

export function calar(guildId) {
  const sala = salas.get(guildId);
  if (!sala) return;
  sala.fila.length = 0;
  sala.player.stop(true);
}
