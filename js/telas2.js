/* ============================================================
 * telas2.js — mecânicas genéricas, usadas pelas 40 missões:
 *   montagem2  monta qualquer kit (LEDs na protoboard + módulos)
 *   codigo2    completa o código-solução com peças de encaixe
 *   simular2   roda o código no simulador do Uno, com controles
 * ============================================================ */
import { criarBancada, carregarArte, CORES_LED } from './bancada.js';
import { MODULOS, svgModulo, pinosDoCabo, numeroPino } from './modulos.js';
import { simular, terminaisDaPeca, mapaDeNos } from './circuito.js';
import { planejarKit, confere, conferirMontagem } from './kit.js';
import { gerarLinhas, montarCodigo } from './codigo_slots.js';
import { criarArduino, novoHardware } from './vm.js';
import { md, guiaHtml } from './telas.js';
import { som, somLigado } from './som.js';

const h = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
const MIDE = 'assets/mide/';

function figuraItem(k) {
  if (k.tipo === 'resistor') return '<img src="assets/fritzing/resistor_220.svg" alt="" class="fig-res">';
  if (k.tipo === 'led') { const c = CORES_LED[k.cor].hex; return `<svg viewBox="0 0 40 60" class="fig-led"><path d="M8 40V18a12 12 0 0 1 24 0v22z" fill="${c}"/><rect x="5" y="40" width="30" height="5" fill="${c}"/><line x1="15" y1="45" x2="15" y2="56" stroke="#8c8c8c" stroke-width="3"/><line x1="25" y1="45" x2="25" y2="60" stroke="#8c8c8c" stroke-width="3"/></svg>`; }
  if (k.tipo === 'modulo') return `<span class="fig-mod">${svgModulo(k.comp)}</span>`;
  return '<svg viewBox="0 0 60 30" class="fig-fio"><path d="M5 25 C5 0 55 0 55 25" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
}

/* ------------------------------------------------------------ montagem2 */
export async function telaMontagem2(area, tela, ctx) {
  await carregarArte();
  const plano = planejarKit(tela.kit);
  area.innerHTML = `<div class="montagem">
    <div class="cartao bancada-cartao"><div class="bancada-titulo">${md(tela.titulo)}<span class="contador"></span></div><div class="bancada-caixa"></div></div>
    <aside class="cartao gaveta"><h3>Peças da missão</h3><div class="gaveta-itens"></div></aside></div>`;
  const B = criarBancada(area.querySelector('.bancada-caixa'));
  B.configurar({ modulos: plano.modulos });
  const gaveta = area.querySelector('.gaveta-itens'), contador = area.querySelector('.contador');
  gaveta.classList.toggle('muitos', plano.gaveta.length > 3);
  const guiado = tela.modo === 'guiado', livre = tela.modo === 'livre';
  const chave = (k) => k.tipo + (k.cor || '') + (k.k ?? '');
  const quantos = (k) => B.pecas.filter((p) => p.tipo === k.tipo && (k.tipo !== 'led' || p.cor === k.cor) && (k.tipo !== 'modulo' || p.k === k.k)).length;
  const itens = {};
  for (const k of plano.gaveta) {
    const b = h(`<button class="item" data-tipo="${k.tipo}" data-chave="${chave(k)}">${figuraItem(k)}<span class="item-nome">${md(k.nome)}${k.qtd > 1 && k.qtd < 9 ? ` <em class="qtd">×${k.qtd}</em>` : ''}</span><small>${md(k.sub)}</small><span class="item-ok">✓ na placa</span></button>`);
    itens[chave(k)] = { b, k };
    b.addEventListener('pointerdown', (ev) => { if (b.disabled || k.tipo === 'fio') return; ev.preventDefault(); B.arrastarDaGaveta(ev, k); });
    b.addEventListener('click', () => { if (k.tipo === 'fio') B.balao(md('Toque num **pino** e depois no outro ponto do fio.'), B.pos('uno:D12')); });
    gaveta.appendChild(b);
    if (k.tipo === 'led' && livre && !gaveta.querySelector('.virar')) {
      const v = h('<button class="virar">↔ Virar o LED</button>');
      v.addEventListener('click', () => { B.virar(); v.classList.toggle('ativo'); som('clique'); });
      gaveta.appendChild(v);
    }
  }
  function atualizarGaveta(ativa) {
    for (const [c, { b, k }] of Object.entries(itens)) {
      if (k.tipo !== 'fio') { const cheio = quantos(k) >= k.qtd; b.disabled = cheio; b.classList.toggle('colocado', cheio); }
      b.classList.toggle('destaque', c === ativa);
      b.classList.toggle('apagado', !!ativa && c !== ativa && guiado);
    }
  }
  const salvar = () => { ctx.dados.pecas = B.pecas.map(({ _centro, ...p }) => p); };
  if (ctx.dados.pecas && livre) B.definirPecas(ctx.dados.pecas);
  B.configurar({ gavetaAtual: () => Object.values(itens).map((x) => x.k).find((k) => k.tipo !== 'fio' && quantos(k) < k.qtd) });

  const FOLGA = guiado ? 70 : 26;
  let i = 0, ancora = B.pos('bb:C15'), falaAtual = '', erroTimer, lado = 'auto';
  B.configurar({ aoErro: (msg) => {
    const cart = area.querySelector('.bancada-cartao'); cart.classList.add('tremer'); setTimeout(() => cart.classList.remove('tremer'), 400);
    B.balao('⚠️ ' + md(msg), ancora, lado, lado === 'cima' ? 12 : FOLGA);
    clearTimeout(erroTimer); erroTimer = setTimeout(() => falaAtual && B.balao(md(falaAtual), ancora, lado, lado === 'cima' ? 12 : FOLGA), 2800);
  } });

  function mostrarPasso() {
    B.limparGuia();
    const p = plano.passos[i];
    contador.textContent = `passo ${i + 1} de ${plano.passos.length}`;
    const alvos = terminaisDaPeca(p.alvo);
    let ativa, maoAlvo = null; lado = 'auto';
    if (p.alvo.tipo === 'modulo') {
      const v = B.vagaDe(p.k), m = MODULOS[p.alvo.comp];
      ancora = { x: v.x + m.w / 2, y: v.y + 2 }; maoAlvo = { x: v.x + m.w / 2, y: v.y + m.h / 2 }; lado = 'cima';
      B.marcarVaga(p.k);
      ativa = chave({ tipo: 'modulo', k: p.k });
      B.focar({ x: v.x - 10, y: v.y - 30, w: m.w + 20, h: m.h + 40 });
      if (guiado) B.esmaecer([{ x: v.x - 3, y: v.y, w: m.w + 6, h: m.h + 4 }]);
    } else {
      ancora = B.pos(alvos[alvos.length - 1]);
      ativa = p.tipo === 'fio' ? 'fio' : chave({ tipo: p.peca, cor: p.cor });
      B.marcarFuros(alvos);
      if (p.alvo.tipo === 'cabo') B.marcarFuros(pinosDoCabo(p.alvo.inicio, p.alvo.n), 'alvo alvo-fraco');
      if (guiado) B.esmaecer(alvos.map((t) => ({ ...B.pos(t), r: 9 })));
      B.focar(B.areaDe(alvos));
    }
    falaAtual = p.fala;
    B.balao(md(p.fala), ancora, lado, lado === 'cima' ? 12 : FOLGA);
    atualizarGaveta(ativa);
    B.configurar({ permitir: p.tipo === 'fio' ? ['fio'] : [],
      validar: (peca) => {
        if (confere(peca, p.alvo)) return { ok: true };
        if (peca.tipo === 'led' && confere({ ...peca, anodo: peca.catodo, catodo: peca.anodo }, p.alvo))
          return { ok: false, msg: 'O LED está ao contrário: a perna longa (+) vai na coluna do resistor.' };
        if (peca.tipo === 'led' && peca.cor !== p.alvo.cor) return { ok: false, msg: `Agora é o LED ${CORES_LED[p.alvo.cor].nome}.` };
        return { ok: false, msg: p.tipo === 'fio' ? 'Quase! Ligue nos dois pontos que piscam.' : 'Quase! Coloque onde está piscando.' };
      },
      aoMudar: (peca) => { if (peca) { salvar(); i++; avancar(); } },
      aoRedimensionar: () => { B.balao(md(falaAtual), ancora, lado, lado === 'cima' ? 12 : FOLGA); mao(); } });
    const mao = () => {
      if (!guiado) return;
      if (p.tipo === 'peca') B.mao(B.pontoDeElemento(itens[ativa].b), maoAlvo || ancora);
      else B.mao({ svg: B.pos(alvos[0]) }, ancora);
    };
    requestAnimationFrame(mao);
  }
  function avancar() {
    if (i < plano.passos.length) { som('tique', i); mostrarPasso(); return; }
    B.limparGuia(); B.focar(null); atualizarGaveta(null); falaAtual = '';
    B.configurar({ permitir: [], validar: () => ({ ok: false }), aoRedimensionar: null });
    contador.textContent = '';
    ctx.dados.montagemOk = true;
    ctx.acerto('Tudo ligado! Cada peça está no pino certo.');
  }
  function verificar() {
    salvar();
    const r = conferirMontagem(B.pecas, plano, tela.kit);
    if (r.sim) B.mostrarSimulacao(r.sim);
    if (r.ok) { ctx.dados.montagemOk = true; return ctx.acerto('Montagem certa! Agora é o código.'); }
    if (/queimou/.test(r.msg)) som('queima');
    ctx.erro(r.msg + (/queimou/.test(r.msg) ? ' Toque na peça para tirar.' : ''), { aoTentar() { B.limparEnergia(); ctx.botao('VERIFICAR', true, verificar); } });
  }
  if (livre) {
    B.configurar({ permitir: ['fio'], removivel: true, validar: null,
      aoMudar: () => { salvar(); atualizarGaveta(null); B.limparGuia(); ctx.botao('VERIFICAR', B.pecas.length > 0, verificar); } });
    atualizarGaveta(null);
    requestAnimationFrame(() => B.balao(md(tela.fala || 'Monte do seu jeito. Toque numa peça colocada para tirá-la.'), B.pos('bb:C15')));
    ctx.botao('VERIFICAR', B.pecas.length > 0, verificar);
  } else { ctx.botao('VERIFICAR', false); avancar(); }
  ctx.aoSair = () => { clearTimeout(erroTimer); B.destruir(); };
}

/* ------------------------------------------------------------ codigo2 */
const QUANTOS = { guiado: 3, destaque: 4, livre: 6, desafio: 8 };
function dica(slot, linha) {
  if (slot.ehPino) return `Confira na montagem: este componente está no **pino ${slot.certo}**.`;
  if (['HIGH', 'LOW'].includes(slot.certo)) return slot.certo === 'HIGH' ? 'Aqui o pino fica **HIGH** (ligado, 5V).' : 'Aqui o pino fica **LOW** (desligado, 0V).';
  if (slot.certo === 'OUTPUT') return 'O pino vai **mandar** energia: é **SAÍDA** (OUTPUT).';
  if (slot.certo === 'INPUT_PULLUP') return 'Botão: o pino **lê** e usa o resistor interno: **INPUT_PULLUP**.';
  if (slot.certo === 'INPUT') return 'O pino vai **ler** o sensor: é **ENTRADA** (INPUT).';
  if (linha.explica) return 'Leia a explicação: ' + linha.explica.replace(/\n/g, ' ');
  return `O número certo aqui é ${slot.certo.length > 2 ? 'o que está no objetivo da missão' : 'pequeno'}. Tente outra peça.`;
}
export function telaCodigo2(area, tela, ctx) {
  const modo = tela.modo;
  const linhas = gerarLinhas(tela.solucao, QUANTOS[modo], tela.painel);
  const ajuda = modo === 'guiado' || modo === 'destaque';
  area.innerHTML = `<div class="cartao codigo-cartao"><div class="bancada-titulo">${md(tela.titulo)}</div>
    <div class="codigo-corpo"><pre class="editor ${linhas.length > 14 ? 'longo' : ''}"></pre><div class="explicacoes"><div class="explica visivel vazia"><p>Toque num espaço marcado para ver o que a linha faz.</p></div></div></div>
    <div class="bandeja-titulo"></div><div class="bandeja"></div></div>`;
  const editor = area.querySelector('.editor'), bandeja = area.querySelector('.bandeja');
  const expl = area.querySelector('.explicacoes'), btitulo = area.querySelector('.bandeja-titulo');
  const slots = [];
  linhas.forEach((l, li) => {
    const d = h(`<div class="linha" data-linha="${li}"><span class="recuo">${l.recuo}</span></div>`);
    for (const pt of l.partes) {
      if (typeof pt === 'string') { const s = document.createElement('span'); s.className = 'tk'; s.textContent = pt; d.appendChild(s); }
      else {
        const s = h('<button class="slot" aria-label="espaço vazio">&nbsp;</button>');
        const info = { el: s, slot: pt, valor: null, linha: li };
        s.addEventListener('click', () => ativar(slots.indexOf(info)));
        slots.push(info); d.appendChild(s);
      }
    }
    if (!l.partes.length) d.innerHTML += '&nbsp;';
    editor.appendChild(d);
  });
  let ativo = -1;
  window.__codigo = { slots, ativo: () => ativo };   // usado pelo jogador automático
  function mostrarExplicacao(li) {
    const l = linhas[li];
    if (modo === 'desafio') { expl.innerHTML = '<div class="explica visivel vazia"><p>🏆 Desafio: sem dica desta vez. Lembre dos pinos da sua montagem.</p></div>'; return; }
    expl.innerHTML = `<div class="explica visivel">${l.icone ? `<img src="${MIDE + l.icone}" alt="" onerror="this.remove()">` : ''}<p>${l.explica ? md(l.explica).replace(/\n/g, '<br>') : 'Complete esta linha com a peça certa.'}</p></div>`;
  }
  function ativar(k) {
    ativo = k;
    slots.forEach((s, j) => s.el.classList.toggle('ativo', j === k));
    bandeja.innerHTML = '';
    area.querySelectorAll('.codigo-cartao > .balao, .codigo-cartao > .mao').forEach((e) => e.remove());
    if (k < 0) { btitulo.textContent = ''; return; }
    const s = slots[k];
    s.el.scrollIntoView({ block: 'nearest' });
    mostrarExplicacao(s.linha);
    btitulo.textContent = 'Toque na peça que completa o espaço marcado:';
    s.slot.opcoes.forEach((op) => {
      const b = h(`<button class="ficha">${op}</button>`);
      b.addEventListener('click', () => escolher(op, b));
      bandeja.appendChild(b);
      if (modo === 'guiado' && op === s.slot.certo) b.classList.add('destaque');
    });
    if (modo === 'guiado') requestAnimationFrame(() => guiaHtml(area.querySelector('.codigo-cartao'), [...bandeja.children].find((b) => b.textContent === s.slot.certo), null));
  }
  function escolher(op, botao) {
    const s = slots[ativo];
    if (ajuda && op !== s.slot.certo) {
      som('erro'); botao.classList.add('tremer'); setTimeout(() => botao.classList.remove('tremer'), 400);
      const cart = area.querySelector('.codigo-cartao');
      cart.querySelectorAll(':scope > .balao').forEach((e) => e.remove());
      cart.appendChild(h(`<div class="balao fixo">⚠️ ${md(dica(s.slot, linhas[s.linha]))}</div>`));
      return;
    }
    som('encaixe');
    s.valor = op; s.el.textContent = op; s.el.classList.add('cheio'); s.el.classList.remove('errado');
    const prox = slots.findIndex((x, j) => x.valor === null && j > ativo);
    const prox2 = prox >= 0 ? prox : slots.findIndex((x) => x.valor === null);
    if (prox2 >= 0) ativar(prox2);
    else {
      ativar(-1); salvar();
      if (ajuda) { ctx.dados.codigoCerto = true; ctx.acerto('Código pronto! O Arduino vai seguir essas linhas.'); }
      else ctx.botao('VERIFICAR', true, verificar);
    }
  }
  function salvar() { ctx.dados.codigo = montarCodigo(linhas, slots.map((s) => s.valor)); }
  function verificar() {
    const erradas = slots.filter((s) => s.valor !== s.slot.certo);
    if (!erradas.length) { ctx.dados.codigoCerto = true; return ctx.acerto('Código certo! Vamos testar.'); }
    erradas.forEach((s) => s.el.classList.add('errado'));
    ctx.erro(`${erradas.length === 1 ? 'Um espaço está errado' : erradas.length + ' espaços estão errados'}. ${dica(erradas[0].slot, linhas[erradas[0].linha])}`,
      { aoTentar() { ativar(slots.indexOf(erradas[0])); ctx.botao('VERIFICAR', false); } });
  }
  ctx.botao(ajuda ? 'CONTINUAR' : 'VERIFICAR', false);
  ativar(0);
  ctx.aoRedimensionar = () => { if (modo === 'guiado' && ativo >= 0) ativar(ativo); };
}

/* ------------------------------------------------------------ simular2 */
export async function telaSimular2(area, tela, ctx) {
  await carregarArte();
  const plano = planejarKit(tela.kit);
  const codigo = ctx.dados.codigo || tela.solucao;
  area.innerHTML = `<div class="montagem">
    <div class="cartao bancada-cartao"><div class="bancada-titulo">${md(tela.titulo)}<span class="contador relogio"></span></div><div class="bancada-caixa"></div></div>
    <aside class="cartao gaveta painel-sim"><h3>Mexa aqui</h3><div class="controles"></div>
      <h3 class="titulo-serial" hidden>Monitor Serial</h3><pre class="serial" hidden></pre>
      <details class="ver-codigo"><summary>Ver o seu código</summary><pre class="editor pequeno"></pre></details></aside></div>`;
  area.querySelector('.ver-codigo pre').textContent = codigo;
  const B = criarBancada(area.querySelector('.bancada-caixa'));
  B.configurar({ modulos: plano.modulos, permitir: [], validar: () => ({ ok: false }) });
  const pecas = ctx.dados.pecas?.length ? ctx.dados.pecas : plano.alvos.map((a, i) => ({ id: 'r' + i, ...a }));
  B.definirPecas(pecas);
  const no = mapaDeNos(B.pecas);
  const pinoDe = (t) => { for (const u of ['D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'D8', 'D9', 'D10', 'D11', 'D12', 'D13', 'A0', 'A1', 'A2', 'A3', 'A4', 'A5']) if (no('uno:' + u) === no(t)) return numeroPino(u); return null; };
  const ligadoA = (t, u) => (u === 'uno:GND1' ? no(t) === no('uno:GND1') || no(t) === no('uno:GND2') : no(t) === no(u));

  const hw = novoHardware();
  const r = criarArduino(codigo, hw);
  if (!r.ok) { ctx.erro('O código não compilou: ' + (r.erros[0]?.msg || ''), { textoBotao: 'ARRUMAR O CÓDIGO', aoTentar: () => ctx.irPara('codigo2') }); return; }
  const A = r.arduino;

  /* controles e o que cada módulo precisa */
  const controles = area.querySelector('.controles');
  const exigidos = new Set(); const feitos = new Set();
  const estadoMod = {};
  const mexeu = (k) => { feitos.add(k); conferir(); };
  for (const [k, tipo] of Object.entries(plano.modulos)) {
    estadoMod[k] = {};
    if (tipo === 'button') {
      exigidos.add(k);
      const b = h('<button class="controle-botao">Segure o botão</button>');
      const apertar = (v) => { estadoMod[k].pressionado = v; if (v) mexeu(k); };
      b.addEventListener('pointerdown', () => apertar(true));
      b.addEventListener('pointerup', () => apertar(false)); b.addEventListener('pointerleave', () => apertar(false));
      controles.appendChild(b);
    } else if (tipo === 'pot') {
      exigidos.add(k); estadoMod[k].valor = 512;
      const c = h('<label class="controle">Gire o potenciômetro<input type="range" min="0" max="1023" value="512"><span>512</span></label>');
      c.querySelector('input').addEventListener('input', (e) => { estadoMod[k].valor = +e.target.value; c.querySelector('span').textContent = e.target.value; mexeu(k); });
      controles.appendChild(c);
    } else if (tipo === 'sensor') {
      exigidos.add(k); estadoMod[k].cm = 60;
      const c = h('<label class="controle">Distância da mão ao sensor<input type="range" min="2" max="150" value="60"><span>60 cm</span></label>');
      c.querySelector('input').addEventListener('input', (e) => { estadoMod[k].cm = +e.target.value; c.querySelector('span').textContent = e.target.value + ' cm'; mexeu(k); });
      controles.appendChild(c);
    }
  }
  if (!exigidos.size) controles.appendChild(h('<p class="controle-info">Só observe: o Arduino segue o código sozinho.</p>'));
  B.configurar({ aoPressionarModulo: (k, v) => { if (plano.modulos[k] === 'button') { estadoMod[k].pressionado = v; if (v) mexeu(k); } } });

  /* áudio do buzzer */
  let osc = null, ac = null;
  function tocar(freq) {
    if (!somLigado()) freq = 0;
    if (freq && !osc) { ac ||= new AudioContext(); osc = ac.createOscillator(); const g = ac.createGain(); g.gain.value = 0.05; osc.type = 'square'; osc.connect(g).connect(ac.destination); osc.start(); }
    if (osc) { if (freq) osc.frequency.value = freq; else { osc.stop(); osc = null; } }
  }

  /* laço da simulação */
  let t0 = null, rodando = true, assinatura = '';
  const serialEl = area.querySelector('.serial'), relogio = area.querySelector('.relogio');
  function entradas() {
    hw.entradas.digital = {}; hw.entradas.analog = {}; hw.entradas.distanciaCm = {}; hw.entradas.trigOk = {};
    for (const [k, tipo] of Object.entries(plano.modulos)) {
      const m = `mod:${k}:`;
      if (tipo === 'button') { const p = pinoDe(m + 'S'); if (p !== null && ligadoA(m + 'GND', 'uno:GND1') && estadoMod[k].pressionado) hw.entradas.digital[p] = 0; }
      if (tipo === 'pot') { const p = pinoDe(m + 'S'); if (p !== null && ligadoA(m + '5V', 'uno:5V') && ligadoA(m + 'GND', 'uno:GND1')) hw.entradas.analog[p] = estadoMod[k].valor; }
      if (tipo === 'sensor') { const e = pinoDe(m + 'ECHO'); const tr = pinoDe(m + 'TRIG'); if (e !== null && tr !== null && ligadoA(m + 'VCC', 'uno:5V')) hw.entradas.distanciaCm[e] = estadoMod[k].cm; }
    }
  }
  // pino que acende cada LED (a montagem não muda durante a simulação)
  const pinoDoLed = {};
  for (const l of B.pecas.filter((x) => x.tipo === 'led'))
    for (let q = 2; q < 20; q++) if (simular(B.pecas, { [q]: 'HIGH' }).leds[l.id]?.estado === 'aceso') { pinoDoLed[l.id] = q; break; }
  let simCache = null, pinosAss = '';
  function saidas() {
    const pinos = {}, brilhos = {};
    for (let p = 0; p < 20; p++) if (hw.modo[p] === 1 && (hw.pwm[p] > 0 || hw.valor[p])) pinos[p] = 'HIGH';
    const pa = JSON.stringify(pinos);
    if (pa !== pinosAss) { pinosAss = pa; simCache = simular(B.pecas, pinos); }
    const sim = simCache;
    for (const [id, q] of Object.entries(pinoDoLed)) brilhos[id] = Math.round(((hw.pwm[q] ?? 255) / 255) * 20) / 20;
    let freq = 0;
    for (const [k, tipo] of Object.entries(plano.modulos)) {
      const m = `mod:${k}:`, e = estadoMod[k];
      if (tipo === 'buzzer') { const p = pinoDe(m + '+'); const t = p !== null && hw.tom[p]; const on = t && (t.ate === Infinity || t.ate > A.us) && ligadoA(m + '-', 'uno:GND1'); e.tocando = !!on; if (on) freq = t.freq; }
      if (tipo === 'servo') { const p = pinoDe(m + 'S'); const s = hw.servo.find((x) => x && x.pino === p); if (s && ligadoA(m + '5V', 'uno:5V')) e.angulo = s.angulo; }
      if (tipo === 'sensor') e.medindo = true;
      if (tipo === 'display1' || tipo === 'display2') {
        e.seg = [];
        ['C1', 'C2'].forEach((c, d) => {
          const cabo = B.pecas.find((x) => x.tipo === 'cabo' && x.de === m + c); if (!cabo) return;
          const ps = pinosDoCabo(cabo.inicio, 8).map((u) => numeroPino(u.replace('uno:', '')));
          const comumLigado = hw.modo[ps[7]] === 1 && !hw.valor[ps[7]];
          e.seg[d] = {}; 'abcdefg'.split('').forEach((sg, j) => { e.seg[d][sg] = comumLigado && hw.valor[ps[j]] === 1; });
        });
      }
      if (tipo === 'lcd') {
        const ok = ligadoA(m + 'SDA', 'uno:A4') && ligadoA(m + 'SCL', 'uno:A5') && ligadoA(m + 'VCC', 'uno:5V');
        e.linhas = ok && hw.lcd && hw.lcd.ligado ? hw.lcd.linhas : ['', '']; e.luz = ok && hw.lcd?.luz;
      }
    }
    tocar(freq);
    const ass = JSON.stringify([pinos, brilhos, estadoMod]);
    if (ass !== assinatura) { assinatura = ass; B.mostrarSimulacao(sim, brilhos); B.atualizarModulos(estadoMod); }
  }
  function quadro(ts) {
    if (!rodando) return;
    if (t0 === null) t0 = ts;
    entradas();
    A.rodarAte((ts - t0) * 1000);
    saidas();
    relogio.textContent = '⏱ ' + ((ts - t0) / 1000).toFixed(1) + ' s';
    if (hw.serialLigada) {
      serialEl.hidden = false; area.querySelector('.titulo-serial').hidden = false;
      const txt = hw.serial.split('\n').slice(-7).join('\n');
      if (serialEl.textContent !== txt) serialEl.textContent = txt;
    }
    if (A.erro) { rodando = false; tocar(0); ctx.erro(`O Arduino parou na linha ${A.erro.linha}: ${A.erro.msg}.`); return; }
    requestAnimationFrame(quadro);
  }
  let pronto = false;
  function conferir() {
    if (pronto) return;
    if ([...exigidos].every((k) => feitos.has(k)) && performance.now() - inicio > 1500) {
      pronto = true;
      ctx.acerto(tela.sucesso || 'Funcionou! O Arduino seguiu o seu código.');
    }
  }
  const inicio = performance.now();
  requestAnimationFrame(quadro);
  const dicaInicial = exigidos.size ? 'Use o painel **Mexa aqui** e veja o Arduino responder.' : 'Veja o Arduino seguir o seu código.';
  requestAnimationFrame(() => B.balao(md(tela.fala || dicaInicial), B.pos('bb:C15')));
  setTimeout(() => B.limparGuia(), 3500);
  const timer = setInterval(conferir, 400);
  ctx.botao('CONTINUAR', false);
  window.__sim = { hw, A, estadoMod, mexeu };   // usado pelo jogador automático
  ctx.aoSair = () => { rodando = false; clearInterval(timer); tocar(0); ac?.close(); B.destruir(); };
}

/* ------------------------------------------------------------ conceito2: slide do professor com módulo ou imagem do MIDE */
export function telaConceito2(area, tela, ctx) {
  const fig = tela.modulo ? svgModulo(tela.modulo, { valor: 700, angulo: 120, seg: [{ b: 1, c: 1 }], linhas: ['Ola, mundo!', ''], luz: true, medindo: true })
    : `<img src="${MIDE + tela.imagem}" alt="" class="slide-img">`;
  const corpo = tela.textos
    ? `<div class="slide-itens">${tela.textos.map((t) => `<p>${md(t)}</p>`).join('')}</div>`
    : `<dl class="slide-itens"><div><dt>O que é</dt><dd>${md(tela.oque)}</dd></div>
        <div><dt>Como funciona</dt><dd>${md(tela.como)}</dd></div><div><dt>Para que serve</dt><dd>${md(tela.para)}</dd></div></dl>`;
  area.innerHTML = `<div class="cartao slide"><div class="slide-faixa"><h2>${md(tela.titulo)}${tela.sentido ? ` <span>(${md(tela.sentido)})</span>` : ''}</h2></div>
    <div class="slide-corpo"><div class="slide-figura">${fig}</div>${corpo}</div>
    ${tela.exemplo ? `<div class="slide-rodape"><b>Exemplo:</b> ${md(tela.exemplo)}</div>` : ''}</div>`;
  ctx.botao('CONTINUAR', true, () => ctx.proxima());
}

export const TELAS2 = { montagem2: telaMontagem2, codigo2: telaCodigo2, simular2: telaSimular2, conceito2: telaConceito2 };
