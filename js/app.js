/* ============================================================
 * app.js — trilha (home), mapa do módulo e jogador de fases
 * Rotas: #/  ·  #/modulo/led  ·  #/fase/led_1/0..4
 * ============================================================ */
import { UNIDADE, MODULOS } from './conteudo/led_1.js';
import { TELAS, md } from './telas.js';
import { som, somLigado, alternarSom } from './som.js';

const UNIDADES = { led_1: UNIDADE };
const app = document.getElementById('app');
const XP_FASE = 20;

/* ---------- progresso salvo no navegador ---------- */
const prog = JSON.parse(localStorage.getItem('ino-progresso') || '{"feitas":{},"xp":0}');
const salvarProg = () => localStorage.setItem('ino-progresso', JSON.stringify(prog));
const feita = (u, f) => !!prog.feitas[u + '/' + f];
const liberada = (u, idx) => idx === 0 || feita(u, UNIDADES[u].fases[idx - 1].id);

function topo(conteudo = '') {
  return `<header class="topo"><a class="logo" href="#/"><img src="assets/icone.svg" alt=""> Ino <em>Academy</em></a>${conteudo}
    <span class="xp" title="Pontos de experiência">⚡ ${prog.xp} XP</span>
    <button class="som-botao" aria-label="Ligar ou desligar o som">${somLigado() ? '🔊' : '🔇'}</button></header>`;
}
function ligarSom() {
  app.querySelector('.som-botao')?.addEventListener('click', (e) => { e.currentTarget.textContent = alternarSom() ? '🔊' : '🔇'; });
}

/* ---------- HOME: um card por módulo ---------- */
function home() {
  const feitasLed = UNIDADE.fases.filter((f) => feita('led_1', f.id)).length;
  app.innerHTML = topo() + `<main class="home">
    <h1>Sua trilha de Arduino</h1>
    <p class="sub">Monte o circuito, escreva o código e veja funcionar.</p>
    <div class="esqueleto">${chips(['entrada', 'arduino', 'saida'])}</div>
    <div class="modulos">${MODULOS.map((m, i) => `
      <a class="modulo ${m.pronto ? '' : 'em-breve'}" ${m.pronto ? `href="#/modulo/${m.id}"` : 'aria-disabled="true"'} style="--cor:${m.cor}">
        <span class="modulo-icone">${ICONES[m.id]}</span>
        <span class="modulo-num">Módulo ${i + 1}</span><b>${m.nome}</b><small>${m.sub}</small>
        ${m.pronto ? `<span class="anel" style="--p:${(feitasLed / 25) * 100}%"></span>` : '<span class="breve">Em breve</span>'}
      </a>`).join('')}</div>
    <p class="credito">Desenhos das peças feitos com <a href="https://fritzing.org" target="_blank" rel="noopener">Fritzing</a> (CC-BY-SA 3.0).</p></main>`;
  ligarSom();
}

/* ---------- MAPA DO MÓDULO: trilha de fases estilo Duolingo ---------- */
function modulo(id) {
  const m = MODULOS.find((x) => x.id === id);
  if (!m?.pronto) return home();
  const u = UNIDADE;
  const atual = u.fases.findIndex((f, i) => liberada('led_1', i) && !feita('led_1', f.id));
  const zig = [0, 60, 90, 60, 0];
  app.innerHTML = topo() + `<main class="mapa" style="--cor:${m.cor}">
    <a class="voltar" href="#/">← Módulos</a>
    ${m.unidades.map((nome, ui) => ui === 0 ? `
      <section class="unidade"><div class="unidade-faixa"><small>Unidade 1</small><b>${nome}</b></div>
        <div class="caminho">${u.fases.map((f, i) => {
          const ok = feita('led_1', f.id), lib = liberada('led_1', i);
          return `<div class="no-linha" style="--dx:${zig[i]}px">
            <a class="no ${ok ? 'feito' : ''} ${lib ? '' : 'trancado'} ${i === atual ? 'atual' : ''}" ${lib ? `href="#/fase/led_1/${i}"` : 'aria-disabled="true"'}>
              ${ok ? '★' : lib ? ['👀', '✋', '🔁', '💪', '🏆'][i] : '🔒'}</a>
            <span class="no-nome">${f.nome}${i === atual ? ' <em>começar</em>' : ''}</span></div>`;
        }).join('')}</div></section>` : `
      <section class="unidade bloqueada"><div class="unidade-faixa"><small>Unidade ${ui + 1}</small><b>${nome}</b><span class="breve">Em breve</span></div></section>`).join('')}
  </main>`;
  ligarSom();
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
  if (['montagem', 'simular'].includes(t.tipo)) return ['arduino', 'saida'];
  if (t.tipo === 'codigo') return ['arduino'];
  return [t.zona || 'saida'];
}

let ctxAtual = null;
function fase(uid, idx) {
  const u = UNIDADES[uid];
  const f = u?.fases[idx];
  if (!f || !liberada(uid, idx)) return modulo('led');
  let t = 0;
  const dados = {};
  app.innerHTML = `<div class="jogo">
    <header class="jogo-topo"><a class="sair" href="#/modulo/${u.modulo}" aria-label="Sair da fase">✕</a>
      <div class="barra"><i></i></div><span class="xp">⚡ ${prog.xp}</span>
      <button class="som-botao" aria-label="Ligar ou desligar o som">${somLigado() ? '🔊' : '🔇'}</button></header>
    <div class="jogo-info"><div class="esqueleto"></div><div class="fase-nome">Missão ${u.numero} · ${u.nome} · <b>${f.nome}</b></div></div>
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
    app.querySelector('.esqueleto').innerHTML = chips(zonasDaTela(tela));
    area.className = 'area tela-' + tela.tipo;
    area.innerHTML = '';
    ctx.botao('CONTINUAR', false);
    TELAS[tela.tipo](area, tela, ctx);
  }
  function fim() {
    const primeira = !feita(uid, f.id);
    if (primeira) { prog.feitas[uid + '/' + f.id] = true; prog.xp += XP_FASE; salvarProg(); }
    som('fim');
    app.querySelector('.esqueleto').innerHTML = chips(['arduino', 'saida']);
    area.className = 'area tela-fim';
    area.innerHTML = `<div class="cartao fim"><div class="medalha">${['👀', '✋', '🔁', '💪', '🏆'][idx]}</div>
      <h2>Fase “${f.nome}” concluída!</h2><p>${primeira ? `+${XP_FASE} XP` : 'Revisão feita.'}</p>
      ${idx === u.fases.length - 1 ? '<p class="fim-extra">Você terminou a Missão 1! Em breve: <b>Piscando um LED</b>.</p>' : ''}</div>`;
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
