/* ============================================================
 * cenas.js — ilustrações animadas (SVG no código)
 * Cada cena devolve { el, definir(estado) } e pode chamar
 * aoTocar() quando o aluno toca na parte interativa.
 * ============================================================ */
import { CORES_LED, MAO_SVG } from './bancada.js';

const svgDe = (vb, corpo) => {
  const d = document.createElement('div');
  d.className = 'cena';
  d.innerHTML = `<svg viewBox="${vb}" class="cena-svg" xmlns="http://www.w3.org/2000/svg">${corpo}</svg>`;
  return d;
};

/* ---------- 1. quarto de noite, interruptor e lâmpada ---------- */
function quarto({ aoTocar }) {
  const d = svgDe('0 0 800 450', `
    <defs>
      <radialGradient id="qLuz" cx="50%" cy="20%" r="70%"><stop offset="0" stop-color="#fff6c2" stop-opacity=".95"/><stop offset=".55" stop-color="#ffe680" stop-opacity=".35"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="800" height="450" class="q-parede"/>
    <rect y="360" width="800" height="90" class="q-chao"/>
    <g class="q-janela"><rect x="80" y="70" width="170" height="150" rx="8" fill="#16243f" stroke="#c8d6e5" stroke-width="10"/>
      <circle cx="200" cy="115" r="22" fill="#f4f1c9"/><circle cx="210" cy="108" r="20" fill="#16243f"/>
      <circle cx="120" cy="100" r="2.5" fill="#fff"/><circle cx="150" cy="170" r="2" fill="#fff"/><circle cx="215" cy="185" r="2" fill="#fff"/>
      <line x1="165" y1="70" x2="165" y2="220" stroke="#c8d6e5" stroke-width="6"/></g>
    <g class="q-cama"><rect x="430" y="290" width="300" height="70" rx="14" fill="#5b7bd5"/><rect x="430" y="270" width="80" height="40" rx="12" fill="#fff"/>
      <rect x="420" y="250" width="18" height="130" rx="6" fill="#8d5a3b"/><rect x="722" y="300" width="18" height="80" rx="6" fill="#8d5a3b"/></g>
    <line x1="400" y1="0" x2="400" y2="70" stroke="#555" stroke-width="4"/>
    <path d="M370 70h60l-10 30h-40z" fill="#2c3e50"/>
    <circle cx="400" cy="112" r="20" class="q-lampada"/>
    <rect width="800" height="450" fill="url(#qLuz)" class="q-luz"/>
    <rect width="800" height="450" class="q-escuro"/>
    <g class="q-interruptor alvo-toque" tabindex="0" role="button" aria-label="Interruptor">
      <rect x="300" y="210" width="58" height="86" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
      <rect x="317" y="228" width="24" height="50" rx="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <rect x="319" y="230" width="20" height="22" rx="4" class="q-tecla"/>
      <rect x="290" y="200" width="78" height="106" rx="14" class="anel-toque"/>
    </g>
    <text x="329" y="330" class="cena-rotulo claro">interruptor</text>
    <text x="400" y="165" class="cena-rotulo claro">lâmpada</text>`);
  const s = d.querySelector('svg');
  const toque = () => aoTocar?.();
  const it = s.querySelector('.q-interruptor');
  it.addEventListener('click', toque);
  it.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toque(); } });
  return { el: d, alvo: it, definir: (e) => s.classList.toggle('aceso', !!e.aceso) };
}

/* ---------- 2. dentro da parede: o caminho da energia ---------- */
function parede({ aoTocar }) {
  const d = svgDe('0 0 800 450', `
    <rect width="800" height="450" fill="#f3e9dc"/>
    <rect x="40" y="40" width="720" height="370" rx="18" fill="#e8d9c4" stroke="#cbb79b" stroke-width="4" stroke-dasharray="14 10"/>
    <text x="400" y="80" class="cena-rotulo">dentro da parede</text>
    <g><rect x="80" y="180" width="110" height="90" rx="12" fill="#475569"/><text x="135" y="232" class="cena-rotulo claro">energia</text><text x="135" y="296" class="cena-rotulo">da rua</text></g>
    <path d="M190 225 H330" class="fio-p"/><path d="M190 225 H330" class="energia-p e1"/>
    <g class="p-chave alvo-toque" tabindex="0" role="button" aria-label="Interruptor">
      <circle cx="335" cy="225" r="9" fill="#334155"/><circle cx="445" cy="225" r="9" fill="#334155"/>
      <line x1="335" y1="225" x2="440" y2="225" class="p-alavanca" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
      <rect x="315" y="150" width="150" height="110" rx="16" class="anel-toque"/>
    </g>
    <text x="390" y="290" class="cena-rotulo">interruptor</text>
    <path d="M445 225 H600 V150" class="fio-p"/><path d="M445 225 H600 V150" class="energia-p e2"/>
    <circle cx="600" cy="125" r="28" class="q-lampada"/>
    <circle cx="600" cy="125" r="60" class="p-brilho"/>
    <text x="600" y="80" class="cena-rotulo">lâmpada</text>
    <path d="M628 125 H700 V330 H135 V270" class="fio-p volta"/><path d="M628 125 H700 V330 H135 V270" class="energia-p e3"/>
    <text x="420" y="360" class="cena-rotulo">o caminho volta (fecha a volta)</text>`);
  const s = d.querySelector('svg');
  const it = s.querySelector('.p-chave');
  it.addEventListener('click', () => aoTocar?.());
  it.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoTocar?.(); } });
  return { el: d, alvo: it, definir: (e) => s.classList.toggle('fechado', !!e.aceso) };
}

/* ---------- 3. o pino 12 do Arduino é um interruptor ---------- */
function pino({ aoTocar, cor = 'green', numero = 12 }) {
  const c = CORES_LED[cor];
  const d = svgDe('0 0 800 450', `
    <rect width="800" height="450" fill="#f7fbff"/>
    <g class="pn-placa"><rect x="60" y="90" width="330" height="270" rx="22" fill="#0e8a96"/>
      <text x="225" y="250" class="cena-rotulo claro grande">ARDUINO UNO</text>
      <rect x="90" y="110" width="270" height="44" rx="6" fill="#1f2933"/>
      ${[13, 12, 11, 10, 9, 8].map((n, i) => `<g class="pn-pino ${n === numero ? 'pn-alvo alvo-toque' : ''}" ${n === numero ? 'tabindex="0" role="button" aria-label="Pino ' + n + '"' : ''}>
        <rect x="${102 + i * 42}" y="118" width="26" height="26" rx="4" class="pn-furo"/>
        <text x="${115 + i * 42}" y="180" class="cena-rotulo claro">${n}</text>
        ${n === numero ? `<rect x="${94 + i * 42}" y="108" width="42" height="80" rx="10" class="anel-toque"/>` : ''}</g>`).join('')}
    </g>
    <path d="M157 118 C157 40, 560 40, 560 190" class="fio-p pn-fio"/>
    <path d="M157 118 C157 40, 560 40, 560 190" class="energia-p pn-energia"/>
    <g transform="translate(530 180)">
      <circle cx="30" cy="40" r="70" fill="${c.luz}" class="pn-brilho"/>
      <path d="M8 70 V30 a22 22 0 0 1 44 0 V70 z" fill="${c.hex}" opacity=".85"/>
      <path d="M4 70 h52 v10 h-52z" fill="${c.hex}"/>
      <line x1="20" y1="80" x2="20" y2="140" stroke="#8c8c8c" stroke-width="5"/>
      <line x1="40" y1="80" x2="40" y2="160" stroke="#8c8c8c" stroke-width="5"/>
    </g>
    <text x="560" y="365" class="cena-rotulo">LED</text>
    <g class="pn-estado"><rect x="430" y="380" width="330" height="54" rx="27" class="pn-etiqueta"/>
      <text x="595" y="415" class="pn-texto cena-rotulo claro"></text></g>`);
  const s = d.querySelector('svg');
  const it = s.querySelector('.pn-alvo');
  it.addEventListener('click', () => aoTocar?.());
  it.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoTocar?.(); } });
  const txt = s.querySelector('.pn-texto');
  const definir = (e) => {
    s.classList.toggle('alto', !!e.aceso);
    txt.textContent = e.aceso ? `pino ${numero}: HIGH (ligado, 5V)` : `pino ${numero}: LOW (desligado, 0V)`;
  };
  definir({});
  return { el: d, alvo: it, definir };
}

/* ---------- 4. LED de perto ---------- */
function ledReal() {
  const d = svgDe('0 0 400 400', `
    <circle cx="200" cy="130" r="110" fill="#ff5a4f" class="lr-brilho"/>
    <path d="M150 210 V110 a50 50 0 0 1 100 0 V210 z" fill="#e60000" opacity=".85"/>
    <path d="M140 210 h120 v18 h-120z" fill="#c00"/>
    <path d="M165 110 a35 35 0 0 1 25 -32" stroke="#fff" stroke-width="7" fill="none" opacity=".6" stroke-linecap="round"/>
    <line x1="175" y1="228" x2="175" y2="330" stroke="#8c8c8c" stroke-width="8" stroke-linecap="round"/>
    <line x1="225" y1="228" x2="225" y2="370" stroke="#8c8c8c" stroke-width="8" stroke-linecap="round"/>
    <text x="110" y="320" class="cena-rotulo">perna curta (−)</text>
    <text x="300" y="370" class="cena-rotulo">perna longa (+)</text>`);
  return { el: d, definir() {} };
}

/* ---------- 5. resistor = mangueira apertada ---------- */
function resistorReal() {
  const d = svgDe('0 0 600 400', `
    <text x="300" y="40" class="cena-rotulo">como apertar a mangueira: passa menos água</text>
    <path d="M30 110 H230 Q300 110 300 125 Q300 140 370 140 H570" fill="none" stroke="#22c55e" stroke-width="44" stroke-linecap="round"/>
    <path d="M30 110 H570" class="agua" fill="none" stroke="#7dd3fc" stroke-width="16" stroke-dasharray="14 12"/>
    <g transform="translate(270 80)"><path d="M10 10 q20 -30 40 0 M10 80 q20 30 40 0" stroke="#f59e0b" stroke-width="12" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(60 230)">
      <line x1="0" y1="60" x2="480" y2="60" stroke="#9ca3af" stroke-width="8" stroke-linecap="round"/>
      <rect x="140" y="28" width="200" height="64" rx="30" fill="#d9b382"/>
      <rect x="175" y="28" width="16" height="64" fill="#e11d48"/><rect x="210" y="28" width="16" height="64" fill="#e11d48"/>
      <rect x="245" y="28" width="16" height="64" fill="#7c4a2d"/><rect x="300" y="28" width="12" height="64" fill="#d4af37"/>
      <path d="M0 60 H480" class="energia-p" stroke-width="5"/>
    </g>
    <text x="300" y="385" class="cena-rotulo">resistor (peça que segura a corrente)</text>`);
  return { el: d, definir() {} };
}

/* ---------- 6. varanda (desafio) ---------- */
function varanda({ aoTocar }) {
  const d = svgDe('0 0 800 450', `
    <defs><radialGradient id="vLuz" cx="50%" cy="40%" r="55%"><stop offset="0" stop-color="#ff7a6e" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a6e" stop-opacity="0"/></radialGradient></defs>
    <rect width="800" height="450" fill="#0f1b33"/>
    <circle cx="680" cy="80" r="30" fill="#f4f1c9"/>
    <path d="M150 200 L400 60 L650 200 Z" fill="#8d3b2f"/>
    <rect x="190" y="200" width="420" height="200" fill="#e8d3b0"/>
    <rect x="360" y="270" width="80" height="130" rx="6" fill="#6b4226"/>
    <rect x="230" y="250" width="90" height="70" rx="6" fill="#16243f" stroke="#fff" stroke-width="5"/>
    <rect x="480" y="250" width="90" height="70" rx="6" fill="#16243f" stroke="#fff" stroke-width="5"/>
    <rect y="400" width="800" height="50" fill="#1e3a2a"/>
    <circle cx="400" cy="235" r="150" fill="url(#vLuz)" class="v-luz"/>
    <circle cx="400" cy="232" r="14" class="v-lampada"/>
    <text x="400" y="440" class="cena-rotulo claro">luz da varanda</text>`);
  const s = d.querySelector('svg');
  return { el: d, definir: (e) => s.classList.toggle('aceso', !!e.aceso) };
}

const CENAS = { quarto, parede, pino, ledReal, resistorReal, varanda };
export function criarCena(nome, opcoes = {}) { return CENAS[nome](opcoes); }
export { MAO_SVG };
