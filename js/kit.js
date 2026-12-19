/* ============================================================
 * kit.js — a partir do kit de uma missão (do Ino Academy/MIDE),
 * monta: peças da gaveta, passos da montagem guiada e a conferência
 * da montagem livre. Sem DOM (testável no Node).
 * ============================================================ */
import { MODULOS, pinoUno, numeroPino } from './modulos.js';
import { simular, mapaDeNos, mesmaPeca } from './circuito.js';

const NOME_COR = { green: 'verde', yellow: 'amarelo', red: 'vermelho' };
const COLUNAS_LED = [3, 11, 19];
const nomePino = (u) => { const id = u.replace('uno:', ''); return id.startsWith('GND') ? 'GND (terra)' : id === '5V' ? '5V' : id[0] === 'D' ? 'pino ' + id.slice(1) : 'pino ' + id; };

export function planejarKit(kit) {
  const leds = kit.filter((k) => k.comp === 'led');
  const mods = kit.filter((k) => k.comp !== 'led');
  const modulos = {};       // k -> tipo
  const gaveta = [];
  const passos = [];
  const alvos = [];         // peças da montagem certa (para conferir e para o jogador automático)

  if (leds.length) gaveta.push({ tipo: 'resistor', nome: 'Resistor', sub: '220 Ω · protege o LED', qtd: leds.length });
  leds.forEach((l, i) => {
    const b = COLUNAS_LED[i];
    const pino = 'uno:' + pinoUno(l.pino);
    const R = { tipo: 'resistor', pernas: [`bb:E${b}`, `bb:E${b + 4}`] };
    const LED = { tipo: 'led', cor: l.cor, catodo: `bb:A${b + 3}`, anodo: `bb:A${b + 4}`, idKit: 'led' + i };
    const F1 = { tipo: 'fio', de: pino, para: `bb:C${b}` };
    const F2 = { tipo: 'fio', de: 'uno:GND1', para: `bb:C${b + 3}` };
    gaveta.push({ tipo: 'led', cor: l.cor, nome: 'LED ' + NOME_COR[l.cor], sub: 'pino ' + l.pino, qtd: 1, idKit: 'led' + i });
    const qual = leds.length > 1 ? ` (${NOME_COR[l.cor]})` : '';
    passos.push({ tipo: 'peca', peca: 'resistor', alvo: R, fala: `Pegue um **resistor** (peça que segura a corrente) e encaixe nos furos que piscam${qual}.` });
    passos.push({ tipo: 'peca', peca: 'led', cor: l.cor, alvo: LED, fala: `**LED ${NOME_COR[l.cor]}**: a **perna longa (+)** fica na coluna do resistor.` });
    passos.push({ tipo: 'fio', alvo: F1, fala: `Fio do **${nomePino(pino)}** até a coluna do resistor${qual}.` });
    passos.push({ tipo: 'fio', alvo: F2, fala: `Fio do **GND** (terra) até a coluna da perna curta${qual}.` });
    alvos.push(R, LED, F1, F2);
  });
  mods.forEach((m, i) => {
    const k = String(i);
    const tipo = m.comp;
    const def = MODULOS[tipo];
    modulos[k] = tipo;
    gaveta.push({ tipo: 'modulo', comp: tipo, k, nome: def.nome, sub: def.sub, qtd: 1 });
    const M = { tipo: 'modulo', comp: tipo, k };
    passos.push({ tipo: 'peca', peca: 'modulo', k, alvo: M, fala: `Pegue o **${def.nome}** e coloque na bancada.` });
    alvos.push(M);
    for (const [pinoMod, uno] of def.ligacoes(m)) {
      const pdef = def.pinos.find((q) => q.id === pinoMod);
      const de = `mod:${k}:${pinoMod}`;
      if (pdef.cabo) {
        const C = { tipo: 'cabo', de, inicio: uno, n: pdef.cabo };
        passos.push({ tipo: 'fio', alvo: C, fala: `Ligue o **${pdef.nome}** a partir do **${nomePino(uno)}** (um fio para cada pino, em ordem).` });
        alvos.push(C);
      } else {
        const F = { tipo: 'fio', de, para: uno };
        passos.push({ tipo: 'fio', alvo: F, fala: `Fio do **${pdef.nome}** do ${def.nome.toLowerCase()} até o **${nomePino(uno)}**.` });
        alvos.push(F);
      }
    }
  });
  gaveta.push({ tipo: 'fio', nome: 'Fio', sub: 'leva a energia', qtd: Infinity });
  return { gaveta, passos, alvos, modulos, leds, mods };
}

/** Uma peça colocada bate com um passo guiado? */
export function confere(peca, alvo) {
  if (alvo.tipo === 'modulo') return peca.tipo === 'modulo' && peca.k === alvo.k;
  if (alvo.tipo === 'cabo') return peca.tipo === 'cabo' && peca.de === alvo.de && peca.inicio === alvo.inicio;
  if (alvo.tipo === 'led') return peca.tipo === 'led' && peca.cor === alvo.cor && peca.anodo === alvo.anodo && peca.catodo === alvo.catodo;
  return mesmaPeca(peca, alvo);
}

/**
 * Confere a montagem livre: cada LED acende com o seu pino e cada módulo está ligado
 * nos pinos que o código usa. Devolve { ok, msg, sim }.
 */
export function conferirMontagem(pecas, plano, kit) {
  const no = mapaDeNos(pecas);
  // LEDs: cada um precisa acender quando SÓ o seu pino estiver em HIGH
  for (const l of plano.leds) {
    const led = pecas.find((p) => p.tipo === 'led' && p.cor === l.cor);
    if (!led) return { ok: false, msg: `Falta o **LED ${NOME_COR[l.cor]}** na protoboard.` };
    const sim = simular(pecas, { [typeof l.pino === 'number' ? l.pino : numeroPino(l.pino)]: 'HIGH' });
    const r = sim.leds[led.id];
    if (r.estado === 'queimado') return { ok: false, msg: 'Sem o resistor, passou energia demais e o LED queimou!', sim };
    if (r.estado !== 'aceso') {
      const msgs = { invertido: `O LED ${NOME_COR[l.cor]} está ao contrário: a perna longa (+) vai do lado do pino.`,
        sem_gnd: `Falta o fio do **GND** até a perna curta do LED ${NOME_COR[l.cor]}.`,
        mesma_coluna: 'As duas pernas do LED estão na mesma coluna: a energia passa por fora dele.' };
      return { ok: false, msg: msgs[r.motivo] || `O LED ${NOME_COR[l.cor]} precisa chegar no **pino ${l.pino}** passando pelo resistor.`, sim };
    }
  }
  plano.mods.forEach(() => {});
  for (const [k, tipo] of Object.entries(plano.modulos)) {
    const def = MODULOS[tipo];
    if (!pecas.some((p) => p.tipo === 'modulo' && p.k === k)) return { ok: false, msg: `Falta colocar o **${def.nome}** na bancada.` };
    const item = plano.mods[+k];
    for (const [pinoMod, uno] of def.ligacoes(item)) {
      const pdef = def.pinos.find((q) => q.id === pinoMod);
      if (pdef.cabo) {
        const c = pecas.find((p) => p.tipo === 'cabo' && p.de === `mod:${k}:${pinoMod}`);
        if (!c || c.inicio !== uno) return { ok: false, msg: `O **${pdef.nome}** começa no **${nomePino(uno)}**.` };
      } else if (no(`mod:${k}:${pinoMod}`) !== no(uno)) {
        return { ok: false, msg: `Falta ligar o **${pdef.nome}** do ${def.nome.toLowerCase()} no **${nomePino(uno)}**.` };
      }
    }
  }
  return { ok: true };
}
