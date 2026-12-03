// usage: node render.js beats|full [workers]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const mode = process.argv[2] || 'beats', N = +(process.argv[3] || 4), VERT = process.argv[4] === 'v', SUFFIX = process.argv[5] || '';
const VW = VERT ? 1080 : 1920, VH = VERT ? 1920 : 1080, HASH = (VERT ? '#v' : '#') + (SUFFIX ? '-' + SUFFIX : '');
const html = fs.readFileSync(path.join(__dirname, 'reel.html'), 'utf8').replace('LOGO_B64', fs.readFileSync(path.join(__dirname, 'logo.b64'), 'utf8').trim()).replace(/LOGO_BIG/g, fs.existsSync(path.join(__dirname, 'logo_big.b64')) ? fs.readFileSync(path.join(__dirname, 'logo_big.b64'), 'utf8').trim() : '').replace(/LOGO_BIG/g, fs.readFileSync(path.join(__dirname, 'logo_big.b64'), 'utf8').trim()).replace('STORE_SVG', fs.existsSync(path.join(__dirname, 'storefront-logo.svg')) ? fs.readFileSync(path.join(__dirname, 'storefront-logo.svg'), 'utf8') : '');
const tmp = path.join(__dirname, (VERT ? 'build-v' : 'build') + (SUFFIX ? '-' + SUFFIX : '')); fs.mkdirSync(tmp, { recursive: true });
fs.writeFileSync(path.join(tmp, 'page.html'), html);
(async () => {
  const browser = await chromium.launch();
  const page0 = await browser.newPage({ viewport: { width: VW, height: VH } });
  await page0.goto('file://' + path.join(tmp, 'page.html') + HASH);
  const D = await page0.evaluate(() => window.DURATION);
  let times;
  const outDir = path.join(tmp, mode === 'beats' ? 'beats' : 'frames'); fs.mkdirSync(outDir, { recursive: true });
  if (mode === 'beats') times = Array.from({ length: D * 2 }, (_, i) => i * 0.5 + 0.4); // just after each beat
  else { const SUB = +(process.env.SUB || 3); times = Array.from({ length: Math.round(D * 60 * SUB) }, (_, i) => i / (60 * SUB)); } // 60fps x 3 subframes
  const FROM = +(process.env.FROM || 0);
  const pages = [page0];
  for (let i = 1; i < N; i++) { const p = await browser.newPage({ viewport: { width: VW, height: VH } }); await p.goto('file://' + path.join(tmp, 'page.html') + HASH); pages.push(p); }
  let next = 0, done = 0;
  await Promise.all(pages.map(async p => {
    while (next < times.length) {
      const i = next++;
      if (mode === 'full' && (times[i] < FROM || times[i] > +(process.env.TO || 1e9))) continue;
      for (let tries = 0; ; tries++) { try { await p.evaluate(t => window.seek(t), times[i]);
        await p.screenshot({ path: path.join(outDir, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 }); break; } catch (e) { if (tries > 4) throw e; await new Promise(r => setTimeout(r, 1500)); } }
      if (++done % 500 === 0) console.log(done, '/', times.length);
    }
  }));
  await browser.close();
  console.log('done', times.length);
})();
