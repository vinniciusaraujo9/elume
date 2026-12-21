// Testes da app no browser. Precisa de Playwright: node testes/app.cjs
const { chromium } = require('playwright');
const { createServer } = require('node:http');
const { readFileSync } = require('node:fs');
const { join, extname } = require('node:path');
const RAIZ = join(__dirname, '..');
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };
let falhas = 0;
const ver = (nome, ok, extra = '') => { console.log(ok ? 'ok  ' : 'FALHA', nome, extra); if (!ok) falhas++; };

(async () => {
  const srv = createServer((q, r) => {
    const f = q.url === '/' ? '/index.html' : q.url.split('?')[0];
    try { r.setHeader('content-type', TIPOS[extname(f)] || 'text/plain'); r.end(readFileSync(join(RAIZ, f))); } catch { r.statusCode = 404; r.end(); }
  }).listen(0, '127.0.0.1');
  await new Promise(r => srv.once('listening', r));
  const url = `http://127.0.0.1:${srv.address().port}/`, b = await chromium.launch();
  const abrir = async (o = {}, antes) => {
    const c = await b.newContext({ viewport: { width: o.w || 390, height: 844 }, locale: o.lingua || 'pt-PT', colorScheme: o.cor || 'light' });
    const p = await c.newPage(); p.on('pageerror', e => ver('sem erros de JavaScript', false, e.message));
    if (antes) await antes(p);
    await p.goto(url); return p;
  };
  const preencher = async p => { await p.fill('#lKwh', '250'); await p.fill('#lTv', '0,1650'); await p.fill('#lTf', '0,3650'); await p.waitForSelector('#rank .rw'); };
  const selo = p => p.innerText('#fresh');
  const casos = [];

  for (const w of [320, 390, 1440]) { casos.push(async () => {
    let solta; const espera = new Promise(r => solta = r);
    const p = await abrir({ w }, p => p.route('**/ofertas.json', async r => { await espera; r.continue(); }));
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    const y = () => p.evaluate(() => document.querySelector('#upBtn').getBoundingClientRect().y), a = await y();
    solta(); await p.waitForFunction(() => /2026|20\d\d/.test(document.querySelector('#fresh').innerText)); await p.waitForTimeout(300);
    const d = await y() - a; ver(`o botão da fatura não salta quando a lista chega (${w}px)`, Math.abs(d) < 1, `${d}px`);
  }); }
  casos.push(async () => {
    const p = await abrir({}, p => p.route('**/ofertas.json', r => r.abort())); await p.waitForTimeout(500);
    ver('lista em falha: aviso visível de que as ofertas não são reais', await p.isVisible('#fresh') && /não são reais/.test(await selo(p)));
  });
  for (const [dias, velha] of [[3, false], [30, true]]) { casos.push(async () => {
    const p = await abrir({}, p => p.route('**/ofertas.json', async r => {
      const x = JSON.parse(readFileSync(join(RAIZ, 'ofertas.json'))), t = new Date(Date.now() - dias * 864e5), z = n => String(n).padStart(2, '0');
      x.fonte.ele = x.fonte.gas = `${z(t.getDate())}/${z(t.getMonth() + 1)}/${t.getFullYear()}`; r.fulfill({ json: x });
    })); await p.waitForTimeout(700);
    const t = await selo(p); ver(`lista com ${dias} dias: ${velha ? 'avisa que pode haver outra' : 'diz que é a mais recente'}`, velha ? /pode já haver/.test(t) : /a lista mais recente/.test(t), JSON.stringify(t));
  }); }
  casos.push(async () => {
    const p = await abrir({ lingua: 'en-GB' }, p => p.route('**/ofertas.json', r => r.abort())); await p.waitForTimeout(700);
    ver('o aviso é traduzido', /are not real/.test(await selo(p)), JSON.stringify(await selo(p)));
  });
  casos.push(async () => {
    const p = await abrir({ w: 1440 }); await p.waitForTimeout(700); await preencher(p);
    const h = await p.evaluate(() => Math.max(...[...document.querySelectorAll('#rank .rw')].map(e => e.offsetHeight)));
    ver('no computador, nome e preço ficam na mesma linha', h <= 100, `${h}px`);
    const dy = await p.evaluate(() => { const m = e => { const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(); return q.y + q.height / 2; }; const s = document.querySelector('.selb'), i = s.getBoundingClientRect(); return Math.abs(m(s.firstChild) - (i.y + i.height / 2)); });
    ver('texto dos seletores centrado', dy < 1.5, `${dy.toFixed(1)}px`);
  });
  casos.push(async () => {
    const p = await abrir({ cor: 'dark' }); await p.waitForTimeout(700); await preencher(p);
    const lum = await p.evaluate(() => { const m = getComputedStyle(document.querySelector('.sbar .me')).backgroundColor.match(/[\d.]+/g).map(Number); return m[0] + m[1] + m[2]; });
    ver('no tema escuro vê-se a barra da tarifa atual', lum > 450, `rgb soma ${lum}`);
    ver('botão do idioma com 44px', (await p.locator('#langB').boundingBox()).height >= 44);
    ver('sem scroll horizontal', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  });
  for (const [lTv, onde] of [['0,1650', 'no meio'], ['0,0100', 'à frente'], ['0,4000', 'no fim']]) casos.push(async () => {
    const p = await abrir(); await p.waitForTimeout(700); await preencher(p); await p.fill('#lTv', lTv); await p.waitForTimeout(600);
    const pos = await p.locator('#rank li:not(.me) .pos').allInnerTexts(), eu = await p.locator('#rank li.me .pos').count(), seg = await p.locator('#rank2 .pos').allInnerTexts();
    ver(`Top 3 numera só as ofertas (a sua tarifa ${onde})`, pos.join() === '1.º,2.º,3.º' && !eu && seg[0] === '4.º' && seg.at(-1) === '10.º', JSON.stringify([pos, eu, seg]));
  });
  for (const w of [320, 390]) casos.push(async () => {
    const p = await abrir({ w }); await p.waitForTimeout(600);
    const x = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), l = r('.brand svg'), n = r('.brand > :last-child'), i = r('#langB'); return { logo: l.x, titulo: r('h1').x, choca: n.right > i.left && l.top < i.bottom && l.bottom > i.top }; });
    ver(`telemóvel: logótipo alinhado com o título (${w}px)`, Math.abs(x.logo - x.titulo) < 1 && !x.choca, JSON.stringify(x));
    ver(`um só botão para carregar a fatura antes do resultado (${w}px)`, await p.locator('.upb, .upl').count() === 1);
  });
  // cada caso tem o seu próprio contexto de browser, por isso correm ao mesmo tempo
  await Promise.all(casos.map(f => f()));
  await b.close(); srv.close(); console.log(falhas ? `${falhas} falha(s)` : 'Tudo certo'); process.exit(falhas ? 1 : 0);
})();
