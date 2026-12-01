const { chromium } = require('playwright');
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
(async () => { const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 402, height: 732 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA });
  const m = await ctx.newPage();
  const shot = n => m.screenshot({ path: `shots/i_${n}.png` });
  const load = async u => { await m.goto(u, { waitUntil: 'networkidle', timeout: 90000 }); await m.waitForTimeout(1500); const H = await m.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 500) { await m.evaluate(y => scrollTo(0, y), y); await m.waitForTimeout(150); } await m.evaluate(() => scrollTo(0, 0)); await m.waitForTimeout(1200); return H; };
  const go = async y => { await m.evaluate(y => scrollTo(0, y), y); await m.waitForTimeout(1000); };
  const toText = async (t, off) => { const ok = await m.evaluate(([t, o]) => { const e = [...document.querySelectorAll('h1,h2,h3,h4,p,span,div,a')].find(x => x.children.length < 3 && x.textContent.trim() === t); if (!e) return false; scrollTo(0, e.getBoundingClientRect().top + scrollY - o); return true; }, [t, off]); await m.waitForTimeout(1000); if (!ok) console.log('not found:', t); };
  // home
  await load('https://shebakes.in/'); await shot('home');
  await toText('Classic Choco Chunk', 300); await shot('list');
  for (const [n, t, o] of [['promise', 'Premium Ingredients', 560], ['reviews', 'What Our Customers Say', 140], ['insta', 'Follow us on Instagram', 150]]) { await toText(t, o); await shot(n); }
  // menu, locations, about
  await load('https://shebakes.in/menu'); await shot('menu');
  await load('https://shebakes.in/locations'); await shot('locations');
  await load('https://shebakes.in/about'); await shot('about');
  // add to bag flow on home
  await load('https://shebakes.in/');
  await toText('Handcrafted with love', 70);
  const adds = m.getByText('ADD', { exact: true });
  try { await adds.first().click(); await m.waitForTimeout(900); await toText('Handcrafted with love', 70); await m.waitForTimeout(300); await shot('after_add'); } catch (e) { console.log('add1', e.message); }
  try { await m.waitForTimeout(3500); await adds.first().click(); await m.waitForTimeout(1500); } catch (e) { console.log('add2', e.message); }
  // quick view: click first product title
  try { await toText('Handcrafted with love', 70); await m.getByText('Classic Choco Chunk', { exact: true }).first().click(); await m.waitForTimeout(1500); await shot('product'); await m.keyboard.press('Escape'); await m.waitForTimeout(800); } catch (e) { console.log('qv', e.message); }
  // cart
  try { await m.evaluate(() => scrollTo(0, 0)); await m.waitForTimeout(600); await m.click('button[aria-label="Open shopping bag"]', { force: true }); await m.waitForTimeout(1500); await shot('cart'); } catch (e) { console.log('cart', e.message); }
  await b.close(); })();
