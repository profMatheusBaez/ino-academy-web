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

/* ---------- arte do Fritzing (carregada pela bancada) ---------- */
export const ARTE_MOD = {};
export const ARQUIVOS_MOD = { botao: 'botao.svg', pot: 'pot.svg', sensor: 'hc-sr04.svg', buzzer: 'buzzer.svg',
  servo: 'servo.svg', display7: 'display7.svg', lcd: 'lcd16x2.svg' };
let SEG7 = null;          // texto do SVG do display, com marcadores nos segmentos
export function definirArteModulos(textos) {
  const url = (t) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(t);
  for (const [k, t] of Object.entries(textos)) ARTE_MOD[k] = url(t);
  // no arquivo do Fritzing os segmentos aparecem na ordem b, a, g, c, d, e, f, ponto
  const ordem = ['b', 'a', 'g', 'c', 'd', 'e', 'f', 'dp'];
  let i = 0;
  SEG7 = textos.display7.replace(/<\?xml[^>]*>/, '').replace(/#FF034B/g, () => `%SEG_${ordem[i++]}%`);
}
const img = (k, x, y, w, h, extra = '') => (ARTE_MOD[k] ? `<image href="${ARTE_MOD[k]}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>` : `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ccc"/>`);
function display7(x, y, w, h, s = {}) {
  if (!SEG7) return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#adadad"/>`;
  const t = SEG7.replace(/%SEG_(\w+)%/g, (_, k) => (s[k] ? '#FF1F3D' : '#7a6a6e'))
    .replace(/<svg([^>]*)>/, (m, at) => `<svg${at.replace(/\s(x|y|width|height)="[^"]*"/g, '')} x="${x}" y="${y}" width="${w}" height="${h}">`);
  const brilho = Object.values(s).some(Boolean) ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ff1f3d" opacity=".08"/>` : '';
  return t + brilho;
}

/* tipo -> definição. Medidas: 7,2 = um furo da protoboard (72 por polegada, igual ao Fritzing).
 * Cada pino tem x, y e lado (para onde o fio sai: cima ou baixo). */
export const MODULOS = {
  button: {
    nome: 'Botão', sub: 'entrada: você pressiona', zona: 'entrada', w: 24.5, h: 33,
    pinos: [{ id: 'S', nome: 'S (sinal)', x: 2.11, y: 2.13, lado: 'cima' }, { id: 'GND', nome: 'GND', x: 22.11, y: 2.13, lado: 'cima' }],
    ligacoes: (k) => [['S', 'uno:' + pinoUno(k.pino)], ['GND', 'uno:GND1']],
    desenho: (e) => img('botao', 0, 0, 24.5, 33) + (e.pressionado ? '<circle cx="12.26" cy="16.5" r="5.6" fill="#3b1f17" opacity=".55"/><circle cx="12.26" cy="16.5" r="7.6" fill="none" stroke="#fbbf24" stroke-width="1.2"/>' : ''),
  },
  pot: {
    nome: 'Potenciômetro', sub: 'entrada: você gira', zona: 'entrada', w: 29.2, h: 59.7,
    pinos: [{ id: 'GND', nome: 'GND', x: 7.42, y: 58.9, lado: 'baixo' }, { id: 'S', nome: 'S (sinal)', x: 14.6, y: 58.9, lado: 'baixo' }, { id: '5V', nome: '5V', x: 21.8, y: 58.9, lado: 'baixo' }],
    ligacoes: (k) => [['GND', 'uno:GND2'], ['S', 'uno:' + pinoUno(k.pino)], ['5V', 'uno:5V']],
    desenho: (e) => {
      const ang = -135 + 270 * (e.valor ?? 512) / 1023;
      return img('pot', 0, 0, 29.2, 59.7) + `<g transform="rotate(${ang} 14.6 9.6)"><line x1="14.6" y1="9.6" x2="14.6" y2="3.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
    },
  },
  sensor: {
    nome: 'Sensor ultrassônico', sub: 'entrada: mede distância', zona: 'entrada', w: 127.8, h: 66.9,
    pinos: [{ id: 'VCC', nome: 'VCC (5V)', x: 52.15, y: 65.4, lado: 'baixo' }, { id: 'TRIG', nome: 'TRIG', x: 59.35, y: 65.4, lado: 'baixo' },
      { id: 'ECHO', nome: 'ECHO', x: 66.55, y: 65.4, lado: 'baixo' }, { id: 'GND', nome: 'GND', x: 73.75, y: 65.4, lado: 'baixo' }],
    ligacoes: (k) => [['VCC', 'uno:5V'], ['TRIG', 'uno:' + pinoUno(k.trig)], ['ECHO', 'uno:' + pinoUno(k.echo)], ['GND', 'uno:GND2']],
    desenho: (e) => img('sensor', 0, 0, 127.8, 66.9) + (e.medindo ? `<g class="ondas" stroke="#38bdf8" stroke-width="1.6" fill="none">
      <path d="M12 6 q13 -9 27 0"/><path d="M8 1 q17 -11 35 0"/><path d="M89 6 q13 -9 27 0"/><path d="M85 1 q17 -11 35 0"/></g>` : ''),
  },
  buzzer: {
    nome: 'Buzzer', sub: 'saída: faz som', zona: 'saida', w: 50, h: 39.7,
    pinos: [{ id: '+', nome: '+ (sinal)', x: 32.7, y: 27.3, lado: 'cima' }, { id: '-', nome: '− (GND)', x: 6.94, y: 12.4, lado: 'cima' }],
    ligacoes: (k) => [['+', 'uno:' + pinoUno(k.pino)], ['-', 'uno:GND1']],
    desenho: (e) => img('buzzer', 0, 0, 39.7, 39.7) + (e.tocando ? '<g class="ondas" stroke="#f59e0b" stroke-width="2" fill="none"><path d="M41 12 q5 8 0 16"/><path d="M45 7 q8 13 0 26"/></g>' : ''),
  },
  servo: {
    nome: 'Servo motor', sub: 'saída: gira até um ângulo', zona: 'saida', w: 112, h: 66,
    pinos: [{ id: 'S', nome: 'S (sinal, amarelo)', x: 90, y: 30, lado: 'cima', cor: '#eab308' }, { id: '5V', nome: '5V (vermelho)', x: 97.2, y: 30, lado: 'cima', cor: '#e11d48' },
      { id: 'GND', nome: 'GND (preto)', x: 104.4, y: 30, lado: 'cima', cor: '#1f2937' }],
    ligacoes: (k) => [['S', 'uno:' + pinoUno(k.pino)], ['5V', 'uno:5V'], ['GND', 'uno:GND2']],
    desenho: (e) => {
      const ang = e.angulo ?? 90;
      return img('servo', 0, 0, 82.06, 66.03) +
        // tampa o braço desenhado no Fritzing e desenha o nosso, que gira
        `<rect x="0" y="0" width="31" height="9.6" fill="#fff"/><rect x="7.6" y="9.4" width="24" height="10" fill="#999"/>
        <g transform="rotate(${90 - ang} 26 14.1)"><rect x="23.4" y="-3" width="5.2" height="19" rx="2.6" fill="#f8fafc" stroke="#94a3b8" stroke-width=".8"/></g>
        <circle cx="26" cy="14.1" r="3.4" fill="#cbd5e1" stroke="#64748b" stroke-width=".8"/>
        <path d="M73 48.9 C82 48.9 82 34 90 30" stroke="#eab308" stroke-width="1.6" fill="none"/>
        <path d="M73.1 50.9 C86 50.9 90 36 97.2 30" stroke="#e11d48" stroke-width="1.6" fill="none"/>
        <path d="M73 52.9 C90 52.9 98 38 104.4 30" stroke="#1f2937" stroke-width="1.6" fill="none"/>
        <rect x="86.6" y="27" width="21.2" height="7.5" rx="1.2" fill="#111"/>
        <text x="62" y="62" class="mod-valor">${ang}°</text>`;
    },
  },
  display1: {
    nome: 'Display de 7 segmentos', sub: 'saída: mostra um número', zona: 'saida', w: 38.1, h: 67,
    pinos: [{ id: 'C1', nome: 'cabo de 8 fios (a–g e comum)', x: 19, y: 2.5, cabo: 8, lado: 'cima' }],
    ligacoes: () => [['C1', 'uno:D2']],
    cabos: { C1: [...SEG, 'COM'] },
    desenho: (e) => display7(0, 8.8, 38.1, 58.2, e.seg?.[0]),
  },
  display2: {
    nome: 'Display de 2 dígitos', sub: 'saída: mostra 2 números', zona: 'saida', w: 82, h: 67,
    pinos: [{ id: 'C1', nome: 'cabo da dezena', x: 19, y: 2.5, cabo: 8, lado: 'cima' }, { id: 'C2', nome: 'cabo da unidade', x: 63, y: 2.5, cabo: 8, lado: 'cima' }],
    ligacoes: () => [['C1', 'uno:D2'], ['C2', 'uno:D10']],
    cabos: { C1: [...SEG, 'COM'], C2: [...SEG, 'COM'] },
    desenho: (e) => display7(0, 8.8, 38.1, 58.2, e.seg?.[0]) + display7(43.9, 8.8, 38.1, 58.2, e.seg?.[1]),
  },
  lcd: {
    nome: 'LCD 16x2', sub: 'saída: mostra texto', zona: 'saida', w: 182, h: 92,
    pinos: [{ id: 'GND', nome: 'GND', x: 17.6, y: 2.4, lado: 'cima' }, { id: 'VCC', nome: 'VCC (5V)', x: 24.8, y: 2.4, lado: 'cima' },
      { id: 'SDA', nome: 'SDA', x: 32, y: 2.4, lado: 'cima' }, { id: 'SCL', nome: 'SCL', x: 39.2, y: 2.4, lado: 'cima' }],
    ligacoes: () => [['GND', 'uno:GND2'], ['VCC', 'uno:5V'], ['SDA', 'uno:A4'], ['SCL', 'uno:A5']],
    desenho: (e) => {
      const l = e.linhas || ['', ''];
      const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, '\u00a0');
      const linha = (t, y) => (t.trim() ? `<text x="23.5" y="${y}" class="lcd-txt" textLength="${(135 * t.length) / 16}" lengthAdjust="spacingAndGlyphs">${esc(t)}</text>` : '');
      return img('lcd', 0, 10, 181.9, 82.1) +
        `<rect x="13" y="0" width="31" height="11" rx="1.5" fill="#1e3a8a"/><text x="28.5" y="9.6" class="mod-i2c">I2C</text>
        ${e.luz ? '<rect x="22.5" y="36.5" width="136" height="28" fill="#a3e635" opacity=".75"/>' : ''}
        ${linha(l[0], 48)}${linha(l[1], 62)}`;
    },
  },
};

/** Pinos do Uno que um cabo ocupa, começando no pino escolhido (na ordem do conector). */
export function pinosDoCabo(inicio, n) {
  const i = ORDEM_PINOS.indexOf(inicio.replace('uno:', ''));
  if (i < 0 || i + n > ORDEM_PINOS.length) return null;
  return ORDEM_PINOS.slice(i, i + n).map((p) => 'uno:' + p);
}

/** SVG avulso de um módulo (para os cartões de conceito). */
export function svgModulo(tipo, estado = {}) {
  const m = MODULOS[tipo];
  return `<svg viewBox="-8 -8 ${m.w + 16} ${m.h + 16}" class="cena-svg">${corpoModulo(tipo, estado)}</svg>`;
}
/** Desenho do módulo na bancada: arte do Fritzing + etiqueta de cada pino. */
export function corpoModulo(tipo, estado = {}) {
  const m = MODULOS[tipo];
  // pinos colados (passo 7,2): etiquetas alternam de altura para não se cobrirem
  const apertado = m.pinos.some((a, i) => m.pinos.some((b, j) => i !== j && a.y === b.y && Math.abs(a.x - b.x) < 11));
  const etiquetas = m.pinos.map((p, i) => {
    const extra = apertado && i % 2 ? 5 : 0;
    const ty = p.lado === 'baixo' ? p.y - 4.2 - extra : p.y + 6.2 + extra;
    const txt = p.cabo ? 'cabo' : p.id;
    const larg = Math.max(5, txt.length * 2.6 + 2);
    return (p.cabo ? `<rect x="${p.x - 7}" y="${p.y - 2.5}" width="14" height="5" rx="1.2" fill="#111"/>` : `<circle cx="${p.x}" cy="${p.y}" r="1.5" fill="#d4af37" stroke="#7c5e10" stroke-width=".4"/>`) +
      `<rect x="${p.x - larg / 2}" y="${ty - 3.4}" width="${larg}" height="4.6" rx="1.2" fill="#fff" opacity=".92"/><text x="${p.x}" y="${ty}" class="mod-pino">${txt}</text>`;
  }).join('');
  return `<rect x="-3" y="-3" width="${m.w + 6}" height="${m.h + 6}" rx="4" class="mod-fundo mod-${m.zona}"/>${m.desenho(estado)}${etiquetas}`;
}
