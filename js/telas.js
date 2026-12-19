/* ============================================================
 * telas.js — uma função por tipo de tela (mecânica)
 * Cada tela recebe (area, tela, ctx). ctx vem de app.js:
 *   ctx.botao(texto, ativo, acao)   botão grande do rodapé
 *   ctx.acerto(texto) / ctx.erro(texto, opcoes)   faixa de feedback
 *   ctx.proxima()   ctx.irPara(tipo)   ctx.dados (memória da fase)
 * ============================================================ */
import { criarCena } from './cenas.js';
import { criarBancada, carregarArte, CORES_LED, MAO_SVG } from './bancada.js';
import { simular, mesmaPeca, terminaisDaPeca, furosLigados, MOTIVOS } from './circuito.js';
import { som } from './som.js';

export const md = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/__(.+?)__/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>')
  .replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
const h = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
const MIDE = 'assets/mide/';

/* balão + mão fantasma em cima de um elemento HTML (telas sem bancada) */
export function guiaHtml(caixa, alvo, texto) {
  caixa.querySelectorAll(':scope > .balao, :scope > .mao').forEach((e) => e.remove());
  if (!alvo) return;
  const r = alvo.getBoundingClientRect(), c = caixa.getBoundingClientRect();
  const px = r.left + r.width / 2 - c.left, py = r.top + r.height / 2 - c.top;
  if (texto) {
    const b = h(`<div class="balao">${md(texto)}</div>`);
    caixa.appendChild(b);
    const bw = b.offsetWidth, bh = b.offsetHeight;
    const emCima = py + r.height / 2 + bh + 30 > c.height;
    const top = emCima ? py - r.height / 2 - bh - 22 : py + r.height / 2 + 22;
    const left = Math.max(6, Math.min(c.width - bw - 6, px - bw / 2));
    b.style.left = left + 'px'; b.style.top = Math.max(4, top) + 'px';
    b.classList.add(emCima ? 'seta-baixo' : 'seta-cima');
    b.style.setProperty('--seta-x', Math.max(18, Math.min(bw - 18, px - left)) + 'px');
  }
  const m = h(`<div class="mao" aria-hidden="true">${MAO_SVG}</div>`);
  caixa.appendChild(m);
  m.animate([
    { transform: `translate(${px + 30}px, ${py + 40}px)`, opacity: 0 },
    { transform: `translate(${px + 6}px, ${py + 8}px)`, opacity: 1, offset: 0.4 },
    { transform: `translate(${px + 6}px, ${py + 8}px) scale(.85)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${px + 6}px, ${py + 8}px)`, opacity: 0 },
  ], { duration: 1800, iterations: Infinity });
}

/* ------------------------------------------------------------ cena */
function telaCena(area, tela, ctx) {
  area.innerHTML = `<div class="cartao cena-cartao"><div class="selo-passo">🔍 passo ${tela.passo?.[0] || 1} de ${tela.passo?.[1] || 1}</div><div class="cena-caixa"></div></div>`;
  const caixa = area.querySelector('.cena-caixa');
  let vezes = 0, aceso = false, viuLigado = false, viuDesligado = false;
  const cena = criarCena(tela.cena, { ...(tela.opcoes || {}), aoTocar() {
    aceso = !aceso; vezes++;
    som(aceso ? 'liga' : 'desliga');
    cena.definir({ aceso });
    if (aceso) viuLigado = true; else viuDesligado = true;
    const feito = tela.exige === 'ligar' ? viuLigado : viuLigado && viuDesligado;
    if (feito) { mostrarFala(tela.depois, false); ctx.botao('CONTINUAR', true, () => ctx.proxima()); }
    else if (tela.exige === 'ligar_desligar' && aceso) mostrarFala('Agora toque de novo para **desligar**.', true);
  } });
  caixa.appendChild(cena.el);
  const legenda = h('<div class="legenda"></div>');
  area.querySelector('.cena-cartao').appendChild(legenda);
  function mostrarFala(txt, comMao) {
    legenda.innerHTML = md(txt);
    caixa.querySelectorAll('.mao').forEach((e) => e.remove());
    if (comMao && cena.alvo) requestAnimationFrame(() => guiaHtml(caixa, cena.alvo, null));
  }
  mostrarFala(tela.fala, !!tela.exige);
  if (tela.exige) ctx.botao('CONTINUAR', false);
  else { ctx.botao('CONTINUAR', true, () => ctx.proxima()); }
  ctx.aoRedimensionar = () => { if (caixa.querySelector('.mao') && cena.alvo) guiaHtml(caixa, cena.alvo, null); };
}

/* ------------------------------------------------------------ conceito (slide do professor) */
function telaConceito(area, tela, ctx) {
  area.innerHTML = `<div class="cartao slide">
    <div class="slide-faixa"><h2>${md(tela.titulo)} <span>(${md(tela.sentido)})</span></h2></div>
    <div class="slide-corpo"><div class="slide-figura"></div>
      <dl class="slide-itens">
        <div><dt>O que é</dt><dd>${md(tela.oque)}</dd></div>
        <div><dt>Como funciona</dt><dd>${md(tela.como)}</dd></div>
        <div><dt>Para que serve</dt><dd>${md(tela.para)}</dd></div>
      </dl></div>
    <div class="slide-rodape"><b>Exemplo:</b> ${md(tela.exemplo)}</div></div>`;
  area.querySelector('.slide-figura').appendChild(criarCena(tela.cena).el);
  ctx.botao('CONTINUAR', true, () => ctx.proxima());
}

/* ------------------------------------------------------------ escolha */
function telaEscolha(area, tela, ctx) {
  area.innerHTML = `<div class="cartao escolha"><h2 class="pergunta">${md(tela.pergunta)}</h2><div class="opcoes"></div></div>`;
  const caixa = area.querySelector('.opcoes');
  let marcada = null;
  tela.opcoes.forEach((o, i) => {
    const b = h(`<button class="opcao">${md(o.texto)}</button>`);
    b.addEventListener('click', () => {
      if (area.classList.contains('respondida')) return;
      caixa.querySelectorAll('.opcao').forEach((x) => x.classList.remove('marcada'));
      b.classList.add('marcada'); marcada = i; som('clique');
      ctx.botao('VERIFICAR', true, verificar);
    });
    caixa.appendChild(b);
  });
  function verificar() {
    const o = tela.opcoes[marcada];
    const botoes = caixa.querySelectorAll('.opcao');
    if (o.certo) {
      area.classList.add('respondida');
      botoes[marcada].classList.add('certa');
      ctx.acerto(o.porque);
    } else {
      botoes[marcada].classList.add('errada');
      ctx.erro(o.porque, { aoTentar() { botoes[marcada].classList.remove('errada', 'marcada'); marcada = null; ctx.botao('VERIFICAR', false); } });
    }
  }
  ctx.botao('VERIFICAR', false);
}

/* ------------------------------------------------------------ aviso curto */
function telaAviso(area, tela, ctx) {
  area.innerHTML = `<div class="cartao aviso"><img src="${MIDE + tela.icone}" alt=""><p>${md(tela.fala)}</p></div>`;
  ctx.botao('CONTINUAR', true, () => ctx.proxima());
}

/* ------------------------------------------------------------ montagem na bancada */
async function telaMontagem(area, tela, ctx) {
  await carregarArte();
  area.innerHTML = `<div class="montagem">
    <div class="cartao bancada-cartao"><div class="bancada-titulo">${md(tela.titulo)}<span class="contador"></span></div><div class="bancada-caixa"></div></div>
    <aside class="cartao gaveta"><h3>Peças da missão</h3><div class="gaveta-itens"></div></aside></div>`;
  const B = criarBancada(area.querySelector('.bancada-caixa'));
  const gaveta = area.querySelector('.gaveta-itens');
  const contador = area.querySelector('.contador');
  const usado = (tipo) => B.pecas.some((p) => p.tipo === tipo);
  const itens = {};
  for (const k of tela.kit) {
    const cor = k.cor ? CORES_LED[k.cor].hex : null;
    const fig = k.tipo === 'resistor' ? `<img src="assets/fritzing/resistor_220.svg" alt="" class="fig-res">`
      : k.tipo === 'led' ? `<svg viewBox="0 0 40 60" class="fig-led"><path d="M8 40V18a12 12 0 0 1 24 0v22z" fill="${cor}"/><rect x="5" y="40" width="30" height="5" fill="${cor}"/><line x1="15" y1="45" x2="15" y2="56" stroke="#8c8c8c" stroke-width="3"/><line x1="25" y1="45" x2="25" y2="60" stroke="#8c8c8c" stroke-width="3"/></svg>`
      : `<svg viewBox="0 0 60 30" class="fig-fio"><path d="M5 25 C5 0 55 0 55 25" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
    const b = h(`<button class="item" data-tipo="${k.tipo}">${fig}<span class="item-nome">${md(k.nome)}</span><small>${md(k.sub)}</small><span class="item-ok">✓ na placa</span></button>`);
    itens[k.tipo] = b;
    b.addEventListener('pointerdown', (ev) => {
      if (b.disabled || k.tipo === 'fio') return;
      ev.preventDefault();
      B.arrastarDaGaveta(ev, k);
    });
    b.addEventListener('click', () => {
      if (k.tipo === 'fio') { B.balao(md('Toque num **pino** do Arduino e depois num **furo** da protoboard.'), B.pos('uno:D12')); }
    });
    gaveta.appendChild(b);
    if (k.tipo === 'led' && tela.modo === 'livre') {
      const v = h(`<button class="virar">↔ Virar o LED</button>`);
      v.addEventListener('click', () => { B.virar(); v.classList.toggle('ativo'); som('clique'); });
      gaveta.appendChild(v);
    }
  }
  function atualizarGaveta(ativo) {
    for (const [tipo, b] of Object.entries(itens)) {
      if (tipo !== 'fio') { b.disabled = usado(tipo); b.classList.toggle('colocado', usado(tipo)); }
      b.classList.toggle('destaque', tipo === ativo);
      b.classList.toggle('apagado', !!ativo && tipo !== ativo && tela.modo === 'guiado');
    }
  }
  B.configurar({ aoErro: (msg, p) => mostrarErroBancada(msg, p) });
  if (ctx.dados.pecasDe?.[tela.titulo]) B.definirPecas(ctx.dados.pecasDe[tela.titulo]);
  const salvar = () => { ctx.dados.pecas = B.pecas.map(({ _centro, ...p }) => p); (ctx.dados.pecasDe ||= {})[tela.titulo] = ctx.dados.pecas; };
  B.configurar({ gavetaAtual: () => { const t = ['resistor', 'led'].find((x) => itens[x] && !usado(x)); return t && tela.kit.find((k) => k.tipo === t); } });

  let erroTimer = null;
  const FOLGA = tela.modo === 'guiado' ? 70 : 26;   // espaço para a mão fantasma não cobrir o balão
  function mostrarErroBancada(msg) {
    const cart = area.querySelector('.bancada-cartao');
    cart.classList.add('tremer');
    setTimeout(() => cart.classList.remove('tremer'), 400);
    B.balao('⚠️ ' + md(msg), ancoraAtual(), 'auto', FOLGA);
    clearTimeout(erroTimer);
    erroTimer = setTimeout(() => passoAtual?.(), 2800);
  }

  /* ---- modo guiado / destaque: um passo por vez ---- */
  let i = 0, passoAtual = null, ancoraAtual = () => B.pos('bb:C15');
  const passos = tela.passos || [];
  function mostrarPasso() {
    B.limparGuia();
    const p = passos[i];
    contador.textContent = `passo ${i + 1} de ${passos.length}`;
    const guiado = tela.modo === 'guiado';
    let alvos = [];
    if (p.tipo === 'proto') alvos = [p.alvo];
    else alvos = terminaisDaPeca(p.alvo);
    const ancora = p.tipo === 'fio' ? B.pos(alvos[1]) : B.pos(alvos[alvos.length - 1]);
    ancoraAtual = () => ancora;
    B.marcarFuros(alvos);
    if (guiado) B.esmaecer([...alvos.map((t) => ({ ...B.pos(t), r: 9 })), ...(p.tipo === 'fio' ? [] : [])]);
    B.balao(md(p.fala), ancora, 'auto', FOLGA);
    B.focar(B.areaDe([...alvos, ...(p.tipo === 'fio' ? [] : [])]));
    atualizarGaveta(p.tipo === 'fio' ? 'fio' : p.peca);
    B.configurar({ permitir: p.tipo === 'fio' ? ['fio'] : [], aoTocarFuro: null,
      validar: (peca) => {
        if (p.tipo === 'proto') return { ok: false };
        if (mesmaPeca(peca, p.alvo)) return { ok: true };
        if (peca.tipo === 'led' && mesmaPeca({ ...peca, anodo: peca.catodo, catodo: peca.anodo }, p.alvo))
          return { ok: false, msg: 'O LED está ao contrário: a perna longa (+) vai na coluna do resistor.' };
        return { ok: false, msg: p.tipo === 'fio' ? 'Quase! Ligue o fio nos dois pontos que piscam.' : 'Quase! Encaixe nos furos que piscam.' };
      },
      aoMudar: (peca) => { if (peca) { salvar(); i++; avancar(); } },
    });
    if (p.tipo === 'proto') {
      B.configurar({ aoTocarFuro: (t) => {
        const ligados = furosLigados(p.alvo);
        if (!ligados.includes(t)) return true;
        B.configurar({ aoTocarFuro: () => true });
        B.limparGuia();
        B.acenderFuros(ligados);
        B.balao(md(p.depois), ancora, 'auto', FOLGA);
        setTimeout(() => { i++; avancar(); }, 2200);
        return true;
      } });
    }
    const mostrarMao = () => {
      if (!guiado) return;
      if (p.tipo === 'peca') B.mao(B.pontoDeElemento(itens[p.peca]), ancora);
      else if (p.tipo === 'fio') B.mao({ svg: B.pos(alvos[0]) }, ancora);
      else B.mao(null, ancora);
    };
    requestAnimationFrame(mostrarMao);
    passoAtual = () => { if (i < passos.length && passos[i] === p) B.balao(md(p.fala), ancora, 'auto', FOLGA); };
    B.configurar({ aoRedimensionar: () => { B.balao(md(p.fala), ancora, 'auto', FOLGA); mostrarMao(); } });
  }
  function avancar() {
    if (i < passos.length) { som('tique', i); mostrarPasso(); return; }
    B.limparGuia(); B.focar(null); atualizarGaveta(null);
    B.configurar({ permitir: [], validar: () => ({ ok: false }), aoRedimensionar: null });
    contador.textContent = '';
    ctx.acerto('Circuito montado! Pino → resistor → LED → GND: o caminho está fechado.');
  }

  if (tela.modo === 'livre') {
    contador.textContent = '';
    B.configurar({ permitir: ['fio'], removivel: true, validar: null,
      aoMudar: () => { salvar(); atualizarGaveta(null); B.limparGuia(); ctx.botao('VERIFICAR', usado('led'), verificarLivre); } });
    atualizarGaveta(null);
    ancoraAtual = () => B.pos('bb:C15');
    ctx.botao('VERIFICAR', usado('led'), verificarLivre);
  } else {
    ctx.botao('VERIFICAR', false);
    avancar();
  }

  function verificarLivre() {
    salvar();
    const sim = simular(B.pecas, { [tela.pino]: 'HIGH' });
    const led = B.pecas.find((p) => p.tipo === 'led');
    const r = sim.leds[led.id];
    B.mostrarSimulacao(sim);
    if (r.estado === 'aceso') { ctx.dados.montagemOk = true; return ctx.acerto(`Montagem certa! Com o pino ${tela.pino} em HIGH, o LED acende.`); }
    let msg = MOTIVOS[r.motivo];
    if (r.estado === 'queimado') som('queima');
    if (r.motivo === 'pino_low') msg = `O fio está em outro pino. Ligue no **pino ${tela.pino}**.`;
    if (r.motivo === 'sem_pino') msg = `Falta ligar o LED ao **pino ${tela.pino}** (passando pelo resistor).`;
    ctx.erro(msg + (r.estado === 'queimado' ? ' Toque nas peças para tirar e monte de novo.' : ''), {
      aoTentar() { B.limparEnergia(); ctx.botao('VERIFICAR', usado('led'), verificarLivre); } });
  }
  ctx.aoSair = () => B.destruir();
}

/* ------------------------------------------------------------ código com peças de encaixe */
const DICAS_SLOT = {
  pino: (certo) => `Aqui vai o número do pino onde o LED está ligado: **${certo}**.`,
  OUTPUT: 'O pino vai **mandar** energia para o LED: é **SAÍDA** (OUTPUT).',
  HIGH: 'Para acender, o pino fica **HIGH** (ligado, 5V).',
};
function dicaDe(slot) { return /^\d+$/.test(slot.certo) ? DICAS_SLOT.pino(slot.certo) : DICAS_SLOT[slot.certo]; }

function telaCodigo(area, tela, ctx) {
  const modo = tela.modo;
  area.innerHTML = `<div class="cartao codigo-cartao"><div class="bancada-titulo">${md(tela.titulo)}</div>
    <div class="codigo-corpo"><pre class="editor"></pre><div class="explicacoes"></div></div>
    <div class="bandeja-titulo"></div><div class="bandeja"></div></div>`;
  const editor = area.querySelector('.editor'), bandeja = area.querySelector('.bandeja');
  const expl = area.querySelector('.explicacoes'), btitulo = area.querySelector('.bandeja-titulo');
  const slots = [];
  const linhaDe = (l, li) => {
    const d = h(`<div class="linha" data-linha="${li}"><span class="recuo">  </span></div>`);
    l.partes.forEach((pt) => {
      if (typeof pt === 'string') d.appendChild(h(`<span class="tk">${pt.replace(/</g, '&lt;')}</span>`));
      else {
        const s = h(`<button class="slot" aria-label="espaço vazio">&nbsp;</button>`);
        const info = { el: s, slot: pt, valor: null, linha: li };
        s.addEventListener('click', () => { if (modo === 'livre') ativar(slots.indexOf(info)); });
        slots.push(info); d.appendChild(s);
      }
    });
    return d;
  };
  const bloco = (cab, secao) => {
    editor.appendChild(h(`<div class="linha cab"><span class="kw">void</span> <span class="fn">${cab}</span>() {</div>`));
    tela.linhas.forEach((l, li) => { if (l.secao === secao) editor.appendChild(linhaDe(l, li)); });
    editor.appendChild(h(`<div class="linha cab">}</div>`));
  };
  bloco('setup', 'setup'); editor.appendChild(h('<div class="linha vazia"> </div>')); bloco('loop', 'loop');
  tela.linhas.forEach((l, li) => {
    const icone = l.icone ? `<img src="${MIDE + l.icone}" alt="">` : '';
    expl.appendChild(h(`<div class="explica" data-linha="${li}">${icone}<p>${md(l.explica)}</p></div>`));
  });
  let ativo = -1;
  function ativar(k) {
    ativo = k;
    slots.forEach((s, j) => s.el.classList.toggle('ativo', j === k));
    bandeja.innerHTML = ''; area.querySelectorAll('.codigo-cartao > .balao, .codigo-cartao > .mao').forEach((e) => e.remove());
    if (k < 0) { btitulo.textContent = ''; return; }
    const s = slots[k];
    btitulo.innerHTML = modo === 'livre' ? 'Escolha a peça para o espaço marcado:' : 'Toque na peça que completa a linha:';
    s.slot.opcoes.forEach((op) => {
      const b = h(`<button class="ficha">${op}</button>`);
      b.addEventListener('click', () => escolher(op, b));
      bandeja.appendChild(b);
      if (modo === 'guiado' && op === s.slot.certo) b.classList.add('destaque');
    });
    if (modo === 'guiado') requestAnimationFrame(() => {
      const certo = [...bandeja.children].find((b) => b.textContent === s.slot.certo);
      guiaHtml(area.querySelector('.codigo-cartao'), certo, null);
    });
  }
  function escolher(op, botao) {
    const s = slots[ativo];
    if (modo !== 'livre' && op !== s.slot.certo) {
      som('erro'); botao.classList.add('tremer'); setTimeout(() => botao.classList.remove('tremer'), 400);
      const cart = area.querySelector('.codigo-cartao');
      cart.querySelectorAll(':scope > .balao').forEach((e) => e.remove());
      const b = h(`<div class="balao fixo">⚠️ ${md(dicaDe(s.slot))}</div>`); cart.appendChild(b);
      return;
    }
    som('encaixe');
    s.valor = op; s.el.textContent = op; s.el.classList.add('cheio'); s.el.classList.remove('errado');
    const linhaOk = slots.filter((x) => x.linha === s.linha).every((x) => x.valor !== null);
    if (linhaOk && modo !== 'livre') expl.querySelector(`[data-linha="${s.linha}"]`).classList.add('visivel');
    const prox = slots.findIndex((x) => x.valor === null);
    if (prox >= 0) ativar(prox);
    else {
      ativar(-1);
      salvar();
      if (modo === 'livre') ctx.botao('VERIFICAR', true, verificar);
      else ctx.acerto('Código pronto! O Arduino vai seguir essas linhas.');
    }
  }
  function salvar() {
    const v = slots.map((s) => s.valor);
    ctx.dados.codigo = { modoPino: v[0], modo: v[1], escrevePino: v[2], valor: v[3] };
  }
  function verificar() {
    const erradas = slots.filter((s) => s.valor !== s.slot.certo);
    if (!erradas.length) {
      expl.querySelectorAll('.explica').forEach((e) => e.classList.add('visivel'));
      return ctx.acerto('Código certo! O Arduino vai seguir essas linhas.');
    }
    erradas.forEach((s) => s.el.classList.add('errado'));
    ctx.erro(dicaDe(erradas[0].slot), { aoTentar() { ativar(slots.indexOf(erradas[0])); ctx.botao('VERIFICAR', false); } });
  }
  ctx.botao(modo === 'livre' ? 'VERIFICAR' : 'CONTINUAR', false);
  ativar(0);
  ctx.aoRedimensionar = () => { if (modo === 'guiado' && ativo >= 0) ativar(ativo); };
}

/* ------------------------------------------------------------ simular */
async function telaSimular(area, tela, ctx) {
  await carregarArte();
  const c = ctx.dados.codigo || {};
  area.innerHTML = `<div class="montagem">
    <div class="cartao bancada-cartao"><div class="bancada-titulo">${md(tela.titulo)}</div><div class="bancada-caixa"></div></div>
    <aside class="cartao gaveta mini-codigo"><h3>Seu código</h3>
      <pre class="editor pequeno"><span class="kw">void</span> <span class="fn">setup</span>() {\n  pinMode(${c.modoPino}, ${c.modo});\n}\n\n<span class="kw">void</span> <span class="fn">loop</span>() {\n  digitalWrite(${c.escrevePino}, ${c.valor});\n}</pre>
      <div class="cena-final"></div></aside></div>`;
  const B = criarBancada(area.querySelector('.bancada-caixa'));
  B.definirPecas(ctx.dados.pecas || []);
  B.configurar({ permitir: [], validar: () => ({ ok: false }) });
  let cenaFinal = null;
  if (tela.cenaFinal) { cenaFinal = criarCena(tela.cenaFinal); area.querySelector('.cena-final').appendChild(cenaFinal.el); }
  requestAnimationFrame(() => B.balao(md(tela.fala), B.pos('bb:C15')));
  ctx.botao('▶ SIMULAR', true, rodar);
  function rodar() {
    B.limparGuia();
    const pinos = {};
    if (c.modo === 'OUTPUT' && c.modoPino === c.escrevePino) pinos[c.escrevePino] = c.valor;
    const sim = simular(B.pecas, pinos);
    B.mostrarSimulacao(sim);
    const led = B.pecas.find((p) => p.tipo === 'led');
    const r = led && sim.leds[led.id];
    if (r && r.estado === 'aceso') {
      som('liga'); cenaFinal?.definir({ aceso: true });
      return ctx.acerto(`O LED acendeu! O pino ${tela.pino} mandou energia pelo resistor até o LED, e ela voltou pelo GND.`);
    }
    if (r?.estado === 'queimado') som('queima');
    let msg = r ? MOTIVOS[r.motivo] : 'Falta o LED na montagem.';
    let voltar = 'montagem';
    if (c.modo !== 'OUTPUT') { msg = 'Com **INPUT** o pino não manda energia. Use **OUTPUT**.'; voltar = 'codigo'; }
    else if (c.modoPino !== c.escrevePino) { msg = `O pinMode usa o pino ${c.modoPino}, mas o digitalWrite usa o ${c.escrevePino}. Têm que ser iguais.`; voltar = 'codigo'; }
    else if (c.valor !== 'HIGH') { msg = MOTIVOS.pino_low; voltar = 'codigo'; }
    else if (r?.motivo === 'pino_low' || r?.motivo === 'sem_pino') { msg = `O código liga o pino ${c.escrevePino}, mas o LED não está ligado nele.`; }
    ctx.erro(msg, { textoBotao: voltar === 'codigo' ? 'ARRUMAR O CÓDIGO' : 'ARRUMAR A MONTAGEM', aoTentar() { ctx.irPara(voltar); } });
  }
  ctx.aoSair = () => B.destruir();
}

export const TELAS = { cena: telaCena, conceito: telaConceito, escolha: telaEscolha, aviso: telaAviso,
  montagem: telaMontagem, codigo: telaCodigo, simular: telaSimular };
