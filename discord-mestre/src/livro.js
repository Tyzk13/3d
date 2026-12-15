// Carrega o material de referência que o mestre usa:
//  - regras/ (resumo das regras que vem com o bot)
//  - livro/  (PDFs, .txt ou .md que VOCÊS colocam: o livro de regras e a aventura/história)
// PDFs são enviados uma vez para a Files API da Anthropic e reaproveitados pelo file_id.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { toFile } from "@anthropic-ai/sdk";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.join(aqui, "..");
const PASTA_REGRAS = path.join(RAIZ, "regras");
const PASTA_LIVRO = path.join(RAIZ, "livro");
const CACHE_UPLOADS = path.join(RAIZ, "campanhas", "_uploads.json");

function lerTextos(pasta) {
  if (!fs.existsSync(pasta)) return [];
  return fs
    .readdirSync(pasta)
    .filter((n) => /\.(md|txt)$/i.test(n) && !/^LEIA-ME/i.test(n))
    .sort()
    .map((n) => ({ nome: n, texto: fs.readFileSync(path.join(pasta, n), "utf8") }));
}

function hashArquivo(caminho) {
  return crypto.createHash("sha256").update(fs.readFileSync(caminho)).digest("hex");
}

/**
 * Devolve os blocos de conteúdo (documentos) com todo o material de referência.
 * Vão na primeira mensagem da campanha e ficam em cache entre as rodadas.
 */
export async function blocosDeReferencia(client) {
  const blocos = [];

  for (const { nome, texto } of lerTextos(PASTA_REGRAS)) {
    blocos.push({
      type: "document",
      source: { type: "text", media_type: "text/plain", data: texto },
      title: `Resumo de regras (${nome})`,
    });
  }

  for (const { nome, texto } of lerTextos(PASTA_LIVRO)) {
    blocos.push({
      type: "document",
      source: { type: "text", media_type: "text/plain", data: texto },
      title: `Livro: ${nome}`,
    });
  }

  if (fs.existsSync(PASTA_LIVRO)) {
    const pdfs = fs.readdirSync(PASTA_LIVRO).filter((n) => /\.pdf$/i.test(n)).sort();
    let cache = {};
    try {
      cache = JSON.parse(fs.readFileSync(CACHE_UPLOADS, "utf8"));
    } catch {}
    for (const nome of pdfs) {
      const caminho = path.join(PASTA_LIVRO, nome);
      const hash = hashArquivo(caminho);
      let fileId = cache[hash];
      if (!fileId) {
        console.log(`Enviando ${nome} para a Files API (só na primeira vez)...`);
        const enviado = await client.files.upload({
          file: await toFile(fs.createReadStream(caminho), nome, { type: "application/pdf" }),
        });
        fileId = enviado.id;
        cache[hash] = fileId;
        fs.mkdirSync(path.dirname(CACHE_UPLOADS), { recursive: true });
        fs.writeFileSync(CACHE_UPLOADS, JSON.stringify(cache, null, 2));
      }
      blocos.push({
        type: "document",
        source: { type: "file", file_id: fileId },
        title: `Livro: ${nome}`,
      });
    }
  }

  return blocos;
}

export function listarMaterial() {
  const regras = fs.existsSync(PASTA_REGRAS) ? fs.readdirSync(PASTA_REGRAS) : [];
  const livro = fs.existsSync(PASTA_LIVRO)
    ? fs.readdirSync(PASTA_LIVRO).filter((n) => /\.(pdf|md|txt)$/i.test(n) && !/^LEIA-ME/i.test(n))
    : [];
  return { regras, livro };
}
