// =====================================================================================
// SF11 · "Build a place where people can shop" — iris reveal transitions + marker-sweep headlines
// =====================================================================================
const AMB = '#E8A33D', WHT = '#FFFDF8', LIN = '#E2D8C6', YEL = 'rgba(255,214,102,0.75)';
// ---------- marker-sweep headline: words rise in, then a highlighter sweeps behind <mark> parts ----------
function MK(p, y, size, html, color = INK) { const e = E(p, { top: y + 'px', fontSize: size + 'px', color }, html.replace(/<m>(.*?)<\/m>/g, `<span class="mk" style="position:relative;display:inline-block;z-index:1"><i style="position:absolute;left:-0.12em;right:-0.12em;top:0.18em;bottom:0.02em;background:${YEL};border-radius:0.18em;z-index:-1;transform-origin:0 50%;display:block;transform:scaleX(0) skewX(-8deg)"></i>$1</span>`), 'hd');
  words(e); e.mk = [...e.querySelectorAll('.mk > i')]; return e; }
function marker(e, t, a, b = 1e9, st = 0.06) { const q = clamp((t - b) / 0.25); e.style.visibility = t < a || q >= 1 ? 'hidden' : 'visible'; e.style.opacity = 1 - q;
  e.ws.forEach((w, i) => { const s = a + i * st, p = expo(t, s, 0.45); w.style.transform = `translateY(${(1 - p) * 50}px)`; w.style.opacity = clamp((t - s) / 0.15); });
  const m0 = a + e.ws.length * st + 0.1; e.mk.forEach((m, k) => { m.style.transform = `scaleX(${ramp(t, m0 + k * 0.2, 0.35)}) skewX(-8deg)`; }); }
// ---------- iPhone screen (UI only) ----------
const sicons = (c = INK) => `<svg width="80" height="22" viewBox="0 0 96 26"><rect x="0" y="16" width="6" height="8" rx="2" fill="${c}"/><rect x="9" y="11" width="6" height="13" rx="2" fill="${c}"/><rect x="18" y="6" width="6" height="18" rx="2" fill="${c}"/><rect x="27" y="1" width="6" height="23" rx="2" fill="${c}"/><path d="M50 6c4.6 0 8.6 1.8 11.6 4.6l2.1-2.1C60 4.9 55.3 3 50 3s-10 1.9-13.7 5.5l2.1 2.1C41.4 7.8 45.4 6 50 6z" fill="${c}"/><path d="M50 12.3c2.8 0 5.4 1.1 7.3 2.9l2.1-2.1C56.9 10.7 53.6 9.3 50 9.3s-6.9 1.4-9.4 3.8l2.1 2.1c1.9-1.8 4.5-2.9 7.3-2.9z" fill="${c}"/><rect x="68.5" y="5.5" width="23" height="14" rx="4" fill="none" stroke="${c}" stroke-opacity=".4"/><rect x="70.5" y="7.5" width="19" height="10" rx="2.5" fill="${c}"/></svg>`;
function iphone(p, x, y, w, h, url) { const e = E(p, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: (w * 0.15) + 'px', background: '#fff', overflow: 'hidden', boxShadow: '0 50px 90px -30px rgba(28,23,38,0.45), 0 0 0 2px #E2D8C6' }, `
  <div class="scr" style="position:absolute;left:0;top:${w * 0.13}px;width:${w}px;height:${h - w * 0.13}px;overflow:hidden"></div>
  <div style="position:absolute;left:0;top:0;width:${w}px;height:${w * 0.13}px;background:#fff"></div>
  <div style="position:absolute;left:${w * 0.13}px;top:${w * 0.045}px;font-size:${w * 0.045}px;font-weight:700">9:41</div>
  <div style="position:absolute;left:${w * 0.345}px;top:${w * 0.025}px;width:${w * 0.31}px;height:${w * 0.09}px;border-radius:${w * 0.05}px;background:#000"></div>
  <div style="position:absolute;right:${w * 0.07}px;top:${w * 0.05}px">${sicons()}</div>
  ${url ? `<div style="position:absolute;left:${w * 0.035}px;right:${w * 0.035}px;bottom:${w * 0.07}px;height:${w * 0.12}px;display:flex;gap:${w * 0.02}px;align-items:center;z-index:5">
    <div style="width:${w * 0.12}px;height:${w * 0.12}px;border-radius:50%;background:rgba(250,250,252,.9);box-shadow:0 4px 14px rgba(0,0,0,.18);display:grid;place-items:center;font-size:${w * 0.06}px">‹</div>
    <div class="url" style="flex:1;height:${w * 0.12}px;border-radius:${w * 0.06}px;background:rgba(250,250,252,.92);box-shadow:0 4px 14px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;font-size:${w * 0.036}px;font-weight:600">🔒 ${url}</div>
    <div style="width:${w * 0.12}px;height:${w * 0.12}px;border-radius:50%;background:rgba(250,250,252,.9);box-shadow:0 4px 14px rgba(0,0,0,.18);display:grid;place-items:center;font-size:${w * 0.045}px;font-weight:800">···</div></div>` : ''}
  <div style="position:absolute;left:${w * 0.33}px;bottom:${w * 0.02}px;width:${w * 0.34}px;height:${w * 0.012}px;border-radius:4px;background:#000;z-index:6"></div>`); e.scr = e.querySelector('.scr'); e.url = e.querySelector('.url'); return e; }
const heartSVG = (s, c = RED) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="${c}"/></svg>`;
const PRICES = ['₹1,899', '₹2,499', '₹1,299', '₹1,699', '₹2,999', '₹1,499'];
const NAMES = ['Mustard Block Kurti', 'Indigo Dot Kurti', 'Rose Chikan Kurti', 'Sage Stripe Kurti', 'Maroon Festive Kurti', 'Ivory Chikan Kurti'];

// ---------- iris transitions: next scene opens as a growing circle from a focal point ----------
const CUTS = [[5.9, 540, 1000], [10.8, 760, 1180], [19.2, 540, 900], [22.0, 540, 1000], [25.4, 540, 900], [33.8, 540, 1000], [40.3, 540, 960], [45.2, 540, 1000]];
const scenes = [];
function S(a, b) { const e = E(stage, {}, '', 'scene'); scenes.push(e); return e; }
const ring = E(document.body, { borderRadius: '50%', border: `14px solid ${PUR}`, zIndex: 590, pointerEvents: 'none', boxSizing: 'border-box' });
const TAPS = [[8.6, 540, 900], [29.1, 395, 1060], [31.28, 540, 1300], [45.95, 900, 1290]];
const touch = E(document.body, { width: '70px', height: '70px', margin: '-35px 0 0 -35px', borderRadius: '35px', background: 'rgba(28,23,38,0.30)', boxShadow: '0 0 0 5px rgba(255,253,248,0.95), 0 8px 20px rgba(28,23,38,0.25)', zIndex: 650 });
const ripple = E(document.body, { width: '70px', height: '70px', margin: '-35px 0 0 -35px', borderRadius: '50%', border: '5px solid #5A17E6', zIndex: 649 });

// ===== S0 losing a customer =====
const S0 = S();
const s0a = MK(S0, 200, 66, 'Imagine <m>losing a customer</m>…');
const s0b = MK(S0, 290, 50, 'just because they couldn’t <m>find the price</m> 🤷‍♀️');
const ph0 = iphone(S0, 270, 430, 540, 1040, 'vastra-shop.insta');
ph0.scr.innerHTML = `<div style="height:84px;display:flex;align-items:center;gap:14px;padding:0 24px;border-bottom:2px solid ${LIN}"><div style="width:52px;height:52px;border-radius:26px;background:${PUR};color:#fff;font-weight:900;display:grid;place-items:center;font-size:26px">V</div><b style="font-size:26px">vastra.label</b></div>
  <div style="margin:0;height:500px;background:${BGS[0]};display:flex;align-items:center;justify-content:center">${thumb(0, 420)}</div>
  <div style="padding:20px 24px;font-size:30px;font-weight:900">Mustard Block Kurti</div>
  <div class="pr" style="margin:0 24px;height:64px;width:250px;border-radius:16px;background:#EFE9DE;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#B5AEA3">₹ ???</div>
  <div class="ob" style="margin:26px 24px;height:84px;border-radius:24px;background:#E6E0D6;color:#A39C90;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center">Order — not available</div>`;
const ph0Pr = ph0.scr.querySelector('.pr'), ph0Ob = ph0.scr.querySelector('.ob');
const cust0 = E(S0, { left: '760px', top: '560px', padding: '16px 24px 16px 16px', borderRadius: '40px', background: WHT, boxShadow: '0 16px 40px rgba(28,23,38,0.18)', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '28px', fontWeight: 800, zIndex: 5, whiteSpace: 'nowrap' }, `<span style="width:64px;height:64px;border-radius:32px;background:#F1D9C7;display:grid;place-items:center;font-size:36px">🙋‍♀️</span>Customer`);
const x0 = [E(S0, { left: '700px', top: '1060px', width: '84px', height: '84px', borderRadius: '42px', background: RED, color: '#fff', fontSize: '50px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 6 }, '?'), E(S0, { left: '760px', top: '1280px', width: '84px', height: '84px', borderRadius: '42px', background: RED, color: '#fff', fontSize: '46px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 6 }, '✕')];

// ===== S1 discovers on Instagram =====
const S1 = S();
const s1a = MK(S1, 200, 62, 'Someone finds you on <m>Instagram</m>');
const s1b = MK(S1, 290, 56, 'likes it… and <m>wants to buy</m> 🛒');
const post1 = E(S1, { left: '170px', top: '420px', width: '740px', height: '1040px', overflow: 'hidden' }, `
  <div style="height:100px;display:flex;align-items:center;gap:16px;padding:0 28px"><div style="width:64px;height:64px;border-radius:32px;background:conic-gradient(#F58529,#DD2A7B,#8134AF,#F58529);padding:4px;box-sizing:border-box"><div style="width:100%;height:100%;border-radius:50%;background:${PUR};border:3px solid #fff;box-sizing:border-box;color:#fff;font-weight:900;display:grid;place-items:center;font-size:24px">V</div></div><b style="font-size:30px">vastra.label</b><span style="margin-left:auto;font-size:30px">···</span></div>
  <div class="im" style="position:relative;height:740px;background:${BGS[2]};display:flex;align-items:center;justify-content:center">${thumb(2, 600)}<div class="bh" style="position:absolute;left:250px;top:250px">${heartSVG(240, '#fff')}</div></div>
  <div style="height:90px;display:flex;align-items:center;gap:26px;padding:0 28px"><span class="lh">${heartSVG(48, '#fff')}</span><span style="font-size:42px">💬</span><span style="font-size:42px">✈️</span></div>
  <div class="lk" style="padding:0 28px;font-size:26px;font-weight:800"></div>`, 'card');
const p1Bh = post1.querySelector('.bh'), p1Lh = post1.querySelector('.lh'), p1Lk = post1.querySelector('.lk');
const want1 = E(S1, { left: '560px', top: '1180px', padding: '22px 30px', borderRadius: '34px 34px 8px 34px', background: PUR, color: '#fff', fontSize: '36px', fontWeight: 800, zIndex: 5, whiteSpace: 'nowrap', boxShadow: '0 20px 40px rgba(90,23,230,0.35)' }, 'I want this! 🛒');

// ===== S2 the manual process =====
const S2 = S();
const s2a = MK(S2, 200, 62, 'But now they have to…');
const s2b = MK(S2, 290, 56, 'do everything <m>manually</m> 😩');
const STEPS = [[12.0, '💬', 'DM you'], [12.92, '⏳', 'Wait for a reply'], [14.28, '💰', 'Ask for prices'], [15.68, '📦', 'Check availability'], [17.08, '✍️', 'Confirm the order manually']];
const steps2 = STEPS.map(([ts, e, n], k) => E(S2, { left: '120px', top: (430 + k * 190) + 'px', width: '840px', height: '160px' }, `<div style="position:absolute;left:28px;top:28px;width:104px;height:104px;border-radius:28px;background:#F3ECDF;font-size:58px;display:grid;place-items:center">${e}</div><div style="position:absolute;left:160px;top:52px;font-size:40px;font-weight:900">${n}</div><div class="dn" style="position:absolute;right:30px;top:46px;width:68px;height:68px;border-radius:34px;background:${AMB};color:#fff;font-size:36px;font-weight:900;display:grid;place-items:center">…</div>`, 'card'));
const clock2 = E(S2, { left: '650px', top: '1390px', padding: '18px 30px', borderRadius: '34px', background: INK, color: '#fff', fontSize: '32px', fontWeight: 800, zIndex: 5, whiteSpace: 'nowrap' }, '');

// ===== S3 they move on =====
const S3 = S();
const s3a = MK(S3, 200, 66, 'And sometimes…');
const s3b = MK(S3, 300, 70, 'they simply <m>move on.</m> 👋');
const cust3 = E(S3, { left: '240px', top: '620px', width: '600px', height: '420px' }, `<div style="position:absolute;left:220px;top:40px;width:160px;height:160px;border-radius:80px;background:#F1D9C7;font-size:96px;display:grid;place-items:center">🙋‍♀️</div><div style="position:absolute;left:0;width:600px;top:226px;text-align:center;font-size:40px;font-weight:900">Priya</div><div style="position:absolute;left:0;width:600px;top:284px;text-align:center;font-size:28px;color:${MUT};font-weight:700">🛒 1 item · ₹1,299</div><div class="lv" style="position:absolute;left:160px;top:340px;width:280px;height:60px;border-radius:30px;background:#FDE8E8;color:${RED};font-size:26px;font-weight:900;display:grid;place-items:center">Left the chat</div>`, 'card');
const minus3 = E(S3, { left: '330px', top: '1150px', width: '420px', height: '130px', borderRadius: '65px', background: RED, color: '#fff', fontSize: '50px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 4 }, '−1 customer');

// ===== S4 everything in one place =====
const S4 = S();
const s4a = MK(S4, 200, 58, 'What if your <m>entire collection</m>');
const s4b = MK(S4, 290, 62, 'was in <m>one place?</m> ✨');
const box4 = E(S4, { left: '140px', top: '470px', width: '800px', height: '900px', borderRadius: '40px', border: `5px dashed ${PUR}`, boxSizing: 'border-box' });
const cards4 = Array.from({ length: 6 }, (_, k) => E(S4, { width: '230px', height: '300px', zIndex: 3 }, `<div style="position:absolute;left:10px;top:10px;width:210px;height:200px;border-radius:18px;background:${BGS[k]};display:flex;align-items:center;justify-content:center">${thumb(k, 180)}</div><div style="position:absolute;left:16px;top:220px;font-size:22px;font-weight:800">${NAMES[k].split(' ').slice(0, 2).join(' ')}</div><div style="position:absolute;left:16px;top:254px;font-size:24px;font-weight:900;color:${PUR}">${PRICES[k]}</div>`, 'card'));
const one4 = E(S4, { left: '360px', top: '1410px', width: '360px', height: '90px', borderRadius: '45px', background: PUR, color: '#fff', fontSize: '34px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 5 }, '📍 One place');

// ===== S5 Storefront: browse · details · order =====
const S5 = S();
const lg5 = E(S5, { left: '90px', top: '190px', width: '150px', height: '150px', zIndex: 3 }, LG(150));
const s5a = MK(S5, 190, 58, '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;HeliosLabs <m>Storefront</m>');
const s5b = MK(S5, 280, 44, '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;your own online store ✓');
const ph5 = iphone(S5, 270, 420, 540, 1060, 'vastra.in');
ph5.scr.innerHTML = `<div class="home" style="position:absolute;left:0;top:0;width:540px"><div style="height:86px;background:${INK};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:32px;font-weight:900;letter-spacing:.14em">VASTRA<span style="margin-left:auto;font-size:28px;letter-spacing:0">🛍️</span></div>
    <div style="padding:22px 22px 6px;font-size:30px;font-weight:900">Shop all <span style="color:${MUT};font-size:22px;font-weight:600">· 36 products</span></div>
    <div style="margin:10px 22px;display:grid;grid-template-columns:1fr 1fr;gap:14px">${Array.from({ length: 6 }, (_, i) => `<div class="pt" style="height:330px;border-radius:20px;background:#fff;box-shadow:0 0 0 2px ${LIN};overflow:hidden"><div style="height:220px;background:${BGS[i]};display:flex;align-items:center;justify-content:center">${thumb(i, 190)}</div><div style="padding:12px 14px;font-size:20px;font-weight:700">${NAMES[i]}</div><div style="padding:0 14px;font-size:22px;font-weight:900;color:${PUR}">${PRICES[i]}</div></div>`).join('')}</div></div>
  <div class="pdp" style="position:absolute;left:0;top:0;width:540px;height:980px;background:#fff"><div style="height:86px;background:${INK};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:28px;font-weight:800">‹ &nbsp;Rose Chikan Kurti</div>
    <div style="margin:20px;height:380px;border-radius:24px;background:${BGS[2]};display:flex;align-items:center;justify-content:center">${thumb(2, 340)}</div>
    <div style="padding:0 24px;font-size:32px;font-weight:900">Rose Chikan Kurti</div><div style="padding:6px 24px;font-size:32px;font-weight:900;color:${PUR}">₹1,299 <span style="font-size:20px;color:${GRN};font-weight:800">· In stock ✓</span></div>
    <div style="padding:8px 24px;display:flex;gap:12px">${['S', 'M', 'L', 'XL'].map((s, i) => `<div style="width:72px;height:60px;border-radius:16px;box-shadow:0 0 0 2px ${i === 1 ? PUR : LIN};background:${i === 1 ? PUR : '#fff'};color:${i === 1 ? '#fff' : INK};display:grid;place-items:center;font-size:24px;font-weight:800">${s}</div>`).join('')}</div>
    <div class="ob" style="margin:22px 24px;height:84px;border-radius:24px;background:${PUR};color:#fff;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center">Place order →</div></div>
  <div class="toast" style="position:absolute;left:30px;right:30px;top:340px;height:240px;border-radius:30px;background:${WHT};box-shadow:0 30px 60px rgba(28,23,38,0.3);text-align:center;z-index:4"><div style="margin:30px auto 0;width:90px;height:90px;border-radius:45px;background:${GRN};color:#fff;font-size:54px;font-weight:900;display:grid;place-items:center">✓</div><div style="margin-top:16px;font-size:34px;font-weight:900">Order placed!</div><div style="font-size:22px;color:${MUT};font-weight:600">#VS2031 · ₹1,299</div></div>`;
const p5Pdp = ph5.scr.querySelector('.pdp'), p5Toast = ph5.scr.querySelector('.toast'), p5Ob = ph5.scr.querySelector('.ob'), p5Pt = [...ph5.scr.querySelectorAll('.pt')];
const CH5 = [[29.04, '🔎 Browse products', 40, 640], [30.08, '📋 Check details', 720, 820], [31.28, '🛒 Place orders', 720, 1230]];
const ch5 = CH5.map(([ts, s, x, y]) => E(S5, { left: x + 'px', top: y + 'px', zIndex: 8, fontSize: '30px', padding: '16px 24px' }, s, 'chip'));

// ===== S6 pricing — domain separate =====
const S6 = S();
const s6a = MK(S6, 200, 62, 'Plans start at');
const price6 = E(S6, { left: '140px', top: '330px', width: '800px', height: '380px', borderRadius: '50px', background: 'linear-gradient(150deg,#6A22FF,#4A0FCC)', color: '#fff', boxShadow: '0 40px 80px -30px rgba(90,23,230,0.7)' }, `<div class="pv" style="position:absolute;left:0;width:800px;top:70px;text-align:center;font-size:190px;font-weight:900;letter-spacing:-0.05em;line-height:1"></div><div style="position:absolute;left:0;width:800px;top:270px;text-align:center;font-size:42px;font-weight:700;opacity:.9">per month</div>`);
const pv6 = price6.querySelector('.pv');
const inc6 = [['☁️', 'Hosting included', 37.64, 780], ['🛠️', 'Maintenance included', 38.32, 900]].map(([e, n, ts, y]) => E(S6, { left: '200px', top: y + 'px', width: '680px', fontSize: '38px', padding: '22px 30px' }, `<span class="ck" style="background:${GRN};width:54px;height:54px;border-radius:27px;font-size:30px">✓</span>${e} ${n}`, 'chip'));
const dom6 = E(S6, { left: '200px', top: '1060px', width: '680px', padding: '22px 30px', borderRadius: '24px', border: `3px dashed ${MUT}`, boxSizing: 'border-box', fontSize: '34px', fontWeight: 800, color: '#6a6270', display: 'flex', alignItems: 'center', gap: '16px', whiteSpace: 'nowrap' }, `🌐 Domain <span style="margin-left:auto;padding:8px 18px;border-radius:18px;background:#EFE9DE;font-size:26px">bought separately</span>`);

// ===== S7 following vs place to shop =====
const S7 = S();
const s7a = MK(S7, 200, 54, 'Don’t just build an <m>Instagram following</m>.');
const s7b = MK(S7, 285, 60, 'Build a <m>place where people shop</m>.');
const fol7 = E(S7, { left: '90px', top: '480px', width: '420px', height: '560px' }, `<div style="position:absolute;left:110px;top:50px;width:200px;height:200px;border-radius:50px;background:radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)"><svg style="position:absolute;left:40px;top:40px" width="120" height="120" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff"/></svg></div>
  <div class="fn" style="position:absolute;left:0;width:420px;top:290px;text-align:center;font-size:72px;font-weight:900"></div><div style="position:absolute;left:0;width:420px;top:380px;text-align:center;font-size:30px;font-weight:800;color:${MUT}">followers</div>
  <div style="position:absolute;left:0;width:420px;top:450px;text-align:center;font-size:26px;font-weight:700;color:${MUT}">❤️ likes · 💬 DMs</div>`, 'card');
const shop7 = E(S7, { left: '570px', top: '480px', width: '420px', height: '560px', overflow: 'hidden' }, `<div style="height:96px;background:repeating-linear-gradient(90deg,${PUR} 0 46px,#8B5CF6 46px 92px);border-radius:0 0 34px 34px"></div><div style="position:absolute;left:0;width:420px;top:120px;text-align:center;font-size:32px;font-weight:900;letter-spacing:.12em">VASTRA</div><div style="position:absolute;left:0;width:420px;top:166px;text-align:center;font-size:22px;color:${MUT};font-weight:700">vastra.in</div>
  <div class="on" style="position:absolute;left:0;width:420px;top:240px;text-align:center;font-size:72px;font-weight:900;color:${PUR}"></div><div style="position:absolute;left:0;width:420px;top:330px;text-align:center;font-size:30px;font-weight:800;color:${MUT}">orders this week</div>
  <div style="position:absolute;left:0;width:420px;top:400px;text-align:center;font-size:26px;font-weight:700;color:${GRN}">🛒 browse · buy · pay</div>`, 'card');
const fn7 = fol7.querySelector('.fn'), on7 = shop7.querySelector('.on');
const vs7 = E(S7, { left: '490px', top: '720px', width: '100px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '34px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 4 }, '→');
const ords7 = Array.from({ length: 5 }, (_, k) => E(S7, { left: '600px', top: (1080 + k * 0) + 'px', padding: '14px 22px', borderRadius: '22px', background: WHT, boxShadow: `0 10px 26px rgba(28,23,38,0.15)`, fontSize: '26px', fontWeight: 800, whiteSpace: 'nowrap', zIndex: 5 }, `📦 New order · ${PRICES[k]}`));

// ===== S8 CTA =====
const S8 = S();
const s8a = MK(S8, 220, 84, 'Comment <m>STORE</m> 💬');
const s8b = MK(S8, 330, 50, 'to get started');
const cm8 = E(S8, { left: '120px', top: '470px', width: '840px', height: '820px', overflow: 'hidden' }, `
  <div style="height:100px;border-bottom:2px solid ${LIN};display:flex;align-items:center;padding:0 30px;gap:16px;font-size:30px;font-weight:800"><span style="width:56px;height:56px;display:inline-block">${LG(56)}</span>helioslabs.store</div>
  <div style="position:absolute;left:30px;top:130px;width:780px;height:330px;border-radius:24px;background:linear-gradient(150deg,#6A22FF,#4A0FCC);color:#fff"><div style="position:absolute;left:40px;top:54px;font-size:50px;font-weight:900;line-height:1.1">Build a place<br>where people shop.</div><div style="position:absolute;left:40px;top:220px;padding:14px 26px;border-radius:26px;background:#fff;color:${PUR};font-size:30px;font-weight:900">From ₹999/month</div></div>
  <div class="cl" style="position:absolute;left:30px;top:500px;width:780px;height:150px"></div>
  <div style="position:absolute;left:30px;top:700px;width:780px;height:90px;border-radius:45px;box-shadow:0 0 0 2px ${LIN};display:flex;align-items:center;padding:0 16px 0 30px;box-sizing:border-box"><span class="in" style="font-size:32px;font-weight:700"></span><span class="cur" style="width:3px;height:40px;background:${PUR};margin-left:4px;display:inline-block"></span><span class="sd" style="margin-left:auto;padding:12px 24px;border-radius:30px;background:${PUR};color:#fff;font-size:26px;font-weight:800">Post</span></div>`, 'card');
const cmIn = cm8.querySelector('.in'), cmCur = cm8.querySelector('.cur'), cmSd = cm8.querySelector('.sd'), cmL = cm8.querySelector('.cl');
const cmPosted = E(cmL, { left: '0px', top: '0px', display: 'flex', alignItems: 'center', gap: '18px' }, `<div style="width:70px;height:70px;border-radius:35px;background:#DDE4F1;font-size:36px;display:grid;place-items:center">🧑</div><div><div style="font-size:24px;font-weight:800;color:${MUT}">vastra.label</div><div style="font-size:40px;font-weight:900">STORE 🙌</div></div><div style="margin-left:360px">${heartSVG(44)}</div>`);
const end8 = E(S8, { left: '0px', top: '1350px', width: '1080px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px', fontSize: '36px', fontWeight: 800, zIndex: 5 }, `<span style="width:76px;height:76px;display:inline-block">${LG(76)}</span>HeliosLabs Storefront`);

// =====================================================================================
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(Math.round(n));
window.seek = function (t) {
  // iris: scene k is revealed by a circle growing from its cut's focal point
  let ringOn = false;
  scenes.forEach((s, k) => { const ci = k ? CUTS[k - 1] : null, co = k < CUTS.length ? CUTS[k][0] : 1e9; const on = t >= (ci ? ci[0] : 0) && t < co + 0.55; s.style.display = on ? 'block' : 'none'; if (!on) return;
    s.style.zIndex = 10 + k; s.style.clipPath = 'none';
    if (ci && t < ci[0] + 0.55) { const p = inout(clamp((t - ci[0]) / 0.55)); const R = 20 + p * 2300; s.style.clipPath = `circle(${R}px at ${ci[1]}px ${ci[2]}px)`;
      ringOn = true; ring.style.left = (ci[1] - R) + 'px'; ring.style.top = (ci[2] - R) + 'px'; ring.style.width = (2 * R) + 'px'; ring.style.height = (2 * R) + 'px'; ring.style.opacity = 1 - p * 0.6; } });
  ring.style.display = ringOn ? 'block' : 'none';
  document.getElementById('logoTL').style.opacity = clamp((t - 0.2) / 0.4) * (1 - clamp((t - 46.8) / 0.3));
  let tp = null; TAPS.forEach(x => { if (t > x[0] - 0.45 && t < x[0] + 0.35) tp = x; });
  if (tp) { const [tc, x, y] = tp; touch.style.display = 'block'; touch.style.left = x + 'px'; touch.style.top = y + 'px'; touch.style.opacity = clamp((t - (tc - 0.45)) / 0.2) * clamp((tc + 0.35 - t) / 0.15); touch.style.transform = `scale(${t > tc - 0.06 && t < tc + 0.1 ? 0.8 : 1})`;
    const rr = clamp((t - tc) / 0.45); ripple.style.display = rr > 0 && rr < 1 ? 'block' : 'none'; ripple.style.left = x + 'px'; ripple.style.top = y + 'px'; ripple.style.transform = `scale(${1 + rr * 1.8})`; ripple.style.opacity = 1 - rr; }
  else { touch.style.display = 'none'; ripple.style.display = 'none'; }

  // S0
  marker(s0a, t, 0.05); marker(s0b, t, 1.96);
  { fadeUp(ph0, t, 0.15, 1e9, 900); const d = ramp(t, 1.0, 1.6); cust0.style.transform = `translateX(${d * 300}px)`; cust0.style.opacity = 1 - d; cust0.style.visibility = d >= 1 ? 'hidden' : 'visible';
    ph0Pr.style.boxShadow = t > 3.6 ? `0 0 0 ${4 + 2 * Math.sin(t * 10)}px ${RED}` : 'none'; ph0Ob.style.boxShadow = t > 4.64 ? `0 0 0 4px ${RED}` : 'none';
    pop(x0[0], t, 3.62, 1e9, `rotate(${Math.sin(t * 6) * 8}deg)`); pop(x0[1], t, 4.64); }
  // S1
  marker(s1a, t, 6.1); marker(s1b, t, 8.6);
  { const h = t - 8.6, on = h > 0 && h < 0.9; p1Bh.style.visibility = on ? 'visible' : 'hidden'; p1Bh.style.transform = `scale(${clamp(springS(h, 3, 0.4), 0, 1.3) * (1 - clamp((h - 0.6) / 0.3))})`;
    p1Lh.innerHTML = heartSVG(48, t > 8.65 ? RED : '#fff'); p1Lh.style.filter = t > 8.65 ? 'none' : 'drop-shadow(0 0 1px #000)'; p1Lh.style.display = 'inline-block'; p1Lh.style.transform = `scale(${t > 8.65 ? 1 + 0.3 * Math.sin(Math.PI * clamp((t - 8.65) / 0.3)) : 1})`;
    p1Lk.textContent = `${Math.round(1240 + (t > 8.65 ? 1 : 0))} likes`; pop(want1, t, 9.94, 1e9, `rotate(-3deg)`); }
  // S2
  marker(s2a, t, 10.95); marker(s2b, t, 17.6);
  { steps2.forEach((c, k) => { const ts = STEPS[k][0]; fadeUp(c, t, ts - 0.2, 1e9, 80); const d = c.querySelector('.dn'); const done = k < STEPS.length - 1 ? t > STEPS[k + 1][0] - 0.1 : t > 18.4; d.textContent = done ? '✓' : '…'; d.style.background = done ? GRN : AMB; c.style.boxShadow = !done && t > ts ? `0 30px 70px rgba(28,23,38,0.12), 0 0 0 4px ${AMB}` : ''; });
    const mins = Math.round(clamp((t - 12) / 7) * 134); clock2.textContent = `⏱️ Time spent: ${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`; pop(clock2, t, 12.3); }
  // S3
  marker(s3a, t, 19.3); marker(s3b, t, 19.74);
  { const m = ramp(t, 20.7, 0.9); cust3.style.transform = `translateX(${m * 900}px) rotate(${m * 12}deg)`; cust3.style.opacity = 1 - m * 0.9; pop(cust3.querySelector('.lv'), t, 20.4); pop(minus3, t, 21.2); }
  // S4
  marker(s4a, t, 22.15); marker(s4b, t, 24.24);
  { const g = ramp(t, 24.2, 0.75); pop(box4, t, 22.3);
    cards4.forEach((c, k) => { const sx = [60, 780, 120, 800, 380, 620][k], sy = [560, 520, 1120, 1080, 1300, 470][k], sr = [-14, 12, 9, -10, 6, -6][k];
      const tx = 175 + (k % 3) * 250, ty = 520 + Math.floor(k / 3) * 330; const x = lerp(sx, tx, g), y = lerp(sy, ty, g) + Math.sin(t * 2 + k) * 8 * (1 - g);
      c.style.left = x + 'px'; c.style.top = y + 'px'; c.style.transform = `rotate(${sr * (1 - g)}deg) scale(${clamp(sp(t, 22.3 + k * 0.1))})`; c.style.visibility = t < 22.3 + k * 0.1 ? 'hidden' : 'visible'; });
    pop(one4, t, 24.96); box4.style.borderStyle = t > 24.96 ? 'solid' : 'dashed'; box4.style.background = t > 24.96 ? 'rgba(90,23,230,0.05)' : 'transparent'; }
  // S5
  pop(lg5, t, 26.2, 1e9, `rotate(${(1 - clamp(sp(t, 26.2))) * -15}deg)`); marker(s5a, t, 26.3); marker(s5b, t, 32.2);
  { fadeUp(ph5, t, 25.45, 1e9, 900); p5Pt[2].style.boxShadow = t > 28.9 && t < 29.6 ? `0 0 0 5px ${PUR}` : `0 0 0 2px ${LIN}`;
    const pd = ramp(t, 29.2, 0.45); p5Pdp.style.transform = `translateX(${(1 - pd) * 560}px)`; p5Pdp.style.visibility = t > 29.15 ? 'visible' : 'hidden';
    p5Ob.style.transform = `scale(${1 - 0.06 * Math.sin(Math.PI * clamp((t - 31.28) / 0.2))})`; p5Ob.style.background = t > 31.28 ? INK : PUR; pop(p5Toast, t, 31.6);
    ch5.forEach((c, k) => fadeUp(c, t, CH5[k][0], 1e9, 40)); if (ph5.url) ph5.url.style.boxShadow = t > 32.5 ? `0 0 0 4px ${PUR}` : '0 4px 14px rgba(0,0,0,.18)'; }
  // S6
  marker(s6a, t, 33.95);
  { fadeUp(price6, t, 34.2, 1e9, 80); const v = Math.round(999 * ramp(t, 34.5, 0.9)); pv6.textContent = '₹' + v;
    inc6.forEach((c, k) => pop(c, t, [37.64, 38.32][k])); fadeUp(dom6, t, 38.9, 1e9, 30); }
  // S7
  marker(s7a, t, 40.45); marker(s7b, t, 42.74);
  { pop(fol7, t, 40.6); pop(shop7, t, 42.8); pop(vs7, t, 42.6); fn7.textContent = fmtK(800 + 9600 * ramp(t, 40.8, 1.2));
    const n = Math.round(48 * ramp(t, 43.2, 1.2)); on7.textContent = n; shop7.style.boxShadow = t > 43.2 ? `0 30px 70px rgba(28,23,38,0.12), 0 0 0 ${3 + 3 * Math.sin(t * 6)}px ${PUR}` : '';
    fol7.style.opacity = t > 42.74 ? 1 - 0.35 * ramp(t, 42.74, 0.4) : 1;
    ords7.forEach((o, k) => { const u = t - (43.3 + k * 0.35); const on = u > 0 && u < 1.4; o.style.visibility = on ? 'visible' : 'hidden'; o.style.transform = `translateY(${-u * 160}px) scale(${clamp(u * 5)})`; o.style.opacity = 1 - clamp((u - 1.0) / 0.4); o.style.left = (600 + (k % 2) * 60) + 'px'; }); }
  // S8
  marker(s8a, t, 45.3); marker(s8b, t, 45.82);
  { fadeUp(cm8, t, 45.3, 1e9, 400); const typed = 'STORE'.slice(0, Math.floor(clamp((t - 45.45) / 0.4) * 5)); const posted = t > 45.95;
    if (posted) { cmIn.textContent = 'Add a comment…'; cmIn.style.color = '#B5AEA3'; } else if (typed) { cmIn.textContent = typed; cmIn.style.color = INK; } else { cmIn.textContent = 'Add a comment…'; cmIn.style.color = '#B5AEA3'; }
    cmCur.style.opacity = Math.sin(t * 12) > 0 ? 1 : 0; cmSd.style.transform = `scale(${1 - 0.08 * Math.sin(Math.PI * clamp((t - 45.95) / 0.2))})`; pop(cmPosted, t, 46.05); fadeUp(end8, t, 46.7, 1e9, 30); }
};
window.seek(0);
</script>
</body>
</html>
