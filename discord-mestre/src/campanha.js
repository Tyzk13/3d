// Guarda o estado de cada mesa (uma por canal do Discord) em arquivos JSON.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const PASTA = path.join(aqui, "..", "campanhas");

function arquivo(canalId) {
  return path.join(PASTA, `${canalId.replace(/\D/g, "")}.json`);
}

export function carregar(canalId) {
  try {
    return JSON.parse(fs.readFileSync(arquivo(canalId), "utf8"));
  } catch {
    return null;
  }
}

export function salvar(campanha) {
  fs.mkdirSync(PASTA, { recursive: true });
  const destino = arquivo(campanha.canalId);
  const tmp = `${destino}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(campanha, null, 2));
  fs.renameSync(tmp, destino);
}

export function apagar(canalId) {
  fs.rmSync(arquivo(canalId), { force: true });
}

export function nova(canalId, { tema, tom, modo }) {
  return {
    canalId,
    modo: modo || "mundano",
    tema: tema || "",
    tom: tom || "",
    criadaEm: new Date().toISOString(),
    ativa: true,
    fichas: {}, // jogadorId -> ficha
    historico: [], // mensagens no formato da API (só acrescentamos, nunca editamos)
  };
}

export function fichaPadrao(jogadorId, jogadorNome, dados) {
  return {
    jogadorId,
    jogadorNome,
    nome: dados.nome,
    classe: dados.classe,
    origem: dados.origem || "",
    nex: dados.nex ?? (dados.classe === "Mundano" ? 0 : 5),
    profissao: dados.profissao || "",
    atributos: {
      AGI: dados.agi ?? 1,
      FOR: dados.for ?? 1,
      INT: dados.int ?? 1,
      PRE: dados.pre ?? 1,
      VIG: dados.vig ?? 1,
    },
    pv: { atual: dados.pv, max: dados.pv },
    pe: { atual: dados.pe, max: dados.pe },
    san: { atual: dados.san, max: dados.san },
    pericias: dados.pericias || [],
    inventario: [],
    condicoes: [],
    notas: "",
  };
}

/** Valores iniciais aproximados por classe (NEX 5%). */
export function statusIniciais(classe, atributos) {
  const vig = atributos.VIG;
  const pre = atributos.PRE;
  switch (classe) {
    case "Mundano":
      // pessoa comum: valores de referência baixos; use os do livro com /ficha criar pv: pe: san:
      return { pv: 8 + vig, pe: 1 + pre, san: 12 };
    case "Combatente":
      return { pv: 20 + vig, pe: 2 + pre, san: 12 };
    case "Especialista":
      return { pv: 16 + vig, pe: 3 + pre, san: 16 };
    case "Ocultista":
      return { pv: 12 + vig, pe: 4 + pre, san: 20 };
    default:
      return { pv: 16 + vig, pe: 3 + pre, san: 16 };
  }
}

export function resumoFicha(f) {
  const a = f.atributos;
  return [
    `**${f.nome}** — ${f.classe}${f.profissao ? `, ${f.profissao}` : ""}${f.origem ? ` (${f.origem})` : ""}${f.classe === "Mundano" ? "" : `, NEX ${f.nex}%`}  · jogador: ${f.jogadorNome}`,
    `AGI ${a.AGI} · FOR ${a.FOR} · INT ${a.INT} · PRE ${a.PRE} · VIG ${a.VIG}`,
    `PV ${f.pv.atual}/${f.pv.max} · PE ${f.pe.atual}/${f.pe.max} · SAN ${f.san.atual}/${f.san.max}`,
    f.pericias.length ? `Perícias: ${f.pericias.join(", ")}` : null,
    f.inventario.length ? `Inventário: ${f.inventario.join(", ")}` : null,
    f.condicoes.length ? `Condições: ${f.condicoes.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
