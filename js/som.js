/* som.js — efeitos sonoros sintetizados (sem arquivos de áudio) */
let ctx = null;
let ligado = localStorage.getItem('ino-som') !== 'off';

export function somLigado() { return ligado; }
export function alternarSom() { ligado = !ligado; localStorage.setItem('ino-som', ligado ? 'on' : 'off'); return ligado; }

function nota(freq, ini, dur, tipo = 'sine', vol = 0.18) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.value = freq;
  const t = ctx.currentTime + ini;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export function som(nome, extra = 0) {
  if (!ligado) return;
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch { return; }
  switch (nome) {
    case 'clique': nota(660, 0, 0.06, 'triangle', 0.08); break;
    case 'encaixe': nota(520, 0, 0.05, 'square', 0.06); nota(880, 0.05, 0.08, 'triangle', 0.1); break;
    case 'tique': nota(700 + extra * 60, 0, 0.07, 'triangle', 0.08); break;
    case 'acerto': nota(660, 0, 0.12); nota(990, 0.1, 0.22); break;
    case 'erro': nota(220, 0, 0.18, 'sawtooth', 0.07); nota(180, 0.12, 0.22, 'sawtooth', 0.06); break;
    case 'liga': nota(440, 0, 0.08, 'triangle', 0.1); nota(880, 0.06, 0.15, 'triangle', 0.1); break;
    case 'desliga': nota(660, 0, 0.08, 'triangle', 0.08); nota(330, 0.06, 0.12, 'triangle', 0.08); break;
    case 'queima': nota(140, 0, 0.5, 'sawtooth', 0.12); nota(90, 0.2, 0.5, 'square', 0.06); break;
    case 'fim': [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.11, 0.25)); break;
  }
}
