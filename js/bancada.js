/* ============================================================
 * bancada.js — a bancada estilo Tinkercad (Arduino Uno + protoboard)
 * ------------------------------------------------------------
 * Desenha as peças do Fritzing, deixa o aluno arrastar/tocar para
 * encaixar resistor e LED, ligar fios furo a furo, e mostra a
 * energia andando. Os passos guiados (balão, mão fantasma, destaque)
 * são pedidos de fora, por telas.js.
 * ============================================================ */
import { PASSO, PROTO, UNO, PINOS_UNO, furoXY, existeFuro, lerFuro, pernasDaPeca,
  terminaisDaPeca, furosLigados, nomeTerminal } from './circuito.js';
import { som } from './som.js';
import { MODULOS, corpoModulo, pinosDoCabo, definirArteModulos, ARQUIVOS_MOD } from './modulos.js';

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, pai) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (pai) pai.appendChild(e);
  return e;
};

export const CORES_LED = {
  red: { nome: 'vermelho', hex: '#E60000', luz: '#ff3b30' },
  green: { nome: 'verde', hex: '#1FB51F', luz: '#4cff4c' },
  yellow: { nome: 'amarelo', hex: '#F2C200', luz: '#ffe14d' },
};

/* ---------- desenhos do Fritzing (carregados uma vez) ---------- */
const ARTE = {};
let carregando = null;
export function carregarArte(base = 'assets/fritzing/') {
  return (carregando ||= lerArte(base));   // uma carga só, mesmo com várias telas pedindo ao mesmo tempo
}
async function lerArte(base) {
  const ler = async (f) => (await fetch(base + f)).text();
  const url = (txt) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(txt);
  const [uno, proto, led, res] = await Promise.all(['arduino_Uno_Rev3_breadboard.svg',
    'halfBreadboard.svg', 'LED-5mm-red-leg.svg', 'resistor_220.svg'].map(ler));
  ARTE.uno = url(uno); ARTE.proto = url(proto.replace(/<text[\s\S]*?<\/text>/g, '')); ARTE.resistor = url(res);
  // (as letras e números cinza da protoboard saem; a bancada redesenha em cor forte)
  ARTE.led = {};
  for (const [k, c] of Object.entries(CORES_LED)) ARTE.led[k] = url(led.replaceAll('#E60000', c.hex));
  const nomes = Object.keys(ARQUIVOS_MOD);
  const textos = await Promise.all(nomes.map((k) => ler(ARQUIVOS_MOD[k])));
  definirArteModulos(Object.fromEntries(nomes.map((k, i) => [k, textos[i]])));
  return ARTE;
}

/* ---------- layouts: deitado (PC) e em pé (celular) ---------- */
const LAYOUTS = {
  deitado: { uno: { x: 0, y: 34 }, proto: { x: 232, y: 34 }, vb: [-8, 0, 486, 196] },
  empe: { proto: { x: 0, y: 14 }, uno: { x: 16, y: 184 }, vb: [-6, -2, 257, 344] },
};

export function criarBancada(caixa, opcoes = {}) {
  caixa.classList.add('bancada');
  caixa.innerHTML = '';
  const palco = document.createElement('div');
  palco.className = 'palco';
  caixa.appendChild(palco);
  const svg = el('svg', { class: 'palco-svg', role: 'img', 'aria-label': 'Bancada com Arduino Uno e protoboard' }, palco);
  const camadaHtml = document.createElement('div');
  camadaHtml.className = 'palco-html';
  palco.appendChild(camadaHtml);

  let layoutNome = 'deitado';
  let L = LAYOUTS.deitado;
  const g = {};
  for (const n of ['fundo', 'rotulos', 'destaques', 'pecas', 'fios', 'energia', 'luz', 'esmaecer', 'alvos', 'cursor', 'previa'])
    g[n] = el('g', { class: 'g-' + n }, svg);

  const estado = {
    pecas: [], segurando: null, fioInicio: null, virado: false,
    permitir: new Set(), validar: null, aoMudar: null, removivel: false, alvosVisiveis: [],
    cursor: null, foco: null, modulos: {}, estadoMod: {},
  };
  let seq = 0;

  /* ---------- coordenadas ---------- */
  /** Vaga de cada módulo do kit na bancada (abaixo do Uno/protoboard). */
  function vagas() {
    // fileira de baixo; sobra espaço entre os módulos para os fios passarem
    const v = {}; let x = 4, y = layoutNome === 'deitado' ? 220 : 356, col = 4, alt = 0;
    for (const [k, tipo] of Object.entries(estado.modulos)) {
      const m = MODULOS[tipo];
      if (layoutNome === 'deitado') { v[k] = { x, y }; x += m.w + 26; alt = Math.max(alt, m.h); }
      else { if (col > 4 && col + m.w > 246) { col = 4; y += alt + 26; alt = 0; } v[k] = { x: col, y }; col += m.w + 22; alt = Math.max(alt, m.h); }
    }
    estado._fundoMod = y + alt + 12;
    return v;
  }
  function pos(t) {
    if (t.startsWith('mod:')) {
      const [, k, pino] = t.split(':');
      const v = vagas()[k]; const m = MODULOS[estado.modulos[k]];
      const pp = m.pinos.find((q) => q.id === pino);
      return { x: v.x + pp.x, y: v.y + pp.y };
    }
    const f = lerFuro(t);
    if (f) { const p = furoXY(f.linha, f.coluna); return { x: p.x + L.proto.x, y: p.y + L.proto.y }; }
    const p = PINOS_UNO[t.split(':')[1]];
    return { x: p.x + L.uno.x, y: p.y + L.uno.y };
  }
  function todosTerminais() {
    const lista = [];
    for (const l of 'WXABCDEFGHIJYZ') for (let c = 1; c <= 30; c++) if (existeFuro(l, c)) lista.push('bb:' + l + c);
    for (const k of Object.keys(PINOS_UNO)) lista.push('uno:' + k);
    return lista;
  }
  const TERMINAIS = todosTerminais();
  function terminaisMod() {
    const l = [];
    for (const [k, tipo] of Object.entries(estado.modulos))
      if (estado.pecas.some((p) => p.tipo === 'modulo' && p.k === k)) for (const q of MODULOS[tipo].pinos) l.push(`mod:${k}:${q.id}`);
    return l;
  }
  function maisPerto(x, y, raio = PASSO * 0.75) {
    let melhor = null, d0 = raio * raio;
    for (const t of [...TERMINAIS, ...terminaisMod()]) {
      const p = pos(t); const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < d0) { d0 = d; melhor = t; }
    }
    return melhor;
  }
  function svgPonto(ev) {
    const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  /** ponto do SVG -> pixels dentro do palco */
  function telaPonto(p) {
    const m = svg.getScreenCTM(); const r = palco.getBoundingClientRect();
    return { x: p.x * m.a + m.e - r.left, y: p.y * m.d + m.f - r.top };
  }

  /* ---------- fundo: Uno + protoboard ---------- */
  function desenharFundo() {
    g.fundo.innerHTML = ''; g.rotulos.innerHTML = '';
    el('image', { href: ARTE.uno, x: L.uno.x, y: L.uno.y, width: UNO.w, height: UNO.h }, g.fundo);
    el('image', { href: ARTE.proto, x: L.proto.x, y: L.proto.y, width: PROTO.w, height: PROTO.h }, g.fundo);
    // numeração de 1 em 1 e letras A–J, em cor forte (no lugar do cinza claro do Fritzing)
    for (let c = 1; c <= 30; c++) {
      const x = L.proto.x + furoXY('A', c).x;
      for (const y of [30.4, 122.4]) el('text', { x, y: L.proto.y + y, class: 'proto-num' }, g.fundo).textContent = c;
    }
    for (const l of 'ABCDEFGHIJ') {
      const y = L.proto.y + furoXY(l, 1).y + 1.6;
      for (const x of [6.2, 240.2]) el('text', { x: L.proto.x + x, y, class: 'proto-letra' }, g.fundo).textContent = l;
    }
    // contornos das zonas do esqueleto: ARDUINO (roxo) e montagem da SAÍDA (verde)
    el('rect', { x: L.uno.x - 3, y: L.uno.y - 3, width: UNO.w + 6, height: UNO.h + 6, rx: 6, class: 'zona zona-arduino' }, g.rotulos);
    el('rect', { x: L.proto.x - 3, y: L.proto.y - 3, width: PROTO.w + 6, height: PROTO.h + 6, rx: 6, class: 'zona zona-saida' }, g.rotulos);
    rotulo('Arduino Uno', L.uno.x + 2, L.uno.y - 8, 'arduino');
    rotulo('Protoboard (placa de encaixe)', L.proto.x + 2, L.proto.y - 8, 'saida');
  }
  function rotulo(txt, x, y, tipo) {
    const t = el('text', { x, y, class: 'rotulo rotulo-' + tipo }, g.rotulos);
    t.textContent = txt;
  }

  /* ---------- peças ---------- */
  function desenharPecas() {
    g.pecas.innerHTML = ''; g.fios.innerHTML = '';
    for (const p of estado.pecas) {
      if (p.tipo === 'fio') desenharFio(p, g.fios);
      else if (p.tipo === 'cabo') desenharCabo(p, g.fios);
      else desenharPeca(p, g.pecas);
    }
  }
  function corFio(p) {
    const ids = [p.de, p.para].map((t) => t.split(':')[1]);
    if (ids.some((i) => i && i.startsWith('GND'))) return '#1f2933';
    if (ids.some((i) => i === '5V')) return '#e11d48';
    return '#16a34a';
  }
  /** Liga pontos com cantos arredondados. */
  function polilinha(pts, r = 3) {
    let dd = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
      const k1 = Math.min(r, Math.hypot(x - px, y - py) / 2), k2 = Math.min(r, Math.hypot(nx - x, ny - y) / 2);
      const ux = Math.sign(x - px), uy = Math.sign(y - py), vx = Math.sign(nx - x), vy = Math.sign(ny - y);
      dd += ` L${x - ux * k1},${y - uy * k1} Q${x},${y} ${x + vx * k2},${y + vy * k2}`;
    }
    return dd + ` L${pts[pts.length - 1][0]},${pts[pts.length - 1][1]}`;
  }
  /** Fio de um pino de módulo até o Arduino: sai pelo lado do pino, contorna o módulo e a placa. */
  function rotaModulo(tm, a, b) {
    const [, k, id] = tm.split(':');
    const v = vagas()[k], m = MODULOS[estado.modulos[k]], pp = m.pinos.find((q) => q.id === id);
    const f = (b.x * 0.37 + a.x * 0.11) % 8;
    const pts = [[a.x, a.y]];
    const acima = v.y - 7 - f * 0.6;
    if (pp.lado === 'baixo') {
      const y1 = v.y + m.h + 5 + f * 0.5, x1 = v.x + m.w + 5 + f * 0.7;
      pts.push([a.x, y1], [x1, y1], [x1, acima]);
    } else pts.push([a.x, acima]);
    const ult = pts[pts.length - 1];
    if (b.y < L.uno.y + 20) {          // pinos de cima do Arduino: corredor ao lado da placa
      const cx = layoutNome === 'deitado' ? L.uno.x + 216 + f : L.uno.x - 4 - f;
      const ty = b.y - 6 - f * 0.6;
      pts.push([cx, ult[1]], [cx, ty], [b.x, ty], [b.x, b.y]);
    } else pts.push([b.x, ult[1]], [b.x, b.y]);
    return polilinha(pts);
  }
  function caminhoFio(a, b, ta, tb) {
    if (ta?.startsWith('mod:') && tb?.startsWith('uno:')) return rotaModulo(ta, a, b);
    if (tb?.startsWith('mod:') && ta?.startsWith('uno:')) return rotaModulo(tb, b, a);
    if (Math.abs(a.y - b.y) > 60) {        // fio até um módulo lá embaixo: desce em curva
      const [c, d] = a.y < b.y ? [a, b] : [b, a];
      if (c.y < L.uno.y + 20 && d.y > L.uno.y + 140) {
        // pino de cima do Arduino até um módulo embaixo: contorna a placa por um corredor lateral
        const faixa = (c.x * 0.37) % 9;
        const cx = layoutNome === 'deitado' ? L.uno.x + 216 + faixa : L.uno.x - 4 - faixa;
        const ty = c.y - 6 - faixa * 0.6, by = d.y - 10 - faixa * 0.5;
        const r = 3;
        const pts = [[c.x, c.y], [c.x, ty], [cx, ty], [cx, by], [d.x, by], [d.x, d.y]];
        const seq = c === a ? pts : pts.reverse();
        let dd = `M${seq[0][0]},${seq[0][1]}`;
        for (let i = 1; i < seq.length - 1; i++) {
          const [px, py] = seq[i - 1], [x, y] = seq[i], [nx, ny] = seq[i + 1];
          const k1 = Math.min(r, Math.hypot(x - px, y - py) / 2), k2 = Math.min(r, Math.hypot(nx - x, ny - y) / 2);
          const ux = Math.sign(x - px), uy = Math.sign(y - py), vx = Math.sign(nx - x), vy = Math.sign(ny - y);
          dd += ` L${x - ux * k1},${y - uy * k1} Q${x},${y} ${x + vx * k2},${y + vy * k2}`;
        }
        return dd + ` L${seq[seq.length - 1][0]},${seq[seq.length - 1][1]}`;
      }
      const sobe = c.y < 120 ? c.y - 14 : c.y + 14;
      return `M${a.x},${a.y} C${a.x},${a === c ? sobe : d.y - 16} ${b.x},${b === d ? d.y - 16 : sobe} ${b.x},${b.y}`;
    }
    const topo = Math.min(a.y, b.y) - (layoutNome === 'deitado' ? 18 : 10);
    return `M${a.x},${a.y} C${a.x},${topo} ${b.x},${topo} ${b.x},${b.y}`;
  }
  function desenharFio(p, pai) {
    const a = pos(p.de), b = pos(p.para);
    const grupo = el('g', { class: 'peca fio', 'data-id': p.id }, pai);
    const d = caminhoFio(a, b, p.de, p.para);
    el('path', { d, class: 'fio-borda' }, grupo);
    el('path', { d, class: 'fio-cor', stroke: corFio(p) }, grupo);
    for (const q of [a, b]) el('circle', { cx: q.x, cy: q.y, r: 1.7, class: 'fio-ponta', fill: corFio(p) }, grupo);
    return grupo;
  }
  function desenharCabo(p, pai) {
    const grupo = el('g', { class: 'peca fio cabo', 'data-id': p.id }, pai);
    const a = pos(p.de);
    const cores = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#1f2933'];
    (pinosDoCabo(p.inicio, p.n) || []).forEach((u, i) => {
      const b = pos(u); const a2 = { x: a.x - 6 + i * 12 / (p.n - 1), y: a.y };
      el('path', { d: caminhoFio(a2, b, p.de, u), class: 'fio-cor', stroke: cores[i % 8], 'stroke-width': 1.2 }, grupo);
    });
    return grupo;
  }
  function desenharPeca(p, pai, previa = false) {
    const grupo = el('g', { class: 'peca ' + p.tipo + (previa ? ' previa' : ''), 'data-id': p.id || '' }, pai);
    if (p.tipo === 'modulo') {
      const v = vagas()[p.k];
      grupo.setAttribute('transform', `translate(${v.x} ${v.y})`);
      grupo.innerHTML = corpoModulo(p.comp, estado.estadoMod[p.k] || {});
      grupo.setAttribute('data-k', p.k);
      p._centro = { x: v.x + MODULOS[p.comp].w / 2, y: v.y + 20 };
      return grupo;
    }
    if (p.tipo === 'resistor') {
      const a = pos(p.pernas[0]), b = pos(p.pernas[1]);
      const k = (b.x - a.x) / 40.92;
      el('image', { href: ARTE.resistor, x: a.x - 1 * k, y: a.y - 4.09 * k, width: 42.917 * k, height: 9.71 * k }, grupo);
      p._centro = { x: (a.x + b.x) / 2, y: a.y };
    } else if (p.tipo === 'led') {
      const ka = pos(p.catodo), an = pos(p.anodo);
      const esq = Math.min(ka.x, an.x);
      const virado = an.x < ka.x;
      const k = PASSO / 10, alturaPerna = 9;
      const base = ka.y - alturaPerna;
      for (const q of [ka, an]) el('line', { x1: q.x, y1: base - 1, x2: q.x, y2: q.y, class: 'perna' + (q === an ? ' perna-longa' : '') }, grupo);
      const img = el('image', { href: ARTE.led[p.cor] || ARTE.led.red, x: esq - 6.29 * k, y: base - 35.81 * k,
        width: 21.467 * k, height: 40.565 * k }, grupo);
      if (virado) img.setAttribute('transform', `translate(${2 * esq + PASSO},0) scale(-1,1)`);
      p._centro = { x: esq + PASSO / 2, y: base - 22 * k };
      el('text', { x: an.x, y: an.y + 6.5, class: 'sinal sinal-mais' }, grupo).textContent = '+';
      el('text', { x: ka.x, y: ka.y + 6.5, class: 'sinal sinal-menos' }, grupo).textContent = '−';
    }
    return grupo;
  }

  /* ---------- interação ---------- */
  function terminalOcupado(t) {
    return estado.pecas.some((p) => p.tipo !== 'fio' && terminaisDaPeca(p).includes(t));
  }
  function pecaSegurada(t) {
    const s = estado.segurando;
    if (s && s.tipo === 'modulo') return { tipo: 'modulo', comp: s.comp, k: s.k };
    if (!s || !t || !t.startsWith('bb:')) return null;
    const pernas = pernasDaPeca(s.tipo, t, s.tipo === 'led' && estado.virado);
    if (!pernas) return null;
    const p = { tipo: s.tipo, cor: s.cor, ...pernas };
    if (terminaisDaPeca(p).some(terminalOcupado)) return null;
    return p;
  }
  function atualizarPrevia(t) {
    g.previa.innerHTML = '';
    if (estado.segurando) {
      const p = pecaSegurada(t);
      if (p && p.tipo === 'modulo') { const v = vagas()[p.k], m = MODULOS[p.comp]; el('rect', { x: v.x, y: v.y + 4, width: m.w, height: m.h - 4, rx: 5, class: 'vaga' }, g.previa); return; }
      if (p) desenharPeca(p, g.previa, true);
    } else if (estado.fioInicio && t) {
      const a = pos(estado.fioInicio), b = pos(t);
      el('path', { d: caminhoFio(a, b, estado.fioInicio, t), class: 'fio-previa' }, g.previa);
    }
    if (t && (estado.segurando || estado.permitir.has('fio'))) {
      const q = pos(t);
      el('circle', { cx: q.x, cy: q.y, r: 3.2, class: 'furo-mira' }, g.previa);
    }
  }
  function tentarColocar(p) {
    const v = estado.validar ? estado.validar(p) : { ok: true };
    if (!v.ok) { som('erro'); estado.aoErro?.(v.msg, p); return false; }
    p.id = p.tipo[0] + ++seq;
    estado.pecas.push(p);
    som('encaixe');
    desenharPecas();
    estado.aoMudar?.(p);
    return true;
  }
  function tocarTerminal(t) {
    if (!t) return;
    if (estado.segurando) {
      const p = pecaSegurada(t);
      if (p && p.tipo === 'modulo') { if (tentarColocar(p)) soltar(); return; }
      if (!p) { som('erro'); estado.aoErro?.('Aí não cabe: escolha furos livres da protoboard.'); return; }
      if (tentarColocar(p)) soltar();
      return;
    }
    if (estado.aoTocarFuro && estado.aoTocarFuro(t)) return;
    if (!estado.permitir.has('fio')) return;
    if (!estado.fioInicio) { estado.fioInicio = t; som('clique'); atualizarPrevia(t); estado.aoMudar?.(null); return; }
    if (t === estado.fioInicio) { estado.fioInicio = null; atualizarPrevia(null); return; }
    const ehCabo = (x) => x.startsWith('mod:') && /:C\d$/.test(x);
    let fio = { tipo: 'fio', de: estado.fioInicio, para: t };
    if (ehCabo(fio.de) || ehCabo(fio.para)) {
      const [de, ini] = ehCabo(fio.de) ? [fio.de, fio.para] : [fio.para, fio.de];
      const n = MODULOS[estado.modulos[de.split(':')[1]]].pinos.find((q) => 'mod:' + de.split(':')[1] + ':' + q.id === de).cabo;
      if (!ini.startsWith('uno:') || !pinosDoCabo(ini, n)) { estado.fioInicio = null; g.previa.innerHTML = ''; som('erro'); estado.aoErro?.('O cabo vai nos pinos digitais do Arduino (a partir do pino 2).'); return; }
      fio = { tipo: 'cabo', de, inicio: ini, n };
    }
    estado.fioInicio = null;
    g.previa.innerHTML = '';
    tentarColocar(fio);
  }
  /** Larga a peça segurada ou o fio começado (ESC, botão direito ou toque fora). */
  function cancelar() {
    if (!estado.segurando && !estado.fioInicio) return false;
    estado.fioInicio = null;
    soltar();
    som('clique');
    estado.aoMudar?.(null, 'cancelou');
    return true;
  }
  svg.addEventListener('contextmenu', (ev) => { if (cancelar()) ev.preventDefault(); });
  function soltar() {
    estado.segurando = null;
    g.previa.innerHTML = '';
    caixa.classList.remove('segurando');
    estado.aoSegurar?.(null);
  }

  svg.addEventListener('pointermove', (ev) => {
    const q = svgPonto(ev);
    atualizarPrevia(maisPerto(q.x, q.y, estado.segurando ? PASSO * 2 : PASSO * 0.75));
  });
  svg.addEventListener('pointerleave', () => atualizarPrevia(null));
  // segurar um módulo durante a simulação (ex.: pressionar o botão)
  let modApertado = null;
  svg.addEventListener('pointerdown', (ev) => {
    const gq = ev.target.closest && ev.target.closest('.peca.modulo');
    if (gq && estado.aoPressionarModulo) { modApertado = gq.getAttribute('data-k'); estado.aoPressionarModulo(modApertado, true); }
  });
  window.addEventListener('pointerup', () => { if (modApertado !== null) { estado.aoPressionarModulo?.(modApertado, false); modApertado = null; } });
  svg.addEventListener('pointerup', (ev) => {
    if (arrastou) return;              // foi um arraste da câmera, não um toque
    const q = svgPonto(ev);
    const alvo = ev.target.closest && ev.target.closest('.peca:not(.previa)');
    const tPerto = maisPerto(q.x, q.y, PASSO * 0.9);
    // tocar num pino do Arduino ou de um módulo começa um fio, mesmo que outro fio passe por cima
    if (alvo && estado.removivel && !estado.segurando && !estado.fioInicio && !(tPerto && /^(mod|uno):/.test(tPerto))) {
      const id = alvo.getAttribute('data-id');
      estado.pecas = estado.pecas.filter((p) => p.id !== id);
      som('clique'); desenharPecas(); estado.aoMudar?.(null); limparEnergia();
      return;
    }
    if (ev.button === 2) return;
    if (estado.segurando?.tipo === 'modulo') { tocarTerminal('vaga'); return; }   // módulo vai sempre para a sua vaga
    const dedo = ev.pointerType === 'touch';
    // ímã: no passo guiado, um toque perto do furo marcado vale como toque nele
    const ima = terminalDoIma(q, dedo ? 30 : 16);
    if (ima) { agirELupa(ima); return; }
    // lupa: no celular, com furos pequenos demais para o dedo, o primeiro toque amplia a região
    if (dedo && pxPorUnidade() * PASSO < 22 && perto(q)) { abrirLupa(q); return; }
    const t = maisPerto(q.x, q.y, estado.segurando ? PASSO * 2 : PASSO * 0.9);
    if (!t && (estado.segurando || estado.fioInicio)) { cancelar(); return; }
    agirELupa(t);
  });
  function pxPorUnidade() { return svg.getScreenCTM().a; }
  function perto(q) { return !!maisPerto(q.x, q.y, PASSO * 2.5); }
  /** Furo marcado pelo guia mais perto do toque (raio em pixels da tela). */
  function terminalDoIma(q, raioPx) {
    if (!estado.ima?.length) return null;
    const r = Math.max(PASSO * 0.9, raioPx / pxPorUnidade());
    let melhor = null, d0 = r * r;
    for (const t of estado.ima) {
      if (estado.segurando) {        // peça na mão: o furo só vale se a peça inteira cair nos furos marcados
        const pc = pecaSegurada(t);
        if (!pc || !terminaisDaPeca(pc).every((x) => estado.ima.includes(x))) continue;
      }
      const p = pos(t), d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2;
      if (d < d0) { d0 = d; melhor = t; }
    }
    return melhor;
  }
  // a lupa guarda a câmera de antes e volta para ela depois que o aluno age
  let lupa = null;
  function abrirLupa(q) {
    lupa = { zoom: zoomAluno, centro: centroAluno };
    const alvoPx = 34;                                   // furo com ~34 px entre um e outro
    zoomPara(Math.max(zoomAluno * 1.6, alvoPx / (PASSO * pxPorUnidade()) * zoomAluno), q);
    som('clique');
  }
  function agirELupa(t) {
    const antes = estado.pecas.length, ini = estado.fioInicio;
    tocarTerminal(t);
    const agiu = estado.pecas.length !== antes || estado.fioInicio !== ini;
    if (lupa && agiu) { zoomAluno = lupa.zoom; centroAluno = lupa.centro; lupa = null; aplicarCamera(); estado.aoRedimensionar?.(); }
  }

  // arrastar da gaveta: a peça vai junto com o dedo; soltar em cima da protoboard encaixa
  function arrastarDaGaveta(ev, item) {
    segurar(item);
    const mover = (e) => { const q = svgPonto(e); atualizarPrevia(maisPerto(q.x, q.y, PASSO * 2)); };
    const fim = (e) => {
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerup', fim);
      if (estado.segurando !== item) return;   // o palco já tratou a soltura
      const r = svg.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        const q = svgPonto(e); tocarTerminal(item.tipo === 'modulo' ? 'vaga' : maisPerto(q.x, q.y, PASSO * 2));
      }
    };
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', fim);
  }
  function segurar(item) {
    estado.segurando = item; estado.fioInicio = null;
    caixa.classList.add('segurando');
    som('clique');
    estado.aoSegurar?.(item);
  }

  /* ---------- teclado (funciona em silêncio) ---------- */
  function moverCursor(dx, dy) {
    let f = lerFuro(estado.cursor || 'bb:C10') || { linha: 'C', coluna: 10 };
    const ordem = 'WXABCDEFGHIJYZ';
    let li = ordem.indexOf(f.linha) + dy, c = f.coluna + dx;
    li = Math.max(0, Math.min(ordem.length - 1, li)); c = Math.max(1, Math.min(30, c));
    if (!existeFuro(ordem[li], c)) c += dx || 1;
    estado.cursor = 'bb:' + ordem[li] + Math.max(1, Math.min(30, c));
    desenharCursor();
    atualizarPrevia(estado.cursor);
  }
  function desenharCursor() {
    g.cursor.innerHTML = '';
    if (!estado.cursor) return;
    const q = pos(estado.cursor);
    el('rect', { x: q.x - 4, y: q.y - 4, width: 8, height: 8, rx: 2, class: 'cursor-teclado' }, g.cursor);
  }

  /* ---------- energia, luz, fumaça ---------- */
  function limparEnergia() { g.energia.innerHTML = ''; g.luz.innerHTML = ''; caixa.classList.remove('com-energia'); }
  function mostrarSimulacao(sim, brilhos = {}) {
    limparEnergia();
    for (const p of estado.pecas) {
      if (!sim.ativos.has(p.id)) continue;
      if (p.tipo === 'fio' && !p.de.startsWith('mod:') && !p.para.startsWith('mod:')) el('path', { d: caminhoFio(pos(p.de), pos(p.para)), class: 'energia' }, g.energia);
      if (p.tipo === 'resistor') {
        const a = pos(p.pernas[0]), b = pos(p.pernas[1]);
        el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'energia energia-fina' }, g.energia);
      }
    }
    for (const p of estado.pecas.filter((x) => x.tipo === 'led')) {
      const r = sim.leds[p.id]; if (!r) continue;
      const c = p._centro;
      if (r.estado === 'aceso') {
        const cor = CORES_LED[p.cor]?.luz || '#fff';
        const k = brilhos[p.id] ?? 1;
        el('circle', { cx: c.x, cy: c.y, r: 8 + 8 * k, fill: cor, class: 'brilho', style: `opacity:${0.15 + 0.4 * k}` }, g.luz);
        el('circle', { cx: c.x, cy: c.y, r: 6.5, fill: '#fff', class: 'brilho-miolo', style: `opacity:${0.2 + 0.4 * k}` }, g.luz);
      } else if (r.estado === 'queimado') {
        el('ellipse', { cx: c.x, cy: c.y + 2, rx: 7.5, ry: 11, class: 'queimado' }, g.luz);
        for (let i = 0; i < 3; i++) el('circle', { cx: c.x + (i - 1) * 3, cy: c.y - 10, r: 3 + i, class: 'fumaca f' + i }, g.luz);
      }
    }
    caixa.classList.add('com-energia');
  }

  /* ---------- guia: destaque, esmaecer, balão, mão ---------- */
  function limparGuia() {
    g.destaques.innerHTML = ''; g.esmaecer.innerHTML = ''; g.alvos.innerHTML = '';
    estado.ima = [];
    camadaHtml.innerHTML = '';
  }
  /** Esmaece tudo menos os pontos/retângulos indicados (sem blur). */
  function esmaecer(areas) {
    g.esmaecer.innerHTML = '';
    if (!areas || !areas.length) return;
    const id = 'mask' + Math.random().toString(36).slice(2, 7);
    const defs = el('defs', {}, g.esmaecer);
    const mask = el('mask', { id }, defs);
    el('rect', { x: -2000, y: -2000, width: 5000, height: 5000, fill: '#fff' }, mask);
    for (const a of areas) {
      if (a.r) el('circle', { cx: a.x, cy: a.y, r: a.r, fill: '#000' }, mask);
      else el('rect', { x: a.x, y: a.y, width: a.w, height: a.h, rx: 4, fill: '#000' }, mask);
    }
    el('rect', { x: -2000, y: -2000, width: 5000, height: 5000, class: 'veu', mask: `url(#${id})` }, g.esmaecer);
  }
  function marcarFuros(terminais, classe = 'alvo') {
    if (classe === 'alvo') estado.ima = [...(estado.ima || []), ...terminais];
    for (const t of terminais) { const q = pos(t); el('circle', { cx: q.x, cy: q.y, r: 3.6, class: classe }, g.alvos); }
  }
  function balao(texto, ponto, lado = 'auto', folga = 26) {
    camadaHtml.querySelectorAll('.balao').forEach((b) => b.remove());
    if (!texto) return;
    const b = document.createElement('div');
    b.className = 'balao';
    b.innerHTML = texto;
    camadaHtml.appendChild(b);
    const p = telaPonto(ponto);
    const W = palco.clientWidth, H = palco.clientHeight;
    const bw = b.offsetWidth, bh = b.offsetHeight;
    // o balão nunca cobre os pontos marcados (pinos e furos do passo) nem os pinos do Arduino em foco
    const pr = palco.getBoundingClientRect();
    const evitar = [...g.alvos.querySelectorAll('*'), ...g.destaques.querySelectorAll('*')].map((e) => {
      const r = e.getBoundingClientRect(); return { x: r.left - pr.left - 10, y: r.top - pr.top - 10, w: r.width + 20, h: r.height + 20 };
    }).filter((r) => r.w < W);
    const bate = (x, y) => evitar.some((r) => x < r.x + r.w && x + bw > r.x && y < r.y + r.h && y + bh > r.y);
    const cabe = (x, y) => x >= 4 && y >= 4 && x + bw <= W - 4 && y + bh <= H - 4;
    const cx = Math.max(6, Math.min(W - bw - 6, p.x - bw / 2));
    const cands = [];
    const preferirCima = lado === 'cima' || (lado === 'auto' && p.y + folga + 4 + bh > H);
    const baixo = { x: cx, y: p.y + folga, seta: 'seta-cima' }, cima = { x: cx, y: p.y - bh - folga, seta: 'seta-baixo' };
    cands.push(...(preferirCima ? [cima, baixo] : [baixo, cima]));
    for (const dy of [folga + 40, folga + 90, -(bh + folga + 40), -(bh + folga + 90)]) cands.push({ x: cx, y: p.y + dy, seta: '' });
    cands.push({ x: 6, y: 6, seta: '' }, { x: W - bw - 6, y: 6, seta: '' }, { x: 6, y: H - bh - 6, seta: '' }, { x: W - bw - 6, y: H - bh - 6, seta: '' });
    const ok = cands.find((c) => cabe(c.x, c.y) && !bate(c.x, c.y)) || cands.find((c) => cabe(c.x, c.y)) || baixo;
    const left = ok.x, top = Math.max(4, ok.y);
    b.style.left = left + 'px'; b.style.top = top + 'px';
    if (ok.seta) b.classList.add(ok.seta);
    b.style.setProperty('--seta-x', Math.max(18, Math.min(bw - 18, p.x - left)) + 'px');
  }
  let maoAnim = null;
  function mao(de, para) {
    camadaHtml.querySelectorAll('.mao').forEach((m) => m.remove());
    maoAnim?.cancel();
    if (!para) return;
    const m = document.createElement('div');
    m.className = 'mao'; m.setAttribute('aria-hidden', 'true');
    m.innerHTML = MAO_SVG;
    camadaHtml.appendChild(m);
    const b = telaPonto(para);
    const a = de ? (de.svg ? telaPonto(de.svg) : de) : { x: b.x + 40, y: b.y + 50 };
    maoAnim = m.animate([
      { transform: `translate(${a.x}px, ${a.y}px) scale(1)`, opacity: 0 },
      { transform: `translate(${a.x}px, ${a.y}px) scale(1)`, opacity: 1, offset: 0.12 },
      { transform: `translate(${b.x}px, ${b.y}px) scale(1)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${b.x}px, ${b.y}px) scale(.85)`, opacity: 1, offset: 0.7 },
      { transform: `translate(${b.x}px, ${b.y}px) scale(1)`, opacity: 0 },
    ], { duration: 2200, iterations: Infinity, easing: 'ease-in-out' });
  }
  /** Ponto da gaveta (fora do svg) convertido para coordenadas do palco. */
  function pontoDeElemento(elm) {
    const r = elm.getBoundingClientRect(), p = palco.getBoundingClientRect();
    return { x: r.left + r.width / 2 - p.left, y: r.top + r.height / 2 - p.top };
  }

  /* ---------- câmera: zoom automático no passo + zoom do aluno (rodinha, +, −, barra) ---------- */
  let zoomAluno = 1;            // 1 = sem zoom extra; até 5x
  let centroAluno = null;       // ponto que o aluno levou para o meio (rodinha/arrastar)
  function caixaBase() {
    let [x, y, w, h] = L.vb;
    if (Object.keys(estado.modulos).length) { vagas(); h = estado._fundoMod - y + 4; }
    return { x, y, w, h };
  }
  function ajustarAspecto(c) {
    if (!palco.clientWidth || !palco.clientHeight) return { ...c };
    const asp = palco.clientWidth / palco.clientHeight;
    let { x, y, w, h } = c;
    if (w / h < asp) { const nw = h * asp; x -= (nw - w) / 2; w = nw; } else { const nh = w / asp; y -= (nh - h) / 2; h = nh; }
    return { x, y, w, h };
  }
  /** Caixa automática: tudo, ou a região do passo atual (com folga para o balão). */
  function caixaAuto() {
    const base = caixaBase();
    if (!estado.foco) return base;
    const f = estado.foco, pad = layoutNome === 'empe' ? 14 : 22;
    let c = { x: f.x - pad, y: f.y - pad, w: f.w + 2 * pad, h: f.h + 2 * pad };
    const minW = base.w * (layoutNome === 'empe' ? 0.35 : 0.5);
    if (c.w < minW) { c.x -= (minW - c.w) / 2; c.w = minW; }
    const minH = minW * 0.45;
    if (c.h < minH) { c.y -= (minH - c.h) / 2; c.h = minH; }
    return c;
  }
  let camera = null;
  function aplicarCamera() {
    const base = ajustarAspecto(caixaBase());
    let c = ajustarAspecto(caixaAuto());
    if (zoomAluno !== 1 || centroAluno) {
      const cx = centroAluno ? centroAluno.x : c.x + c.w / 2, cy = centroAluno ? centroAluno.y : c.y + c.h / 2;
      const w = base.w / zoomAluno, h = base.h / zoomAluno;
      c = { x: cx - w / 2, y: cy - h / 2, w, h };
    }
    // não deixa a câmera fugir da bancada
    c.x = Math.max(base.x - c.w * 0.25, Math.min(base.x + base.w - c.w * 0.75, c.x));
    c.y = Math.max(base.y - c.h * 0.25, Math.min(base.y + base.h - c.h * 0.75, c.y));
    camera = c;
    svg.setAttribute('viewBox', `${c.x} ${c.y} ${c.w} ${c.h}`);
    atualizarBarraZoom();
  }
  /** Zoom do aluno mantendo parado o ponto p (coordenadas da bancada). */
  function zoomPara(novo, p) {
    const base = ajustarAspecto(caixaBase());
    novo = Math.max(1, Math.min(5, novo));
    const c = camera || base;
    p = p || { x: c.x + c.w / 2, y: c.y + c.h / 2 };
    const w = base.w / novo, h = base.h / novo;
    const fx = (p.x - c.x) / c.w, fy = (p.y - c.y) / c.h;
    centroAluno = novo === 1 ? null : { x: p.x - fx * w + w / 2, y: p.y - fy * h + h / 2 };
    zoomAluno = novo;
    aplicarCamera();
    estado.aoRedimensionar?.();
  }
  // controles: − barra + e "ver tudo"
  const ctl = document.createElement('div');
  ctl.className = 'zoom-ctl';
  ctl.innerHTML = `<button class="zoom-menos" aria-label="Diminuir o zoom">−</button>
    <input class="zoom-barra" type="range" min="100" max="500" step="10" value="100" aria-label="Zoom">
    <button class="zoom-mais" aria-label="Aumentar o zoom">+</button>
    <button class="zoom-tudo" aria-label="Ver a bancada inteira" title="Ver tudo">⤢</button>`;
  caixa.appendChild(ctl);
  const barra = ctl.querySelector('.zoom-barra');
  const zoomAtual = () => (camera ? ajustarAspecto(caixaBase()).w / camera.w : 1);
  ctl.querySelector('.zoom-mais').addEventListener('click', () => zoomPara(zoomAtual() * 1.3));
  ctl.querySelector('.zoom-menos').addEventListener('click', () => zoomPara(zoomAtual() / 1.3));
  ctl.querySelector('.zoom-tudo').addEventListener('click', () => { estado.foco = null; zoomAluno = 1; centroAluno = null; aplicarCamera(); estado.aoRedimensionar?.(); });
  barra.addEventListener('input', () => zoomPara(barra.value / 100));
  ctl.addEventListener('pointerdown', (e) => e.stopPropagation());
  function atualizarBarraZoom() { if (document.activeElement !== barra) barra.value = Math.round(zoomAtual() * 100); }
  svg.addEventListener('wheel', (ev) => {
    ev.preventDefault();
    zoomPara(zoomAtual() * (ev.deltaY < 0 ? 1.15 : 1 / 1.15), svgPonto(ev));
  }, { passive: false });
  // arrastar o fundo (sem peça na mão) move a câmera
  let arraste = null, arrastou = false;
  svg.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0 || estado.segurando || estado.fioInicio) return;
    arraste = { x: ev.clientX, y: ev.clientY, cam: { ...camera } }; arrastou = false;
  });
  window.addEventListener('pointermove', (ev) => {
    if (!arraste || !camera || !caixa.isConnected) return;
    const dx = ev.clientX - arraste.x, dy = ev.clientY - arraste.y;
    if (!arrastou && Math.hypot(dx, dy) < 8) return;
    if (!arrastou && zoomAtual() <= 1.01) { arraste = null; return; }
    arrastou = true;
    const m = svg.getScreenCTM();
    const c = arraste.cam;
    centroAluno = { x: c.x + c.w / 2 - dx / m.a, y: c.y + c.h / 2 - dy / m.d };
    zoomAluno = zoomAtual();
    aplicarCamera(); estado.aoRedimensionar?.();
  });
  window.addEventListener('pointerup', () => { arraste = null; setTimeout(() => { arrastou = false; }, 0); });
  function escolherLayout() {
    const novo = caixa.clientWidth < 700 && caixa.clientHeight > caixa.clientWidth * 0.6 ? 'empe' : 'deitado';
    if (novo !== layoutNome || !g.fundo.firstChild) {
      layoutNome = novo; L = LAYOUTS[novo];
      caixa.dataset.layout = novo;
      desenharFundo(); desenharPecas();
    }
    aplicarCamera();
  }
  const ro = new ResizeObserver(() => { escolherLayout(); estado.aoRedimensionar?.(); });
  ro.observe(caixa);

  document.addEventListener('keydown', teclado);
  function teclado(ev) {
    if (!caixa.isConnected) { document.removeEventListener('keydown', teclado); return; }
    if (ev.target.closest && ev.target.closest('input,textarea')) return;
    if (ev.key === 'Escape') { if (cancelar()) ev.preventDefault(); return; }
    const mapa = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (mapa[ev.key] && (estado.segurando || estado.permitir.has('fio'))) { ev.preventDefault(); moverCursor(...mapa[ev.key]); }
    else if (ev.key === ' ' && estado.gavetaAtual) { ev.preventDefault(); const it = estado.gavetaAtual(); if (it) { segurar(it); if (!estado.cursor) moverCursor(0, 0); } }
    else if (ev.key === 'Enter' && estado.cursor && (estado.segurando || estado.fioInicio || estado.permitir.has('fio'))) {
      ev.preventDefault(); ev.stopPropagation(); tocarTerminal(estado.cursor);
    }
  }

  const api = window.__bancada = {
    svg, palco, estado,
    pos, telaPonto, pontoDeElemento, nomeTerminal,
    get pecas() { return estado.pecas; },
    definirPecas(lista) { estado.pecas = lista.map((p) => ({ ...p, id: p.id || p.tipo[0] + ++seq })); desenharPecas(); },
    configurar(c) { Object.assign(estado, c); if (c.permitir) estado.permitir = new Set(c.permitir); if (c.modulos) { desenharPecas(); aplicarCamera(); } },
    /** Atualiza o desenho dos módulos com o estado da simulação. */
    atualizarModulos(est) { estado.estadoMod = est; for (const p of estado.pecas.filter((x) => x.tipo === 'modulo')) { const gq = g.pecas.querySelector(`[data-k="${p.k}"]`); if (gq) gq.innerHTML = corpoModulo(p.comp, est[p.k] || {}); } },
    luzLed(id, brilho) { /* brilho 0..1 */ const p = estado.pecas.find((x) => x.id === id); return p; },
    vagaDe: (k) => vagas()[k],
    marcarVaga(k) { const v = vagas()[k], m = MODULOS[estado.modulos[k]]; el('rect', { x: v.x, y: v.y + 4, width: m.w, height: m.h - 4, rx: 5, class: 'alvo vaga-alvo' }, g.alvos); },
    segurar, arrastarDaGaveta, soltar, cancelar,
    virar() { estado.virado = !estado.virado; },
    mostrarSimulacao, limparEnergia,
    limparGuia, esmaecer, marcarFuros, balao, mao,
    lupaAberta: () => !!lupa,
    focar(area) { estado.foco = area; zoomAluno = 1; centroAluno = null; lupa = null; aplicarCamera(); },
    areaDe(terminais, margem = 6) {
      const ps = terminais.map(pos);
      const xs = ps.map((p) => p.x), ys = ps.map((p) => p.y);
      return { x: Math.min(...xs) - margem, y: Math.min(...ys) - margem - 22, w: Math.max(...xs) - Math.min(...xs) + 2 * margem, h: Math.max(...ys) - Math.min(...ys) + 2 * margem + 22 };
    },
    acenderFuros(lista) {
      lista.forEach((t, i) => setTimeout(() => {
        const q = pos(t); el('circle', { cx: q.x, cy: q.y, r: 3.4, class: 'furo-ligado' }, g.destaques); som('tique', i);
      }, i * 180));
    },
    furosLigados,
    destruir() { ro.disconnect(); maoAnim?.cancel(); document.removeEventListener('keydown', teclado); },
    layout: () => layoutNome,
  };
  escolherLayout();
  return api;
}

export const MAO_SVG = `<svg viewBox="0 0 48 56" width="54" height="63"><path d="M17 4c2.5 0 4.5 2 4.5 4.5V26l2-.5V18c0-2.4 1.9-4.3 4.3-4.3s4.2 1.9 4.2 4.3v8.6l1.7-.3V21c0-2.3 1.8-4.1 4.1-4.1s4.2 1.8 4.2 4.1v6.7l.7-.1c2.3 0 4.3 1.9 4.3 4.3v9.6C48 49 41.6 54 34 54H25c-4.2 0-8-2-10.5-5.4L4.3 34.4c-1.4-2-1-4.8 1-6.2 2-1.4 4.6-1 6 .9l1.4 1.9V8.5C12.7 6 14.6 4 17 4z" fill="#fff" stroke="#17324d" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
