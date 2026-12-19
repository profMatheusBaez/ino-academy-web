/* Jogador automático das missões geradas (todas menos a led_1, que tem o jogador.mjs).
 * Uso: node tests/jogador_todos.mjs [ids separados por vírgula | todos] [pc|celular|ambos] [pasta]
 * Tira um print por tela de cada fase e falha se houver erro no console ou se travar. */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { UNIDADES, ORDEM } from '../js/conteudo/unidades.js';
import { planejarKit } from '../js/kit.js';

const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright-core'); } catch { pw = require(process.env.PW || '/tmp/pw/node_modules/playwright-core'); }
const BASE = process.env.BASE || 'http://localhost:8790/';
const ids = !process.argv[2] || process.argv[2] === 'todos' ? ORDEM.filter((x) => x !== 'led_1') : process.argv[2].split(',');
const disp = process.argv[3] || 'ambos';
const PASTA = process.argv[4] || 'prints-todos';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function jogar(nomeDisp, viewport, toque) {
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport, hasTouch: toque, isMobile: toque, deviceScaleFactor: 1 });
  const erros = [];
  let onde = '';
  page.on('console', (m) => { if (m.type() === 'error') erros.push(onde + ' · ' + m.text()); });
  page.on('pageerror', (e) => erros.push(onde + ' · ' + String(e) + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  page.on('response', (r) => { if (r.status() >= 400) erros.push(onde + ' · ' + r.status() + ' ' + r.url()); });
  let n = 0;
  const principal = async () => { await page.waitForSelector('.principal:not([disabled])', { timeout: 8000 }); await page.click('.principal'); await esperar(250); };
  const pontoTela = (t) => page.evaluate((t) => { const B = window.__bancada; const p = B.pos(t); const m = B.svg.getScreenCTM(); return { x: p.x * m.a + m.e, y: p.y * m.d + m.f }; }, t);
  const tocar = async (t) => { for (let i = 0; i < 2; i++) { const p = await pontoTela(t); if (toque) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y); await esperar(160); if (!(await page.evaluate(() => window.__bancada?.lupaAberta?.()))) break; await esperar(250); } };
  const clicar = async (sel) => { if (toque) await page.tap(sel); else await page.click(sel); };
  const certo = (ms = 8000) => page.waitForSelector('.rodape.certo', { timeout: ms });
  const falhas = [];

  await page.goto(BASE); await page.evaluate(() => localStorage.clear());
  for (const id of ids) {
    const u = UNIDADES[id];
    const dir = `${PASTA}/${nomeDisp}/${id}`; mkdirSync(dir, { recursive: true });
    const print = async (nome) => { await esperar(300); await page.screenshot({ path: `${dir}/${String(++n).padStart(3, '0')}-${nome}.png` }); };
    // libera a unidade: marca as anteriores do módulo como feitas
    await page.evaluate(([u, todas]) => {
      const p = JSON.parse(localStorage.getItem('ino-progresso') || '{"feitas":{},"xp":0}');
      for (const x of todas) for (const f of ['conheca', 'faca', 'varie', 'sem_ajuda', 'desafio']) p.feitas[x + '/' + f] = true;
      localStorage.setItem('ino-progresso', JSON.stringify(p));
    }, [id, ORDEM.slice(0, ORDEM.indexOf(id)).filter((x) => UNIDADES[x].modulo === u.modulo)]);
    await page.reload();
    try {
      for (let fi = 0; fi < u.fases.length; fi++) {
        const f = u.fases[fi];
        await page.goto(BASE + `#/fase/${id}/${fi}`); await esperar(250);
        for (const [ti, tela] of f.telas.entries()) {
          onde = `${nomeDisp} ${id} ${f.id} tela ${ti + 1} (${tela.tipo})`;
          const nome = `${f.id}-${ti + 1}-${tela.tipo}${tela.modo ? '-' + tela.modo : ''}`;
          await page.waitForSelector('.area.tela-' + tela.tipo, { timeout: 8000 });
          await esperar(250);
          if (tela.tipo === 'escolha') {
            await print(nome);
            const k = tela.opcoes.findIndex((o) => o.certo);
            await clicar(`.opcao >> nth=${k}`); await principal(); await certo(); await principal();
          } else if (tela.tipo === 'montagem2') {
            const plano = planejarKit(tela.kit);
            await print(nome);
            const lista = tela.modo === 'livre' ? plano.alvos : plano.passos.map((p) => p.alvo);
            for (const a of lista) {
              if (a.tipo === 'resistor' || a.tipo === 'led' || a.tipo === 'modulo') {
                const chave = a.tipo + (a.cor || '') + (a.k ?? '');
                await clicar(`.item[data-chave="${chave}"]`); await esperar(120);
                if (a.tipo === 'modulo') { const v = await page.evaluate((k) => { const B = window.__bancada; const q = B.vagaDe(k); const m = B.svg.getScreenCTM(); return { x: (q.x + 20) * m.a + m.e, y: (q.y + 25) * m.d + m.f }; }, a.k); if (toque) await page.touchscreen.tap(v.x, v.y); else await page.mouse.click(v.x, v.y); await esperar(160); }
                else await tocar(a.tipo === 'led' ? a.catodo : a.pernas[0]);
              } else if (a.tipo === 'cabo') { await tocar(a.de); await tocar(a.inicio); }
              else { await tocar(a.de); await tocar(a.para); }
            }
            if (tela.modo === 'livre') { await print(nome + '-montado'); await principal(); }
            await certo(); await print(nome + '-pronto'); await principal();
          } else if (tela.tipo === 'codigo2') {
            await print(nome);
            for (let guard = 0; guard < 40; guard++) {
              const certoTxt = await page.evaluate(() => { const c = window.__codigo; const a = c.ativo(); return a >= 0 ? c.slots[a].slot.certo : null; });
              if (certoTxt === null) break;
              const fichas = page.locator('.ficha');
              const cnt = await fichas.count();
              for (let j = 0; j < cnt; j++) if ((await fichas.nth(j).textContent()) === certoTxt) { await fichas.nth(j).click(); break; }
              await esperar(90);
            }
            await certo(); await print(nome + '-pronto'); await principal();
          } else if (tela.tipo === 'simular2') {
            await esperar(800); await print(nome);
            if (await page.locator('.controle-botao').count()) {
              const bs = page.locator('.controle-botao');
              for (let j = 0; j < await bs.count(); j++) { const b = await bs.nth(j).boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await esperar(700); await print(nome + '-pressionado' + j); await page.mouse.up(); }
            }
            const rs = page.locator('.controle input[type=range]');
            for (let j = 0; j < await rs.count(); j++) {
              for (const v of ['900', '3']) { await rs.nth(j).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, v); await esperar(900); }
              await print(nome + '-mexeu' + j);
            }
            await esperar(1200);
            await certo(10000); await print(nome + '-ok'); await principal();
          } else { await print(nome); await principal(); }
        }
        await page.waitForSelector('.tela-fim', { timeout: 8000 }); await principal();
      }
    } catch (e) {
      falhas.push(`${onde}: ${String(e.message).split('\n')[0]}`);
      await page.screenshot({ path: `${dir}/FALHA.png` }).catch(() => {});
    }
  }
  await browser.close();
  return { erros, falhas, prints: n };
}

const res = [];
if (disp !== 'celular') res.push(['PC', await jogar('pc', { width: 1920, height: 1080 }, false)]);
if (disp !== 'pc') res.push(['Celular', await jogar('celular', { width: 390, height: 844 }, true)]);
let ruim = 0;
for (const [d, r] of res) {
  console.log(`${d}: ${r.prints} prints, ${r.erros.length} erros de console, ${r.falhas.length} falhas`);
  for (const e of r.erros.slice(0, 15)) console.log('  ERRO:', e);
  for (const f of r.falhas) console.log('  FALHA:', f);
  ruim += r.erros.length + r.falhas.length;
}
if (ruim) process.exit(1);
