const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'cards.html'), 'utf8').replace('HELIOSB64', fs.readFileSync(path.join(__dirname, 'helios.b64'), 'utf8').trim());
fs.writeFileSync(path.join(__dirname, 'cards_page.html'), html);
const C = [['need a website?', 0], ['clean.', 1], ['modern.', 0], ['advanced.', 1], ['DM us to start.', 0, 1]];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, 'cards_page.html')); await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.join(__dirname, 'build'), { recursive: true });
  for (let i = 0; i < C.length; i++) { await p.evaluate(a => card(...a), C[i]); await p.waitForTimeout(150); await p.screenshot({ path: path.join(__dirname, 'build', `card${i}.png`) }); }
  await b.close(); })();
