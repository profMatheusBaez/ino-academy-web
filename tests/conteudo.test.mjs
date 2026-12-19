import test from 'node:test';
import assert from 'node:assert/strict';
import { UNIDADE } from '../js/conteudo/led_1.js';
import { simular, mesmaPeca } from '../js/circuito.js';

test('a unidade tem as 5 fases na ordem certa', () => {
  assert.deepEqual(UNIDADE.fases.map((f) => f.nome), ['Conheça', 'Faça igual', 'Varie', 'Sem ajuda', 'Desafio']);
});
test('toda escolha tem exatamente uma resposta certa', () => {
  for (const f of UNIDADE.fases) for (const t of f.telas.filter((x) => x.tipo === 'escolha'))
    assert.equal(t.opcoes.filter((o) => o.certo).length, 1, t.pergunta);
});
test('montagens guiadas: os passos montam um circuito que acende com o código certo', () => {
  for (const f of UNIDADE.fases) {
    const m = f.telas.find((t) => t.tipo === 'montagem' && t.passos);
    if (!m) continue;
    const pecas = m.passos.filter((p) => p.tipo !== 'proto').map((p, i) => ({ id: 'p' + i, cor: m.cor, ...p.alvo }));
    const cod = f.telas.find((t) => t.tipo === 'codigo');
    const pino = cod.linhas[1].partes[1].certo;
    const sim = simular(pecas, { [pino]: 'HIGH' });
    const led = pecas.find((p) => p.tipo === 'led');
    assert.equal(sim.leds[led.id].estado, 'aceso', f.nome);
    assert.ok(mesmaPeca(led, m.passos.find((p) => p.peca === 'led').alvo));
  }
});
test('código: o pino do código bate com o pino da tela de simular', () => {
  for (const f of UNIDADE.fases) {
    const cod = f.telas.find((t) => t.tipo === 'codigo'); const sim = f.telas.find((t) => t.tipo === 'simular');
    if (!cod) continue;
    assert.equal(cod.linhas[0].partes[1].certo, String(sim.pino));
    assert.equal(cod.linhas[1].partes[1].certo, String(sim.pino));
  }
});
