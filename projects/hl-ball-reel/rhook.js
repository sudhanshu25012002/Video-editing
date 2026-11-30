const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'hook.html'), 'utf8').replace('HELIOSB64', fs.readFileSync(path.join(__dirname, 'helios.b64'), 'utf8').trim());
fs.writeFileSync(path.join(__dirname, 'hook_page.html'), html);
const FPS = +(process.env.FPS || 180), T = 2.1, OUT = process.env.OUT || 'build/hook';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto('file://' + path.join(__dirname, 'hook_page.html')); await p.waitForFunction(() => window.isReady && window.isReady(), null, { timeout: 120000 });
  fs.mkdirSync(path.join(__dirname, OUT), { recursive: true });
  const times = process.env.TIMES ? process.env.TIMES.split(',').map(Number) : Array.from({ length: Math.round(T * FPS) }, (_, i) => i / FPS);
  let i = 0; const t0 = Date.now();
  for (const t of times) {
    const d = await p.evaluate(t => { render(t); return document.querySelector('canvas').toDataURL('image/jpeg', 0.94); }, t);
    fs.writeFileSync(path.join(__dirname, OUT, `f${String(i++).padStart(4, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
    if (i % 60 == 0) console.log(i, ((Date.now() - t0) / i).toFixed(0) + 'ms/frame');
  }
  await b.close();
})();
