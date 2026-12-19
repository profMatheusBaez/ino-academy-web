/* ============================================================
 * app.js — trilha (home), mapa do módulo e jogador de fases
 * Rotas: #/  ·  #/modulo/led  ·  #/fase/led_1/0..4
 * ============================================================ */
import { UNIDADES, ORDEM, MODULOS, unidadesDoModulo } from './conteudo/unidades.js';
import { TELAS as TELAS1, md } from './telas.js';
import { TELAS2 } from './telas2.js';
import { som, somLigado, alternarSom } from './som.js';

const TELAS = { ...TELAS1, ...TELAS2 };
const app = document.getElementById('app');
const XP_FASE = 20;

/* ---------- progresso salvo no navegador ---------- */
const prog = JSON.parse(localStorage.getItem('ino-progresso') || '{"feitas":{},"xp":0}');
const salvarProg = () => localStorage.setItem('ino-progresso', JSON.stringify(prog));
const feita = (u, f) => !!prog.feitas[u + '/' + f];
const unidadeFeita = (u) => UNIDADES[u].fases.every((f) => feita(u, f.id));
/* Acesso livre às unidades e fases para testes. O progresso continua salvo. */
const unidadeAberta = (u) => !!UNIDADES[u];
const liberada = (u, idx) => !!UNIDADES[u]?.fases[idx];
const fasesFeitas = (setor) => unidadesDoModulo(setor).reduce((n, u) => n + UNIDADES[u].fases.filter((f) => feita(u, f.id)).length, 0);

function topo(conteudo = '') {
  return `<header class="topo"><a class="logo" href="#/"><img src="assets/icone.svg" alt=""> Ino <em>Academy</em></a>${conteudo}
    <span class="xp" title="Pontos de experiência">⚡ ${prog.xp} XP</span>
    <button class="som-botao" aria-label="Ligar ou desligar o som">${somLigado() ? '🔊' : '🔇'}</button></header>`;
}
function ligarSom() {
  app.querySelector('.som-botao')?.addEventListener('click', (e) => { e.currentTarget.textContent = alternarSom() ? '🔊' : '🔇'; });
}

/* ---------- HOME: destaque + um card por módulo com a peça real ---------- */
const FOTO = { led: 'LED-5mm-red-leg.svg', botao: 'botao.svg', pot: 'pot.svg', us: 'hc-sr04.svg',
  buzzer: 'buzzer.svg', servo: 'servo.svg', d7: 'display7.svg', lcd: 'lcd16x2.svg' };
function proximaFase() {
  for (const u of ORDEM) {
    if (!unidadeAberta(u)) continue;
    const i = UNIDADES[u].fases.findIndex((f) => !feita(u, f.id));
    if (i >= 0) return { u, i };
  }
  return null;
}
function home() {
  const total = ORDEM.reduce((n, u) => n + UNIDADES[u].fases.length, 0);
  const feitas = MODULOS.reduce((n, m) => n + fasesFeitas(m.id), 0);
  const prox = proximaFase();
  const pu = prox && UNIDADES[prox.u];
  app.innerHTML = topo() + `<main class="home">
    <section class="heroi">
      <div class="heroi-texto">
        <h1>Aprenda Arduino montando <span>de verdade</span></h1>
        <p class="sub">Pegue as peças, ligue os fios, complete o código e veja o circuito funcionar.</p>
        ${pu ? `<a class="botao principal heroi-botao" href="#/fase/${prox.u}/${prox.i}">${feitas ? 'Continuar' : 'Começar'}: ${pu.nome}</a>` : ''}
        <div class="heroi-barra"><span style="width:${(feitas / total) * 100}%"></span></div>
        <small class="heroi-conta">${feitas} de ${total} fases feitas</small>
      </div>
      <div class="heroi-foto" aria-hidden="true">
        <img class="h-uno" src="assets/fritzing/arduino_Uno_Rev3_breadboard.svg" alt="">
        <img class="h-us" src="assets/fritzing/hc-sr04.svg" alt="">
        <img class="h-pot" src="assets/fritzing/pot.svg" alt="">
        <img class="h-led" src="assets/fritzing/LED-5mm-red-leg.svg" alt="">
        <img class="h-servo" src="assets/fritzing/servo.svg" alt="">
      </div>
    </section>
    <h2 class="home-titulo">Módulos</h2>
    <div class="modulos">${MODULOS.map((m, i) => {
      const n = fasesFeitas(m.id), tot = unidadesDoModulo(m.id).length * 5;
      return `
      <a class="modulo" href="#/modulo/${m.id}" style="--cor:${m.cor}">
        <span class="modulo-foto"><img src="assets/fritzing/${FOTO[m.id]}" alt="${m.nome}" loading="lazy"></span>
        <span class="modulo-info"><span class="modulo-num">Módulo ${i + 1}</span><b>${m.nome}</b><small>${m.sub}</small>
        <span class="modulo-barra"><span style="width:${(n / tot) * 100}%"></span></span><small class="modulo-conta">${n}/${tot} fases</small></span>
      </a>`;
    }).join('')}</div>
    <p class="credito">Desenhos das peças feitos com <a href="https://fritzing.org" target="_blank" rel="noopener">Fritzing</a> (CC-BY-SA 3.0). Missões do Ino Academy / MIDE EDU.</p></main>`;
  ligarSom();
}

/* ---------- MAPA DO MÓDULO: trilha de fases estilo Duolingo ---------- */
function modulo(id) {
  const m = MODULOS.find((x) => x.id === id);
  if (!m) return home();
  const zig = [0, 60, 90, 60, 0];
  const lista = unidadesDoModulo(id);
  let marcado = false;
  app.innerHTML = topo() + `<main class="mapa" style="--cor:${m.cor}">
    <a class="voltar" href="#/">← Módulos</a>
    ${lista.map((uid, ui) => {
      const u = UNIDADES[uid];
      if (!unidadeAberta(uid)) return `<section class="unidade bloqueada"><div class="unidade-faixa"><small>Unidade ${ui + 1}</small><b>${u.nome}</b><span class="breve">🔒 termine a anterior</span></div></section>`;
      const atual = marcado ? -1 : u.fases.findIndex((f, i) => liberada(uid, i) && !feita(uid, f.id));
      if (atual >= 0) marcado = true;
      return `<section class="unidade" id="u-${uid}"><div class="unidade-faixa"><small>Unidade ${ui + 1} · Missão ${u.numero}</small><b>${u.nome}</b></div>
        <div class="caminho">${u.fases.map((f, i) => {
          const ok = feita(uid, f.id), lib = liberada(uid, i);
          return `<div class="no-linha" style="--dx:${zig[i]}px">
            <a class="no ${ok ? 'feito' : ''} ${lib ? '' : 'trancado'} ${i === atual ? 'atual' : ''}" ${lib ? `href="#/fase/${uid}/${i}"` : 'aria-disabled="true"'}>
              ${ok ? '★' : lib ? ['👀', '✋', '🔁', '💪', '🏆'][i] : '🔒'}</a>
            <span class="no-nome">${f.nome}${i === atual ? ' <em>começar</em>' : ''}</span></div>`;
        }).join('')}</div></section>`;
    }).join('')}
  </main>`;
  ligarSom();
  const atualEl = app.querySelector('.no.atual');
  if (atualEl) requestAnimationFrame(() => atualEl.scrollIntoView({ block: 'center' }));
}

/* ---------- JOGADOR DE FASE ---------- */
const ZONAS = {
  entrada: { nome: 'ENTRADA', verbo: 'sente', cor: '#3b82f6' },
  arduino: { nome: 'ARDUINO', verbo: 'segue o código', cor: '#8b5cf6' },
  saida: { nome: 'SAÍDA', verbo: 'mostra', cor: '#22a559' },
};
function chips(ativas) {
  return Object.entries(ZONAS).map(([k, z]) =>
    `<span class="zona-chip ${ativas.includes(k) ? '' : 'fraca'}" style="--c:${z.cor}"><b>${z.nome}:</b> ${z.verbo}</span>`).join('');
}
function zonasDaTela(t) {
  if (t.zonas) return t.tipo === 'codigo2' ? ['arduino'] : t.zonas;
  if (['montagem', 'simular'].includes(t.tipo)) return ['arduino', 'saida'];
  if (t.tipo === 'codigo') return ['arduino'];
  return [t.zona || 'saida'];
}

let ctxAtual = null;
function fase(uid, idx) {
  const u = UNIDADES[uid];
  const f = u?.fases[idx];
  if (!f || !liberada(uid, idx)) return u ? modulo(u.modulo) : home();
  let t = 0;
  const dados = {};
  app.innerHTML = `<div class="jogo">
    <header class="jogo-topo"><a class="sair" href="#/modulo/${u.modulo}" aria-label="Sair da fase">✕</a>
      <div class="barra"><i></i></div><span class="xp">⚡ ${prog.xp}</span>
      <button class="som-botao" aria-label="Ligar ou desligar o som">${somLigado() ? '🔊' : '🔇'}</button></header>
    <div class="jogo-info"><div class="fase-nome">Missão ${u.numero} · ${u.nome} · <b>${f.nome}</b></div></div>
    <main class="area"></main>
    <footer class="rodape"><div class="rodape-dentro">
      <div class="feedback"><span class="fb-icone"></span><div><b class="fb-titulo"></b><p class="fb-texto"></p></div></div>
      <span class="teclas">Teclas: <kbd>ENTER</kbd> continua · <kbd>ESPAÇO</kbd> pega a peça · <kbd>← →</kbd> movem · <kbd>ESC</kbd> solta</span>
      <button class="principal" disabled>CONTINUAR</button></div></footer></div>`;
  ligarSom();
  const area = app.querySelector('.area'), rodape = app.querySelector('.rodape');
  const botao = rodape.querySelector('.principal'), barra = app.querySelector('.barra i');
  let acaoBotao = null;

  const ctx = {
    dados,
    botao(texto, ativo, acao) { botao.textContent = texto; botao.disabled = !ativo; acaoBotao = acao || null; },
    acerto(texto) {
      som('acerto');
      rodape.className = 'rodape certo';
      rodape.querySelector('.fb-icone').textContent = '✔';
      rodape.querySelector('.fb-titulo').textContent = 'Mandou bem!';
      rodape.querySelector('.fb-texto').innerHTML = md(texto);
      ctx.botao('CONTINUAR', true, () => ctx.proxima());
    },
    erro(texto, op = {}) {
      som('erro');
      rodape.className = 'rodape errado';
      rodape.querySelector('.fb-icone').textContent = '✖';
      rodape.querySelector('.fb-titulo').textContent = 'Ainda não…';
      rodape.querySelector('.fb-texto').innerHTML = md(texto);
      ctx.botao(op.textoBotao || 'TENTAR DE NOVO', true, () => { limparFeedback(); op.aoTentar?.(); });
    },
    proxima() { t++; mostrar(); },
    irPara(tipo) { const k = f.telas.findIndex((x) => x.tipo === tipo); t = k >= 0 ? k : t; mostrar(); },
  };
  ctxAtual = ctx;
  function limparFeedback() { rodape.className = 'rodape'; }
  botao.addEventListener('click', () => acaoBotao?.());
  function mostrar() {
    ctx.aoSair?.(); ctx.aoSair = null; ctx.aoRedimensionar = null;
    limparFeedback();
    barra.style.width = (t / f.telas.length) * 100 + '%';
    if (t >= f.telas.length) return fim();
    const tela = f.telas[t];
    area.className = 'area tela-' + tela.tipo;
    area.innerHTML = '';
    ctx.botao('CONTINUAR', false);
    TELAS[tela.tipo](area, tela, ctx);
  }
  function fim() {
    const primeira = !feita(uid, f.id);
    if (primeira) { prog.feitas[uid + '/' + f.id] = true; prog.xp += XP_FASE; salvarProg(); }
    som('fim');
    const proxima = UNIDADES[ORDEM[ORDEM.indexOf(uid) + 1]];
    area.className = 'area tela-fim';
    area.innerHTML = `<div class="cartao fim"><div class="medalha">${['👀', '✋', '🔁', '💪', '🏆'][idx]}</div>
      <h2>Fase “${f.nome}” concluída!</h2><p>${primeira ? `+${XP_FASE} XP` : 'Revisão feita.'}</p>
      ${idx === u.fases.length - 1 ? `<p class="fim-extra">Você terminou a Missão ${u.numero}!${proxima ? ` Próxima: <b>${proxima.nome}</b>.` : ' Você completou a trilha inteira! 🎉'}</p>` : ''}</div>`;
    app.querySelector('.xp').textContent = '⚡ ' + prog.xp;
    ctx.botao('CONTINUAR', true, () => { location.hash = '#/modulo/' + u.modulo; });
  }
  mostrar();
}

/* ENTER aciona o botão principal (em silêncio) */
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' || e.defaultPrevented) return;
  const b = app.querySelector('.rodape .principal');
  if (b && !b.disabled && !(e.target.closest && e.target.closest('button:not(.principal), a'))) { e.preventDefault(); b.click(); }
});
window.addEventListener('resize', () => ctxAtual?.aoRedimensionar?.());

function rota() {
  ctxAtual?.aoSair?.(); ctxAtual = null;
  const p = location.hash.replace(/^#\/?/, '').split('/');
  if (p[0] === 'modulo') modulo(p[1]);
  else if (p[0] === 'fase') fase(p[1], +p[2]);
  else home();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', rota);

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');

/* ícones dos módulos (SVG simples, cor do setor) */
const ICONES = {
  led: '<svg viewBox="0 0 48 48"><circle cx="24" cy="18" r="16" fill="#fff6" /><path d="M16 30V18a8 8 0 0 1 16 0v12z" fill="#fff"/><rect x="13" y="30" width="22" height="4" fill="#fff"/><path d="M20 34v10M28 34v12" stroke="#fff" stroke-width="3"/></svg>',
  botao: '<svg viewBox="0 0 48 48"><rect x="8" y="14" width="32" height="24" rx="4" fill="#fff"/><circle cx="24" cy="26" r="7" fill="currentColor"/></svg>',
  pot: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" fill="#fff"/><path d="M24 24l8-10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
  us: '<svg viewBox="0 0 48 48"><rect x="4" y="16" width="40" height="18" rx="3" fill="#fff"/><circle cx="15" cy="25" r="6" fill="currentColor"/><circle cx="33" cy="25" r="6" fill="currentColor"/></svg>',
  buzzer: '<svg viewBox="0 0 48 48"><circle cx="20" cy="24" r="12" fill="#fff"/><path d="M36 16q6 8 0 16M40 12q9 12 0 24" stroke="#fff" stroke-width="3" fill="none"/></svg>',
  servo: '<svg viewBox="0 0 48 48"><rect x="8" y="18" width="32" height="18" rx="3" fill="#fff"/><path d="M20 18h22" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="18" r="4" fill="currentColor"/></svg>',
  d7: '<svg viewBox="0 0 48 48"><path d="M16 8h16M14 10v12M34 10v12M16 24h16M14 26v12M34 26v12M16 40h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
  lcd: '<svg viewBox="0 0 48 48"><rect x="4" y="12" width="40" height="24" rx="3" fill="#fff"/><path d="M10 20h20M10 28h12" stroke="currentColor" stroke-width="4"/></svg>',
};

rota();
