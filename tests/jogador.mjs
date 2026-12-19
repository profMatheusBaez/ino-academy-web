/* Jogador automático: joga as 5 fases da Missão 1 no PC (1920x1080) e no celular (390x844),
 * tira prints de cada tela e falha se aparecer erro no console.
 * Uso: node tests/jogador.mjs [url-base] [pasta-prints]
 * Precisa de playwright-core e de um Chrome (CHROME=/caminho). */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { UNIDADE } from '../js/conteudo/led_1.js';
import { pernasDaPeca } from '../js/circuito.js';

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright-core'); } catch { pw = require(process.env.PW || '/tmp/pw/node_modules/playwright-core'); }
const BASE = process.argv[2] || 'http://localhost:8790/';
const PASTA = process.argv[3] || 'prints';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

const LIVRE = (pino) => ({
  resistor: { pernas: ['bb:E10', 'bb:E14'] }, led: { catodo: 'bb:A13', anodo: 'bb:A14' },
  fios: [['uno:D' + pino, 'bb:C10'], ['uno:GND1', 'bb:C13']],
});

async function jogar(nomeDisp, viewport, toque) {
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport, hasTouch: toque, isMobile: toque, deviceScaleFactor: toque ? 2 : 1 });
  const erros = [];
  page.on('console', (m) => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', (e) => erros.push(String(e)));
  const dir = `${PASTA}/${nomeDisp}`; mkdirSync(dir, { recursive: true });
  let n = 0;
  const print = async (nome) => { await esperar(450); await page.screenshot({ path: `${dir}/${String(++n).padStart(2, '0')}-${nome}.png` }); };
  const principal = async () => { await page.waitForSelector('.principal:not([disabled])', { timeout: 5000 }); await page.click('.principal'); await esperar(350); };
  const pontoTela = (t) => page.evaluate((t) => { const B = window.__bancada; const p = B.pos(t); const m = B.svg.getScreenCTM(); return { x: p.x * m.a + m.e, y: p.y * m.d + m.f }; }, t);
  const tocar = async (t) => { const p = await pontoTela(t); await page.mouse.click(p.x, p.y); await esperar(250); };
  const certo = () => page.waitForSelector('.rodape.certo', { timeout: 5000 });

  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE + '#/'); await print('home');
  await page.click('a.modulo[href="#/modulo/led"]'); await print('mapa');

  for (let fi = 0; fi < UNIDADE.fases.length; fi++) {
    const f = UNIDADE.fases[fi];
    await page.goto(BASE + '#/fase/led_1/' + fi); await esperar(300);
    for (const [ti, tela] of f.telas.entries()) {
      const nome = `${f.id}-${ti + 1}-${tela.tipo}`;
      await page.waitForSelector('.area.tela-' + tela.tipo, { timeout: 5000 });
      await print(nome);
      if (tela.tipo === 'cena') {
        if (tela.exige) { await page.click('.alvo-toque'); if (tela.exige === 'ligar_desligar') { await print(nome + '-ligado'); await page.click('.alvo-toque'); } }
        await print(nome + '-depois'); await principal();
      } else if (tela.tipo === 'escolha') {
        const k = tela.opcoes.findIndex((o) => o.certo);
        const errada = tela.opcoes.findIndex((o) => !o.certo);
        await page.click(`.opcao >> nth=${errada}`); await principal(); await print(nome + '-erro'); await principal();
        await page.click(`.opcao >> nth=${k}`); await principal(); await certo(); await print(nome + '-certo'); await principal();
      } else if (tela.tipo === 'montagem') {
        await esperar(300);
        const colocar = async (tipo, leg0, arrastar = false) => {
          if (!arrastar) { await page.click(`.item[data-tipo="${tipo}"]`); await tocar(leg0); return; }
          // arrastar de verdade: aperta na gaveta, leva até o furo e solta
          const b = await page.locator(`.item[data-tipo="${tipo}"]`).boundingBox();
          const p = await pontoTela(leg0);
          await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
          for (let k = 1; k <= 8; k++) await page.mouse.move(b.x + (p.x - b.x) * k / 8, b.y + (p.y - b.y) * k / 8);
          await page.mouse.up(); await esperar(250);
        };
        if (tela.passos) {
          for (const [pi, p] of tela.passos.entries()) {
            if (p.tipo === 'proto') { await tocar(p.alvo); await print(nome + '-proto'); await esperar(2300); }
            else if (p.tipo === 'peca') await colocar(p.peca, p.peca === 'led' ? p.alvo.catodo : p.alvo.pernas[0], !toque);
            else { await tocar(p.alvo.de); await tocar(p.alvo.para); }
            if (pi === 1 && fi === 1) { await print(nome + '-passo-led'); }
          }
        } else {
          const a = LIVRE(tela.pino);
          // primeiro um erro de propósito: sem resistor o LED queima
          if (fi === 3) {
            await colocar('led', 'bb:A9');
            await tocar('uno:D12'); await tocar('bb:C10'); await tocar('uno:GND1'); await tocar('bb:C9');
            await principal(); await esperar(300); await print(nome + '-queimou'); await principal();
            for (const t of ['bb:A9', 'bb:C10', 'bb:C9']) { await tocar(t); }
            await page.evaluate(() => window.__bancada.definirPecas([]));
          }
          await colocar('resistor', a.resistor.pernas[0]);
          await colocar('led', a.led.catodo);
          for (const [x, y] of a.fios) { await tocar(x); await tocar(y); }
          await principal();
        }
        await certo(); await print(nome + '-pronto'); await principal();
      } else if (tela.tipo === 'codigo') {
        for (const l of tela.linhas) for (const pt of l.partes) if (typeof pt === 'object') {
          await page.click(`.ficha >> text="${pt.certo}"`); await esperar(200);
        }
        if (tela.modo === 'livre') await principal();
        await certo(); await print(nome + '-pronto'); await principal();
      } else if (tela.tipo === 'simular') {
        await principal(); await certo(); await print(nome + '-aceso'); await principal();
      } else { await principal(); }
    }
    await page.waitForSelector('.tela-fim'); await print(`${f.id}-fim`); await principal();
  }
  await page.goto(BASE + '#/modulo/led'); await print('mapa-final');
  await browser.close();
  return { erros, prints: n };
}

const r1 = await jogar('pc', { width: 1920, height: 1080 }, false);
const r2 = await jogar('celular', { width: 390, height: 844 }, true);
console.log(`PC: ${r1.prints} prints, ${r1.erros.length} erros · Celular: ${r2.prints} prints, ${r2.erros.length} erros`);
for (const e of [...r1.erros, ...r2.erros]) console.log('ERRO:', e);
if (r1.erros.length || r2.erros.length) process.exit(1);
