import test from 'node:test';
import assert from 'node:assert/strict';
import { UNIDADES, ORDEM, MODULOS, unidadesDoModulo } from '../js/conteudo/unidades.js';

test('40 unidades, 5 por módulo', () => {
  assert.equal(ORDEM.length, 40);
  for (const m of MODULOS) assert.equal(unidadesDoModulo(m.id).length, 5, m.id);
});
test('cada unidade tem as 5 fases e perguntas com uma resposta certa', () => {
  for (const id of ORDEM) {
    const u = UNIDADES[id];
    assert.deepEqual(u.fases.map((f) => f.nome), ['Conheça', 'Faça igual', 'Varie', 'Sem ajuda', 'Desafio'], id);
    for (const f of u.fases) for (const t of f.telas) if (t.tipo === 'escolha') {
      assert.equal(t.opcoes.filter((o) => o.certo).length, 1, id + ' ' + t.pergunta);
      assert.ok(t.opcoes.length >= 2);
    }
  }
});
