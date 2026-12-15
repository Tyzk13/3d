import test from "node:test";
import assert from "node:assert/strict";
import { rolarExpressao, testeAtributo } from "../src/dados.js";
import { textoParaFala } from "../src/voz.js";

test("expressão de dados fica dentro dos limites", () => {
  for (let i = 0; i < 500; i++) {
    const r = rolarExpressao("2d6+3");
    assert.ok(r.total >= 5 && r.total <= 15);
  }
  assert.equal(rolarExpressao("4").total, 4);
  assert.throws(() => rolarExpressao("abc"));
});

test("teste de atributo pega o maior, e com 0 pega o menor de 2d20", () => {
  for (let i = 0; i < 300; i++) {
    const r = testeAtributo(3, 5, 15);
    assert.equal(r.rolagens.length, 3);
    assert.equal(r.escolhido, Math.max(...r.rolagens));
    assert.equal(r.total, r.escolhido + 5);
    assert.equal(r.sucesso, r.total >= 15);
    const z = testeAtributo(0);
    assert.equal(z.rolagens.length, 2);
    assert.equal(z.escolhido, Math.min(...z.rolagens));
  }
});

test("fala ignora a linha de dados e o markdown", () => {
  const t = textoParaFala("A porta **range**.\n🎲 Percepção: 12");
  assert.equal(t, "A porta range.");
});
