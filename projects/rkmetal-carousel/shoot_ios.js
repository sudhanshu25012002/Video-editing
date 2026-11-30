const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
  const m = await b.newPage({ viewport: { width: 402, height: 732 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1' });
  await m.goto('https://rkmetal.in/', { waitUntil: 'networkidle', timeout: 90000 }); await m.waitForTimeout(2500);
  const H = await m.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 600) { await m.evaluate(y => scrollTo(0, y), y); await m.waitForTimeout(150); }
  await m.evaluate(() => scrollTo(0, 0)); await m.waitForTimeout(1500); await m.screenshot({ path: 'shots/rk_i_home.png' });
  const to = async (txt, off, name) => { await m.evaluate(([s, o]) => { const e = [...document.querySelectorAll('h1,h2,h3,h4,p,span,div')].find(x => x.children.length < 3 && x.textContent.trim() === s); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - o); else console.log('nf', s); }, [txt, off]); await m.waitForTimeout(1300); await m.screenshot({ path: 'shots/' + name + '.png' }); };
  await to('Manufacturing & Trading Portfolio', 430, 'rk_i_range');
  await to('Copper Wire', 470, 'rk_i_card');
  console.log('H', H);
  await b.close(); })();
