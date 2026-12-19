/* ============================================================
 * modulos.js — os componentes que ligam direto no Arduino
 * (botão, potenciômetro, ultrassônico, buzzer, servo, displays, LCD)
 * Cada um tem: tamanho, pinos (com posição), desenho em SVG que
 * muda com o estado da simulação, e as ligações esperadas do kit.
 * Medidas em unidades da bancada (7,2 = distância entre 2 furos).
 * ============================================================ */

export const ORDEM_PINOS = ['D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5'];
export const pinoUno = (p) => (typeof p === 'number' ? (p >= 14 ? 'A' + (p - 14) : 'D' + p) : String(p));
export const numeroPino = (id) => (id[0] === 'A' ? 14 + +id.slice(1) : +id.slice(1));

const SEG = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

/* tipo -> definição */
export const MODULOS = {
  button: {
    nome: 'Botão', sub: 'entrada: você pressiona', zona: 'entrada', w: 56, h: 44,
    pinos: [{ id: 'S', nome: 'S (sinal)', x: 18 }, { id: 'GND', nome: 'GND', x: 38 }],
    ligacoes: (k) => [['S', 'uno:' + pinoUno(k.pino)], ['GND', 'uno:GND1']],
    desenho: (e) => `<rect x="10" y="14" width="36" height="26" rx="4" fill="#2b2b2b"/>
      <rect x="15" y="${e.pressionado ? 21 : 18}" width="26" height="${e.pressionado ? 15 : 18}" rx="9" fill="${e.pressionado ? '#b91c1c' : '#ef4444'}" class="mod-botao"/>`,
  },
  pot: {
    nome: 'Potenciômetro', sub: 'entrada: você gira', zona: 'entrada', w: 60, h: 50,
    pinos: [{ id: 'GND', nome: 'GND', x: 15 }, { id: 'S', nome: 'S (sinal)', x: 30 }, { id: '5V', nome: '5V', x: 45 }],
    ligacoes: (k) => [['GND', 'uno:GND2'], ['S', 'uno:' + pinoUno(k.pino)], ['5V', 'uno:5V']],
    desenho: (e) => `<circle cx="30" cy="30" r="15" fill="#1e3a8a"/><circle cx="30" cy="30" r="10" fill="#cbd5e1"/>
      <line x1="30" y1="30" x2="${30 + 9 * Math.cos(Math.PI * (0.75 + 1.5 * (e.valor ?? 512) / 1023))}" y2="${30 + 9 * Math.sin(Math.PI * (0.75 + 1.5 * (e.valor ?? 512) / 1023))}" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`,
  },
  sensor: {
    nome: 'Sensor ultrassônico', sub: 'entrada: mede distância', zona: 'entrada', w: 90, h: 46,
    pinos: [{ id: 'VCC', nome: 'VCC (5V)', x: 21 }, { id: 'TRIG', nome: 'TRIG', x: 37 }, { id: 'ECHO', nome: 'ECHO', x: 53 }, { id: 'GND', nome: 'GND', x: 69 }],
    ligacoes: (k) => [['VCC', 'uno:5V'], ['TRIG', 'uno:' + pinoUno(k.trig)], ['ECHO', 'uno:' + pinoUno(k.echo)], ['GND', 'uno:GND2']],
    desenho: (e) => `<g fill="#cbd5e1" stroke="#64748b" stroke-width="2"><circle cx="24" cy="30" r="12"/><circle cx="66" cy="30" r="12"/></g>
      <g fill="#334155"><circle cx="24" cy="30" r="6"/><circle cx="66" cy="30" r="6"/></g>
      ${e.medindo ? '<path d="M39 30 q6 -5 12 0 M36 25 q9 -8 18 0" stroke="#0ea5e9" stroke-width="2" fill="none" class="ondas"/>' : ''}`,
  },
  buzzer: {
    nome: 'Buzzer', sub: 'saída: faz som', zona: 'saida', w: 52, h: 46,
    pinos: [{ id: '+', nome: '+ (sinal)', x: 20 }, { id: '-', nome: '− (GND)', x: 32 }],
    ligacoes: (k) => [['+', 'uno:' + pinoUno(k.pino)], ['-', 'uno:GND1']],
    desenho: (e) => `<circle cx="26" cy="29" r="14" fill="#1f2937"/><circle cx="26" cy="29" r="3" fill="#6b7280"/>
      ${e.tocando ? '<g class="ondas" stroke="#f59e0b" stroke-width="2.4" fill="none"><path d="M43 20 q5 9 0 18"/><path d="M48 15 q8 14 0 28"/></g>' : ''}`,
  },
  servo: {
    nome: 'Servo motor', sub: 'saída: gira até um ângulo', zona: 'saida', w: 90, h: 56,
    pinos: [{ id: 'S', nome: 'S (sinal, laranja)', x: 12, cor: '#f97316' }, { id: '5V', nome: '5V (vermelho)', x: 22, cor: '#e11d48' }, { id: 'GND', nome: 'GND (marrom)', x: 32, cor: '#7c2d12' }],
    ligacoes: (k) => [['S', 'uno:' + pinoUno(k.pino)], ['5V', 'uno:5V'], ['GND', 'uno:GND2']],
    desenho: (e) => {
      const ang = e.angulo ?? 90;
            return `<rect x="40" y="18" width="44" height="30" rx="3" fill="#1d4ed8"/><circle cx="62" cy="33" r="7" fill="#e5e7eb"/>
      <g transform="rotate(${-ang + 90} 62 33)"><rect x="59" y="9" width="6" height="26" rx="3" fill="#f8fafc" stroke="#94a3b8"/></g>
      <text x="62" y="54" class="mod-valor">${ang}°</text>
`;
    },
  },
  display1: {
    nome: 'Display de 7 segmentos', sub: 'saída: mostra um número', zona: 'saida', w: 60, h: 76,
    pinos: [{ id: 'C1', nome: 'cabo de 8 fios (a–g e comum)', x: 30, cabo: 8 }],
    ligacoes: () => [['C1', 'uno:D2']],
    cabos: { C1: [...SEG, 'COM'] },
    desenho: (e) => digito(14, 14, e.seg?.[0]),
  },
  display2: {
    nome: 'Display de 2 dígitos', sub: 'saída: mostra 2 números', zona: 'saida', w: 100, h: 76,
    pinos: [{ id: 'C1', nome: 'cabo da dezena', x: 30, cabo: 8 }, { id: 'C2', nome: 'cabo da unidade', x: 70, cabo: 8 }],
    ligacoes: () => [['C1', 'uno:D2'], ['C2', 'uno:D10']],
    cabos: { C1: [...SEG, 'COM'], C2: [...SEG, 'COM'] },
    desenho: (e) => digito(14, 14, e.seg?.[0]) + digito(54, 14, e.seg?.[1]),
  },
  lcd: {
    nome: 'LCD 16x2', sub: 'saída: mostra texto', zona: 'saida', w: 124, h: 56,
    pinos: [{ id: 'GND', nome: 'GND', x: 10 }, { id: 'VCC', nome: 'VCC (5V)', x: 20 }, { id: 'SDA', nome: 'SDA', x: 30 }, { id: 'SCL', nome: 'SCL', x: 40 }],
    ligacoes: () => [['GND', 'uno:GND2'], ['VCC', 'uno:5V'], ['SDA', 'uno:A4'], ['SCL', 'uno:A5']],
    desenho: (e) => {
      const l = e.linhas || ['', ''];
      const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, '\u00a0');
      return `<rect x="6" y="14" width="112" height="38" rx="3" fill="#1e3a8a"/>
        <rect x="11" y="19" width="102" height="28" fill="${e.luz ? '#9be15d' : '#4d7c0f'}"/>
        <text x="13" y="30" class="lcd-txt">${esc(l[0])}</text><text x="13" y="43" class="lcd-txt">${esc(l[1])}</text>`;
    },
  },
};

function digito(x, y, s = {}) {
  const on = (k) => (s[k] ? '#ff3b30' : '#3b1d1d');
  return `<g transform="translate(${x} ${y})"><rect width="32" height="54" rx="3" fill="#111"/>
    <rect x="8" y="4" width="16" height="4" rx="2" fill="${on('a')}"/><rect x="24" y="8" width="4" height="18" rx="2" fill="${on('b')}"/>
    <rect x="24" y="30" width="4" height="18" rx="2" fill="${on('c')}"/><rect x="8" y="46" width="16" height="4" rx="2" fill="${on('d')}"/>
    <rect x="4" y="30" width="4" height="18" rx="2" fill="${on('e')}"/><rect x="4" y="8" width="4" height="18" rx="2" fill="${on('f')}"/>
    <rect x="8" y="25" width="16" height="4" rx="2" fill="${on('g')}"/></g>`;
}

/** Pinos do Uno que um cabo ocupa, começando no pino escolhido (na ordem do conector). */
export function pinosDoCabo(inicio, n) {
  const i = ORDEM_PINOS.indexOf(inicio.replace('uno:', ''));
  if (i < 0 || i + n > ORDEM_PINOS.length) return null;
  return ORDEM_PINOS.slice(i, i + n).map((p) => 'uno:' + p);
}

/** SVG avulso de um módulo (para os cartões de conceito). */
export function svgModulo(tipo, estado = {}) {
  const m = MODULOS[tipo];
  return `<svg viewBox="-4 -4 ${m.w + 8} ${m.h + 8}" class="cena-svg">${corpoModulo(tipo, estado)}</svg>`;
}
export function corpoModulo(tipo, estado = {}) {
  const m = MODULOS[tipo];
  const pinos = m.pinos.map((p) => p.cabo
    ? `<rect x="${p.x - 9}" y="0" width="18" height="6" rx="1.5" fill="#111"/><text x="${p.x}" y="12" class="mod-pino">cabo</text>`
    : `<rect x="${p.x - 2.2}" y="0" width="4.4" height="6" fill="#1f2937"/><circle cx="${p.x}" cy="2.6" r="1.4" fill="#d4af37"/><text x="${p.x}" y="12" class="mod-pino">${p.id}</text>`).join('');
  return `<rect x="0" y="4" width="${m.w}" height="${m.h - 4}" rx="5" fill="${m.zona === 'entrada' ? '#dbeafe' : '#dcfce7'}" stroke="${m.zona === 'entrada' ? '#3b82f6' : '#22a559'}" stroke-width="1.4"/>
    ${pinos}${m.desenho(estado)}`;
}
