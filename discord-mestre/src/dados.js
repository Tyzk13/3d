// Rolagens de dados. As rolagens acontecem aqui no código (não na IA),
// para que os resultados sejam justos e verificáveis pelos jogadores.
import { randomInt } from "node:crypto";

export function d(lados) {
  return randomInt(1, lados + 1);
}

/**
 * Rola uma expressão como "2d6+3", "1d20", "3d8-1+1d4".
 * Retorna { total, detalhes } ou lança erro se a expressão for inválida.
 */
export function rolarExpressao(expr) {
  const limpa = String(expr).replace(/\s+/g, "").toLowerCase();
  if (!/^[+-]?(\d*d\d+|\d+)([+-](\d*d\d+|\d+))*$/.test(limpa)) {
    throw new Error(`Expressão inválida: "${expr}". Use algo como 2d6+3.`);
  }
  const termos = limpa.match(/[+-]?(\d*d\d+|\d+)/g);
  let total = 0;
  const partes = [];
  for (const termo of termos) {
    const sinal = termo.startsWith("-") ? -1 : 1;
    const t = termo.replace(/^[+-]/, "");
    if (t.includes("d")) {
      const [qtdTxt, ladosTxt] = t.split("d");
      const qtd = qtdTxt === "" ? 1 : Number(qtdTxt);
      const lados = Number(ladosTxt);
      if (qtd < 1 || qtd > 100 || lados < 2 || lados > 1000) {
        throw new Error("Use de 1 a 100 dados, com 2 a 1000 lados.");
      }
      const rolagens = Array.from({ length: qtd }, () => d(lados));
      const soma = rolagens.reduce((a, b) => a + b, 0);
      total += sinal * soma;
      partes.push(`${sinal < 0 ? "-" : ""}${qtd}d${lados} [${rolagens.join(", ")}]`);
    } else {
      total += sinal * Number(t);
      partes.push(`${sinal < 0 ? "-" : "+"}${t}`);
    }
  }
  return { total, detalhes: partes.join(" ") };
}

/**
 * Teste no estilo Ordem Paranormal: rola d20s iguais ao valor do atributo
 * e fica com o maior. Atributo 0 rola 2d20 e fica com o menor.
 * O bônus (perícia treinada etc.) é somado ao resultado.
 */
export function testeAtributo(atributo, bonus = 0, dt = null) {
  const valor = Math.max(0, Math.min(10, Math.floor(Number(atributo) || 0)));
  const qtd = valor === 0 ? 2 : valor;
  const rolagens = Array.from({ length: qtd }, () => d(20));
  const escolhido = valor === 0 ? Math.min(...rolagens) : Math.max(...rolagens);
  const total = escolhido + Number(bonus || 0);
  const resultado = {
    rolagens,
    escolhido,
    regra: valor === 0 ? "2d20, pega o menor" : `${qtd}d20, pega o maior`,
    bonus: Number(bonus || 0),
    total,
    natural20: escolhido === 20,
    natural1: escolhido === 1,
  };
  if (dt !== null && dt !== undefined) {
    resultado.dt = Number(dt);
    resultado.sucesso = total >= Number(dt);
  }
  return resultado;
}
