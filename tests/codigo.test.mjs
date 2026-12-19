import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSOES } from '../js/conteudo/missoes.js';
import { gerarLinhas, montarCodigo } from '../js/codigo_slots.js';
import { criarArduino } from '../js/vm.js';
import { planejarKit, conferirMontagem } from '../js/kit.js';

for (const m of MISSOES) {
  test(`${m.id}: espaços do código montam a solução e ela compila`, () => {
    for (const q of [3, 5, 8]) {
      const L = gerarLinhas(m.solucao, q, m.linhas);
      const slots = L.flatMap((l) => l.partes.filter((p) => typeof p === 'object'));
      assert.ok(slots.length >= 1, 'sem espaços');
      for (const s of slots) assert.ok(s.opcoes.includes(s.certo) && s.opcoes.length >= 2, JSON.stringify(s));
      const cod = montarCodigo(L, slots.map((s) => s.certo));
      assert.equal(cod.replace(/\s+$/, ''), m.solucao.replace(/\s+$/, ''));
    }
    assert.ok(criarArduino(m.solucao).ok);
  });
  test(`${m.id}: a montagem de referência do kit passa na conferência`, () => {
    const plano = planejarKit(m.kit);
    const pecas = plano.alvos.map((a, i) => ({ id: 'p' + i, ...a }));
    const r = conferirMontagem(pecas, plano, m.kit);
    assert.ok(r.ok, r.msg);
  });
}
