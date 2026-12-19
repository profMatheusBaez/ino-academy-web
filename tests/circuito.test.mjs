import test from 'node:test';
import assert from 'node:assert/strict';
import { simular, pernasDaPeca, furosLigados } from '../js/circuito.js';

const R = { id: 'r', tipo: 'resistor', pernas: ['bb:E10', 'bb:E14'] };
const L = { id: 'l', tipo: 'led', cor: 'red', catodo: 'bb:A13', anodo: 'bb:A14' };
const F1 = { id: 'f1', tipo: 'fio', de: 'uno:D12', para: 'bb:C10' };
const F2 = { id: 'f2', tipo: 'fio', de: 'uno:GND1', para: 'bb:C13' };

test('missão 1 montada certo: LED acende só com HIGH', () => {
  assert.equal(simular([R, L, F1, F2], { 12: 'HIGH' }).leds.l.estado, 'aceso');
  const low = simular([R, L, F1, F2], { 12: 'LOW' }).leds.l;
  assert.equal(low.estado, 'apagado'); assert.equal(low.motivo, 'pino_low');
});
test('energia marca fios, resistor e LED', () => {
  const s = simular([R, L, F1, F2], { 12: 'HIGH' });
  for (const id of ['r', 'l', 'f1', 'f2']) assert.ok(s.ativos.has(id), id);
});
test('sem resistor o LED queima', () => {
  const L2 = { ...L, catodo: 'bb:A9', anodo: 'bb:A10' };
  const F3 = { ...F2, para: 'bb:C9' };
  assert.equal(simular([L2, F1, F3], { 12: 'HIGH' }).leds.l.estado, 'queimado');
});
test('LED ao contrário não acende', () => {
  const inv = { ...L, catodo: 'bb:A14', anodo: 'bb:A13' };
  assert.equal(simular([R, inv, F1, F2], { 12: 'HIGH' }).leds.l.motivo, 'invertido');
});
test('falta GND', () => {
  assert.equal(simular([R, L, F1], { 12: 'HIGH' }).leds.l.motivo, 'sem_gnd');
});
test('fio no pino errado', () => {
  const s = simular([R, L, { ...F1, de: 'uno:D11' }, F2], { 12: 'HIGH' });
  assert.equal(s.leds.l.estado, 'apagado');
});
test('resistor depois do LED também vale', () => {
  const L3 = { ...L, anodo: 'bb:A6', catodo: 'bb:A7' };
  // fio pino12 -> col6 ; LED col6(+) col7(-) ; não, LED vizinho: anodo col7? usa pernasDaPeca
  const p = pernasDaPeca('led', 'bb:A6', true); // virado: anodo à esquerda
  const led = { id: 'l', tipo: 'led', ...p };
  const r = { id: 'r', tipo: 'resistor', pernas: ['bb:E7', 'bb:E11'] };
  const s = simular([led, r, { id: 'a', tipo: 'fio', de: 'uno:D12', para: 'bb:B6' }, { id: 'b', tipo: 'fio', de: 'uno:GND2', para: 'bb:B11' }], { 12: 'HIGH' });
  assert.equal(s.leds.l.estado, 'aceso');
});
test('protoboard liga 5 furos por coluna', () => {
  assert.deepEqual(furosLigados('bb:C10'), ['bb:A10', 'bb:B10', 'bb:C10', 'bb:D10', 'bb:E10']);
});
