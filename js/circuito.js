/* ============================================================
 * circuito.js — motor do circuito (sem DOM, testável no Node)
 * ------------------------------------------------------------
 * Geometria tirada dos desenhos do Fritzing (CC-BY-SA 3.0):
 *   halfBreadboard.svg  (protoboard de 30 colunas)
 *   arduino_Uno_Rev3_breadboard.svg
 * Todas as medidas estão em "px do Fritzing" (72 por polegada):
 * a distância entre dois furos é 7,2.
 *
 * Terminais:
 *   'bb:A10'  furo da protoboard (linha A..J, coluna 1..30)
 *   'bb:W3'   furo dos trilhos (W, X em cima; Y, Z embaixo)
 *   'uno:D12' pino do Arduino (D0..D13, A0..A5, 5V, 3V3, GND1..GND3, VIN)
 * ============================================================ */

import { pinoUno, pinosDoCabo } from './modulos.js';

export const PASSO = 7.2;
export const PROTO = { w: 245.037, h: 151.2 };
export const UNO = { w: 212.372, h: 151.2 };

const LINHAS_Y = { W: 7.2, X: 14.4, A: 36, B: 43.2, C: 50.4, D: 57.6, E: 64.8,
  F: 86.4, G: 93.6, H: 100.8, I: 108, J: 115.2, Y: 136.8, Z: 144 };

/** Posição de um furo dentro da protoboard (sem deslocamento). */
export function furoXY(linha, coluna) {
  return { x: 25.32 + (coluna - 1) * PASSO, y: LINHAS_Y[linha] };
}

export function existeFuro(linha, coluna) {
  if (!(linha in LINHAS_Y) || coluna < 1 || coluna > 30) return false;
  if ('WXYZ'.includes(linha)) return coluna % 6 !== 0;   // trilhos têm falhas a cada 6
  return true;
}

/** Pinos do Uno usados no jogo (posição dentro do desenho do Uno). */
export const PINOS_UNO = {
  D13: { x: 100.05, y: 7.2 }, D12: { x: 107.25, y: 7.2 }, D11: { x: 114.45, y: 7.2 },
  D10: { x: 121.65, y: 7.2 }, D9: { x: 128.85, y: 7.2 }, D8: { x: 136.05, y: 7.2 },
  D7: { x: 147.57, y: 7.2 }, D6: { x: 154.77, y: 7.2 }, D5: { x: 161.97, y: 7.2 },
  D4: { x: 169.17, y: 7.2 }, D3: { x: 176.37, y: 7.2 }, D2: { x: 183.57, y: 7.2 },
  GND1: { x: 92.85, y: 7.2 },
  '3V3': { x: 118.77, y: 144 }, '5V': { x: 125.97, y: 144 },
  GND2: { x: 133.17, y: 144 }, GND3: { x: 140.37, y: 144 }, VIN: { x: 147.57, y: 144 },
  A0: { x: 161.97, y: 144 }, A1: { x: 169.17, y: 144 }, A2: { x: 176.37, y: 144 },
  A3: { x: 183.57, y: 144 }, A4: { x: 190.77, y: 144 }, A5: { x: 197.97, y: 144 },
};

/** Nome amigável de um terminal, para os balões. */
export function nomeTerminal(t) {
  const [lado, id] = t.split(':');
  if (lado === 'mod') return 'pino ' + t.split(':')[2];
  if (lado === 'uno') {
    if (id.startsWith('GND')) return 'GND (terra)';
    if (id.startsWith('D')) return 'pino ' + id.slice(1);
    return id;
  }
  return 'furo ' + id;
}

export function lerFuro(t) {
  const m = /^bb:([A-JWXYZ])(\d+)$/.exec(t);
  return m ? { linha: m[1], coluna: +m[2] } : null;
}

/** Nó elétrico de um terminal ANTES dos fios (o que a protoboard já liga por dentro). */
export function noBase(t) {
  const f = lerFuro(t);
  if (f) {
    if ('ABCDE'.includes(f.linha)) return 'col' + f.coluna + 'cima';
    if ('FGHIJ'.includes(f.linha)) return 'col' + f.coluna + 'baixo';
    return 'trilho' + f.linha;
  }
  if (t.startsWith('mod:')) return t;
  const id = t.split(':')[1];
  if (id.startsWith('GND')) return 'GND';
  return 'uno' + id;
}

/** Os 5 furos que ficam ligados por dentro com este furo (para a animação "conheça a protoboard"). */
export function furosLigados(t) {
  const f = lerFuro(t);
  if (!f) return [t];
  const grupo = 'ABCDE'.includes(f.linha) ? 'ABCDE' : 'FGHIJ'.includes(f.linha) ? 'FGHIJ' : null;
  if (grupo) return [...grupo].map((l) => 'bb:' + l + f.coluna);
  const lista = [];
  for (let c = 1; c <= 30; c++) if (existeFuro(f.linha, c)) lista.push('bb:' + f.linha + c);
  return lista;
}

/* ---------- peças ----------
 * resistor: { id, tipo:'resistor', pernas:[t0, t1] }   (4 furos de distância, mesma linha)
 * led:      { id, tipo:'led', cor, catodo:t, anodo:t } (furos vizinhos, mesma linha)
 * fio:      { id, tipo:'fio', de:t, para:t }
 */

/** Para onde vão as pernas de uma peça colocada com a perna 0 no furo t. */
export function pernasDaPeca(tipo, t, virado = false) {
  const f = lerFuro(t);
  if (!f) return null;
  const dist = tipo === 'resistor' ? 4 : 1;
  const c2 = f.coluna + dist;
  if (!existeFuro(f.linha, c2)) return null;
  const a = 'bb:' + f.linha + f.coluna, b = 'bb:' + f.linha + c2;
  if (tipo === 'led') return virado ? { anodo: a, catodo: b } : { catodo: a, anodo: b };
  return { pernas: [a, b] };
}

export function terminaisDaPeca(p) {
  if (p.tipo === 'modulo') return [];
  if (p.tipo === 'cabo') return [p.de, p.inicio];
  if (p.tipo === 'resistor') return p.pernas;
  if (p.tipo === 'led') return [p.catodo, p.anodo];
  return [p.de, p.para];
}

/** União dos nós pelos fios. */
export function mapaDeNos(pecas) {
  const pai = {};
  const achar = (n) => { while (pai[n] && pai[n] !== n) n = pai[n]; return n; };
  const unir = (a, b) => { const x = achar(a), y = achar(b); if (x !== y) pai[x] = y; };
  for (const p of pecas) {
    if (p.tipo === 'fio') unir(noBase(p.de), noBase(p.para));
    if (p.tipo === 'cabo') (pinosDoCabo(p.inicio, p.n) || []).forEach((u, i) => unir(p.de + '#' + i, noBase(u)));
  }
  return (t) => achar(noBase(t));
}

/**
 * Simula o circuito.
 * @param pecas lista de peças
 * @param pinos { 12: 'HIGH', ... } estado dos pinos digitais configurados como saída
 * @returns { leds: {id: {estado, motivo}}, ativos: Set(ids de peças com energia), curto }
 *   estado: 'aceso' | 'apagado' | 'queimado'
 *   motivo (quando não acende): 'invertido' | 'sem_pino' | 'sem_gnd' | 'pino_low' | 'mesma_coluna'
 */
export function simular(pecas, pinos = {}) {
  const no = mapaDeNos(pecas);
  const GND = no('uno:GND1');
  const fontes = new Set();
  for (const [p, v] of Object.entries(pinos)) if (v === 'HIGH') fontes.add(no('uno:' + pinoUno(+p)));
  fontes.add(no('uno:5V'));
  const todosPinos = new Set(Object.keys(PINOS_UNO).filter((k) => /^[DA]\d+$/.test(k)).map((k) => no('uno:' + k)));
  todosPinos.add(no('uno:5V'));

  const resistores = pecas.filter((p) => p.tipo === 'resistor');
  // caminho só por resistores: BFS de um nó até um conjunto de alvos
  function caminho(de, alvos) {
    const vis = new Map([[de, null]]);
    const fila = [de];
    while (fila.length) {
      const n = fila.shift();
      if (alvos.has(n)) {
        const usados = [];
        let k = n;
        while (vis.get(k)) { usados.push(vis.get(k).r); k = vis.get(k).de; }
        return { fim: n, resistores: usados };
      }
      for (const r of resistores) {
        const [a, b] = r.pernas.map(no);
        const prox = a === n ? b : b === n ? a : null;
        if (prox && !vis.has(prox)) { vis.set(prox, { de: n, r: r.id }); fila.push(prox); }
      }
    }
    return null;
  }

  const leds = {};
  const ativos = new Set();
  const curto = fontes.has(GND);
  for (const l of pecas.filter((p) => p.tipo === 'led')) {
    const nA = no(l.anodo), nK = no(l.catodo);
    if (nA === nK) { leds[l.id] = { estado: 'apagado', motivo: 'mesma_coluna' }; continue; }
    const ida = caminho(nA, fontes), volta = caminho(nK, new Set([GND]));
    if (ida && volta) {
      const nRes = ida.resistores.length + volta.resistores.length;
      leds[l.id] = nRes ? { estado: 'aceso' } : { estado: 'queimado', motivo: 'sem_resistor' };
      ativos.add(l.id);
      for (const r of [...ida.resistores, ...volta.resistores]) ativos.add(r);
      continue;
    }
    // não acendeu: descobrir por quê
    const idaInv = caminho(nK, fontes), voltaInv = caminho(nA, new Set([GND]));
    const ligadoAoPino = caminho(nA, todosPinos);
    let motivo;
    if (idaInv && voltaInv) motivo = 'invertido';
    else if (!ida && ligadoAoPino) motivo = 'pino_low';
    else if (!ida) motivo = caminho(nK, todosPinos) ? 'invertido' : 'sem_pino';
    else motivo = 'sem_gnd';
    leds[l.id] = { estado: 'apagado', motivo };
  }
  // fios com energia: os que tocam nós por onde a corrente passa
  const nosAtivos = new Set();
  for (const p of pecas) if (ativos.has(p.id)) for (const t of terminaisDaPeca(p)) nosAtivos.add(no(t));
  for (const p of pecas) if (p.tipo === 'fio' && nosAtivos.has(no(p.de))) ativos.add(p.id);
  return { leds, ativos, curto };
}

/** Explicação curta, para o balão, do porquê de o LED não acender. */
export const MOTIVOS = {
  invertido: 'O LED está ao contrário. A perna longa (+) vai do lado do pino.',
  sem_pino: 'Falta ligar o LED ao pino do Arduino.',
  sem_gnd: 'Falta o caminho de volta: um fio até o GND (terra).',
  pino_low: 'O pino está em LOW (desligado). Confira o código.',
  mesma_coluna: 'As duas pernas do LED estão na mesma coluna: a energia passa por fora dele.',
  sem_resistor: 'Sem o resistor, passou energia demais e o LED queimou!',
};

/** Compara a montagem com um alvo exato (modo guiado). */
export function mesmaPeca(p, alvo) {
  if (p.tipo !== alvo.tipo) return false;
  if (p.tipo === 'led') return p.anodo === alvo.anodo && p.catodo === alvo.catodo;
  const a = terminaisDaPeca(p), b = terminaisDaPeca(alvo);
  return (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]);
}
