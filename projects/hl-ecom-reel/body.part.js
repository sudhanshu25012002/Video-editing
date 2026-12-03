// ===================== HeliosLabs · E-commerce websites — blueprint build + venetian-blind transitions =====================
const RED = '#E5484D', MINT = '#7CE0A3', BLUE = '#2F6BFF', WAG = '#25D366';
const SC = [0, 5.9, 11.6, 20.2, 28.7, 34.7];
const scenes = SC.map((s, k) => E(stage, { zIndex: 1 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5] = scenes;
const tdot = E(stage, {}, '', 'touch'), trip = E(stage, {}, '', 'ripple');
const TP = [[16.6, 700, 1300], [16.9, 690, 760], [16.94, 690, 760], [18.2, 560, 1150], [18.52, 560, 1150]];
const TAPS = [16.94, 18.52];
const TON = [[16.55, 17.4], [18.0, 19.0]];
// blinds: 12 vertical slats flip over at each cut
const blinds = E(stage, { inset: '0px', zIndex: 300, pointerEvents: 'none' }, '');
const slats = Array.from({ length: 12 }, (_, i) => E(blinds, { left: (i * 90) + 'px', top: '0px', width: '90px', height: '1920px', background: PUR }));
// ---------- blueprint helper: element starts as dashed wireframe, fills in at time ts ----------
const BP = [];
function bp(el, ts) { el.bpTs = ts; BP.push(el); return el; }
function bpApply(t) { BP.forEach(el => { const p = ramp(t, el.bpTs, 0.5); const pre = t < el.bpTs - 0.6 ? 0 : clamp((t - (el.bpTs - 0.6)) / 0.3);
  el.style.visibility = pre > 0 ? 'visible' : 'hidden'; el.style.opacity = pre;
  el.style.outline = p < 1 ? `3px dashed rgba(47,107,255,${0.9 * (1 - p)})` : 'none'; el.style.outlineOffset = '-3px';
  [...el.children].forEach(c => { c.style.opacity = p; }); el.style.background = p < 0.5 ? 'rgba(47,107,255,0.06)' : (el.dataset.bg || ''); }); }
const sicons = (c = INK) => `<svg width="80" height="22" viewBox="0 0 96 26"><rect x="0" y="16" width="6" height="8" rx="2" fill="${c}"/><rect x="9" y="11" width="6" height="13" rx="2" fill="${c}"/><rect x="18" y="6" width="6" height="18" rx="2" fill="${c}"/><rect x="27" y="1" width="6" height="23" rx="2" fill="${c}"/><path d="M50 6c4.6 0 8.6 1.8 11.6 4.6l2.1-2.1C60 4.9 55.3 3 50 3s-10 1.9-13.7 5.5l2.1 2.1C41.4 7.8 45.4 6 50 6z" fill="${c}"/><rect x="68.5" y="5.5" width="23" height="14" rx="4" fill="none" stroke="${c}" stroke-opacity=".4"/><rect x="70.5" y="7.5" width="19" height="10" rx="2.5" fill="${c}"/></svg>`;
const PRODS = [['👟', 'Runner Pro', '₹2,999', '#DCEBDF'], ['🎧', 'Studio Buds', '₹1,799', '#E7DDF7'], ['⌚', 'Pulse Watch', '₹3,499', '#DDE4F1'], ['👜', 'Canvas Tote', '₹1,299', '#F1D9C7'], ['🕶️', 'Shades', '₹999', '#F8E1E4'], ['🧢', 'Cap', '₹599', '#FDE2C8']];

// ===================== S0: DM + WhatsApp chaos =====================
const s0a = T(S0, 'c', 190, 58, 'Running an <span class="pur">online business</span>…');
const s0b = T(S0, 'c', 280, 58, 'still taking orders in <span style="color:#E5484D">DMs?</span> 😵');
const ph0 = E(S0, { left: '230px', top: '400px', width: '620px', height: '1080px', borderRadius: '90px', background: WHT, overflow: 'hidden', boxShadow: '0 50px 90px -30px rgba(28,23,38,0.45), 0 0 0 2px #E2D8C6' }, `
  <div style="position:absolute;left:70px;top:26px;font-size:28px;font-weight:700">9:41</div><div style="position:absolute;left:215px;top:16px;width:190px;height:54px;border-radius:27px;background:#000"></div><div style="position:absolute;right:46px;top:30px">${sicons()}</div>
  <div style="position:absolute;left:0;top:100px;width:620px;height:980px;background:linear-gradient(160deg,#E9E3F7,#F6EFE4)"></div>
  <div style="position:absolute;left:0;width:620px;top:150px;text-align:center;font-size:120px;font-weight:300;letter-spacing:-0.04em">9:41</div>
  <div class="nl" style="position:absolute;left:24px;top:360px;width:572px;height:700px"></div>`);
const nl0 = ph0.querySelector('.nl');
const NOTIF = [[0.7, 'ig', 'priya.sharma', 'Price kya hai? 🙏'], [1.2, 'wa', 'Rahul', 'Size M available hai?'], [1.7, 'ig', 'meera_k', 'Order karna hai, kaise?'], [2.2, 'wa', 'Ankit', 'Payment kahan karun?'], [2.7, 'ig', 'sana.style', 'Is this in stock?'], [3.2, 'wa', 'Neha', 'COD hai?'], [3.7, 'ig', 'rohan.v', 'Price please'], [4.2, 'wa', 'Kavya', 'Order confirm?']];
const nts = NOTIF.map(([ts, k, n, m]) => E(nl0, { left: '0px', width: '572px', height: '118px', borderRadius: '30px', background: 'rgba(255,255,255,0.92)', boxShadow: '0 8px 20px rgba(28,23,38,0.12)' }, `<div style="position:absolute;left:18px;top:20px;width:76px;height:76px;border-radius:20px;background:${k === 'ig' ? 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)' : WAG};display:grid;place-items:center;font-size:40px;color:#fff;font-weight:900">${k === 'ig' ? '◎' : '✆'}</div>
  <div style="position:absolute;left:112px;top:20px;font-size:24px;font-weight:800">${k === 'ig' ? 'Instagram' : 'WhatsApp'} · ${n}<span style="color:${MUT};font-weight:600;margin-left:10px">now</span></div><div style="position:absolute;left:112px;top:60px;font-size:26px;font-weight:600">${m}</div>`));
const bdg0 = [E(S0, { left: '110px', top: '520px', width: '140px', height: '140px', borderRadius: '36px', background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)', zIndex: 5, color: '#fff', fontSize: '70px', display: 'grid', placeItems: 'center' }, '◎<div class="c" style="position:absolute;right:-20px;top:-20px;min-width:66px;height:66px;border-radius:33px;background:#E5484D;font-size:32px;font-weight:900;display:grid;place-items:center;padding:0 10px;box-sizing:border-box"></div>'),
  E(S0, { left: '830px', top: '820px', width: '140px', height: '140px', borderRadius: '36px', background: WAG, zIndex: 5, color: '#fff', fontSize: '70px', display: 'grid', placeItems: 'center' }, '✆<div class="c" style="position:absolute;right:-20px;top:-20px;min-width:66px;height:66px;border-radius:33px;background:#E5484D;font-size:32px;font-weight:900;display:grid;place-items:center;padding:0 10px;box-sizing:border-box"></div>')];

// ===================== S1: questions customers shouldn't need to ask =====================
const s1a = T(S1, 'c', 210, 56, 'Customers <span class="pur">shouldn’t have to</span>');
const s1b = T(S1, 'c', 300, 56, 'message you just to check…');
const QS = [[8.44, '💰', 'What’s the price?'], [9.52, '📏', 'Is size M there?'], [10.38, '📦', 'Is it available?']];
const qs1 = QS.map(([ts, e, q], k) => E(S1, { left: '120px', top: (460 + k * 300) + 'px', width: '840px', height: '240px' }, `<div style="position:absolute;left:34px;top:60px;width:120px;height:120px;border-radius:32px;background:#F3ECDF;font-size:66px;display:grid;place-items:center">${e}</div>
  <div style="position:absolute;left:190px;top:78px;font-size:54px;font-weight:900">${q}</div><div class="sk" style="position:absolute;left:180px;top:116px;height:10px;border-radius:5px;background:${RED}"></div>`, 'card'));
const xs1 = QS.map((_, k) => E(S1, { left: '840px', top: (420 + k * 300) + 'px', width: '110px', height: '110px', borderRadius: '55px', background: RED, color: '#fff', fontSize: '60px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 4 }, '✕'));

// ===================== S2: the e-commerce website (blueprint build) =====================
const s2a = T(S2, 'c', 190, 58, 'An <span class="pur">e-commerce website</span>');
const s2b = T(S2, 'c', 280, 50, 'explore · view details · order directly');
const web = E(S2, { left: '60px', top: '400px', width: '960px', height: '1000px', overflow: 'hidden' }, `
  <div style="position:absolute;left:0;top:0;width:960px;height:66px;background:#F1EEE8;display:flex;align-items:center;gap:9px;padding-left:22px;box-sizing:border-box">${[RED, AMB, GRN].map(c => `<div style="width:15px;height:15px;border-radius:8px;background:${c}"></div>`).join('')}<div class="mono" style="margin-left:14px;width:760px;height:40px;border-radius:20px;background:#fff;font-size:22px;color:${MUT};display:flex;align-items:center;padding-left:18px;box-sizing:border-box">🔒 yourbrand.in</div></div>`, 'card');
const nav2 = bp(E(web, { left: '30px', top: '90px', width: '900px', height: '80px', borderRadius: '18px' }, `<div style="position:absolute;left:24px;top:20px;font-size:34px;font-weight:900;color:#fff;letter-spacing:.08em">YOURBRAND</div><div style="position:absolute;right:24px;top:20px;font-size:32px;color:#fff">🔍 🛒</div>`), 12.2); nav2.dataset.bg = INK;
const hero2 = bp(E(web, { left: '30px', top: '190px', width: '900px', height: '230px', borderRadius: '24px' }, `<div style="position:absolute;left:34px;top:40px;font-size:48px;font-weight:900;line-height:1.05">New season<br>is here ✨</div><div style="position:absolute;left:34px;top:160px;padding:12px 26px;border-radius:24px;background:${PUR};color:#fff;font-size:24px;font-weight:800">Shop all →</div><div style="position:absolute;right:50px;top:20px;font-size:170px">👟</div>`), 12.6); hero2.dataset.bg = '#EFE7FD';
const grid2 = PRODS.map((p, i) => { const c = bp(E(web, { left: (30 + (i % 3) * 306) + 'px', top: (450 + Math.floor(i / 3) * 290) + 'px', width: '288px', height: '270px', borderRadius: '22px' }, `<div style="position:absolute;left:10px;top:10px;width:268px;height:160px;border-radius:16px;background:${p[3]};display:grid;place-items:center;font-size:90px">${p[0]}</div><div style="position:absolute;left:18px;top:184px;font-size:26px;font-weight:800">${p[1]}</div><div style="position:absolute;left:18px;top:222px;font-size:26px;font-weight:900;color:${PUR}">${p[2]}</div>`), 13.0 + i * 0.15); c.dataset.bg = '#fff'; c.style.boxShadow = `0 0 0 2px ${LIN}`; return c; });
const pdp2 = E(web, { left: '0px', top: '66px', width: '960px', height: '994px', background: WHT, zIndex: 3 }, `<div style="position:absolute;left:40px;top:40px;width:430px;height:430px;border-radius:30px;background:#E7DDF7;display:grid;place-items:center;font-size:230px">🎧</div>
  <div style="position:absolute;left:510px;top:60px;font-size:46px;font-weight:900">Studio Buds</div><div style="position:absolute;left:510px;top:126px;font-size:40px;font-weight:900;color:${PUR}">₹1,799</div><div style="position:absolute;left:510px;top:190px;font-size:26px;color:${GRN};font-weight:800">● In stock · ships in 24h</div>
  <div style="position:absolute;left:510px;top:250px;display:flex;gap:12px">${['Black', 'White', 'Lilac'].map((s, i) => `<div style="padding:12px 20px;border-radius:16px;font-size:24px;font-weight:800;background:${i === 2 ? INK : '#F1EEE8'};color:${i === 2 ? '#fff' : INK}">${s}</div>`).join('')}</div>
  <div class="ad" style="position:absolute;left:510px;top:340px;width:400px;height:96px;border-radius:26px;background:${PUR};color:#fff;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center">Add to cart 🛒</div>
  <div style="position:absolute;left:40px;top:510px;width:880px;font-size:28px;line-height:1.5;color:#5a5150">40-hour battery · noise cancelling · water resistant. Free delivery & easy returns.</div>
  <div class="ok" style="position:absolute;left:200px;top:640px;width:560px;height:260px;border-radius:34px;background:#fff;box-shadow:0 30px 60px rgba(28,23,38,0.25);text-align:center"><div style="margin:34px auto 0;width:96px;height:96px;border-radius:48px;background:${GRN};color:#fff;font-size:56px;font-weight:900;display:grid;place-items:center">✓</div><div style="margin-top:16px;font-size:38px;font-weight:900">Order placed!</div><div style="font-size:24px;color:${MUT};font-weight:600">Paid securely · #YB1042</div></div>`);
const pdpAd = pdp2.querySelector('.ad'), pdpOk = pdp2.querySelector('.ok');
const CK2 = [[14.88, '🛍️ Explore collection'], [16.94, '📋 Product details'], [18.52, '⚡ Order directly']];
const ck2 = CK2.map(([ts, s], k) => E(S2, { left: (60 + k * 330) + 'px', top: '1425px', height: '70px', padding: '0 22px', borderRadius: '35px', background: INK, color: '#fff', fontSize: '25px', fontWeight: 800, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', zIndex: 5 }, s));

// ===================== S3: what HeliosLabs builds =====================
const s3logo = E(S3, { left: '120px', top: '190px', width: '120px', height: '120px' }, ''); const lg3 = logoSVG(120); s3logo.appendChild(lg3);
const s3a = T(S3, 270, 196, 56, 'At <span class="pur">HeliosLabs</span>, we build');
const s3b = T(S3, 270, 270, 42, 'e-commerce websites with…', { color: MUT });
const FEAT = [[23.7, '📚', 'Product catalogue', 'Collections, filters, search'], [24.86, '🛒', 'Shopping cart', 'Add, update, checkout'], [25.82, '🔒', 'Secure payments', 'UPI · cards · netbanking'], [27.5, '📦', 'Order management', 'Track every order']];
const feats = FEAT.map(([ts, e, n, d], k) => { const c = bp(E(S3, { left: (90 + (k % 2) * 460) + 'px', top: (430 + Math.floor(k / 2) * 470) + 'px', width: '440px', height: '420px', borderRadius: '30px' }, `<div style="position:absolute;left:30px;top:34px;width:130px;height:130px;border-radius:34px;background:${['#EFE7FD', '#FFF1D6', '#E3F6EA', '#E4ECFF'][k]};font-size:74px;display:grid;place-items:center">${e}</div><div style="position:absolute;left:30px;top:200px;font-size:42px;font-weight:900;line-height:1.1;width:390px">${n}</div><div style="position:absolute;left:30px;top:310px;font-size:26px;font-weight:600;color:${MUT}">${d}</div><div style="position:absolute;right:26px;top:34px;width:56px;height:56px;border-radius:28px;background:${GRN};color:#fff;font-size:32px;font-weight:900;display:grid;place-items:center">✓</div>`), ts); c.dataset.bg = WHT; c.style.boxShadow = '0 24px 60px rgba(28,23,38,0.12)'; return c; });
const snap3 = E(S3, { left: '80px', top: '420px', width: '920px', height: '960px', borderRadius: '40px', zIndex: 0 });

// ===================== S4: two wins =====================
const s4a = T(S4, 'c', 200, 54, 'Your customers get <span class="pur">smoother shopping</span>');
const s4b = T(S4, 'c', 280, 54, 'your brand gets <span class="pur">its own store</span>');
const jour4 = E(S4, { left: '90px', top: '420px', width: '900px', height: '480px' }, `<div style="position:absolute;left:34px;top:30px;font-size:32px;font-weight:900">😊 Customer journey</div>
  <svg style="position:absolute;left:0;top:100px" width="900" height="300"><path class="jp" d="M90 150 C 250 60, 330 240, 450 150 S 650 60, 810 150" fill="none" stroke="${PUR}" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>
  ${[['🔎', 'Browse', 90], ['🛒', 'Cart', 450], ['💳', 'Pay', 810]].map(([e, n, x], k) => `<div class="jn" style="position:absolute;left:${x - 60}px;top:190px;width:120px;text-align:center"><div style="width:120px;height:120px;border-radius:60px;background:${WHT};box-shadow:0 0 0 5px ${PUR};font-size:56px;display:grid;place-items:center">${e}</div><div style="margin-top:14px;font-size:28px;font-weight:800">${n}</div></div>`).join('')}`, 'card');
const jp4 = jour4.querySelector('.jp'), jn4 = [...jour4.querySelectorAll('.jn')];
const store4 = E(S4, { left: '90px', top: '950px', width: '900px', height: '480px', overflow: 'hidden' }, `<div style="height:110px;background:repeating-linear-gradient(90deg,${PUR} 0 60px,#8B5CF6 60px 120px);border-radius:0 0 44px 44px"></div>
  <div style="position:absolute;left:0;width:900px;top:140px;text-align:center;font-size:56px;font-weight:900;letter-spacing:.1em">YOURBRAND</div><div class="mono" style="position:absolute;left:300px;top:230px;width:300px;height:56px;border-radius:28px;background:#F1EEE8;font-size:26px;display:grid;place-items:center">🔒 yourbrand.in</div>
  <div style="position:absolute;left:150px;top:320px;display:flex;gap:20px">${PRODS.slice(0, 5).map(p => `<div style="width:104px;height:104px;border-radius:24px;background:${p[3]};font-size:56px;display:grid;place-items:center">${p[0]}</div>`).join('')}</div>`, 'card');

// ===================== S5: stop complicating → build with HeliosLabs =====================
const s5a = T(S5, 'c', 200, 56, 'Stop making shopping <span style="color:#E5484D">complicated</span>.');
const tangle = E(S5, { left: '90px', top: '360px', width: '900px', height: '420px', zIndex: 2 }, `<svg width="900" height="420"><path class="tg" fill="none" stroke="${PUR}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle class="c1" r="22" fill="${INK}"/><circle class="c2" r="22" fill="${GRN}"/></svg>`);
const tgP = tangle.querySelector('.tg'), tgC1 = tangle.querySelector('.c1'), tgC2 = tangle.querySelector('.c2');
const tgLab = E(S5, { left: '90px', top: '760px', width: '900px', display: 'flex', justifyContent: 'space-between', fontSize: '30px', fontWeight: 800, zIndex: 2 }, `<span>🙋 Customer</span><span style="color:${GRN}">✓ Order placed</span>`);
const endL = E(S5, { left: '410px', top: '880px', width: '260px', height: '260px', zIndex: 3 }, logoImg(260));
const s5b = T(S5, 'c', 1180, 58, 'Build your online store');
const s5c = T(S5, 'c', 1260, 58, 'with <span class="pur">HeliosLabs</span> 🚀');
const cta5 = E(S5, { left: '290px', top: '1380px', width: '500px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '34px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', zIndex: 3 }, 'Websites · Apps · Software');

const SUBS = [
  [0.0, 5.6, 'Running an online business but still handling every order through Instagram DMs and WhatsApp?'],
  [5.8, 11.4, 'Your customers shouldn’t have to message you just to check product prices, sizes or availability.'],
  [11.6, 16.6, 'An e-commerce website gives your customers a place to explore your entire collection,'],
  [16.6, 19.9, 'view product details and place orders directly.'],
  [20.1, 25.5, 'At HeliosLabs, we build e-commerce websites with product catalogues, shopping carts,'],
  [25.5, 28.5, 'secure payment integration and order management.'],
  [28.6, 34.6, 'So your customers get a smoother shopping experience, and your brand gets its own online store.'],
  [34.6, 37.9, 'Stop making shopping complicated for your customers.'],
  [37.9, 42.4, 'Build your online store with HeliosLabs.'],
];
const subBox = document.querySelector('#sub span');
let measured = false;
const ramp = (t, a, d) => inout(clamp((t - a) / d));
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
const pathAt = (k) => { // tangle (k=0) → straight (k=1)
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, x = 60 + u * 780; const ty = 210 + Math.sin(u * 23) * 120 * Math.sin(u * Math.PI) + Math.cos(u * 41) * 60 * Math.sin(u * Math.PI);
    const tx = x + Math.sin(u * 31) * 90 * Math.sin(u * Math.PI); pts.push([lerp(tx, x, k), lerp(ty, 210, k)]); }
  return 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'); };
window.seek = function (t) {
  if (!measured) { texts.forEach(m => { if (m.cx) m.style.left = (540 - m.inner.getBoundingClientRect().width / 2) + 'px'; }); measured = true; }
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; S.style.display = t >= s && t < next ? 'block' : 'none'; });
  // venetian blinds: slats close (scaleX 0→1) before the cut and open after it, staggered left→right
  { let on = false; slats.forEach((s, i) => { let v = 0; SC.slice(1).forEach(c => { const d = t - c + 0.3; if (d > 0 && d < 0.6) { on = true; const st = i * 0.012; v = Math.max(v, d < 0.3 ? inout(clamp((d - st) / 0.2)) : 1 - inout(clamp((d - 0.3 - st) / 0.2))); } });
      s.style.transform = `scaleX(${v})`; s.style.background = i % 2 ? '#6A2BF0' : PUR; }); blinds.style.visibility = on ? 'visible' : 'hidden'; }
  { const on = TON.some(([a, b]) => t >= a && t < b); let x = 540, y = 1300;
    for (let j = 0; j < TP.length; j++) { const [ts, px, py] = TP[j], nx = TP[j + 1]; if (t >= ts) { if (nx && t < nx[0]) { const p = inout(clamp((t - ts) / (nx[0] - ts))); x = lerp(px, nx[1], p); y = lerp(py, nx[2], p); } else { x = px; y = py; } } }
    tdot.style.left = x + 'px'; tdot.style.top = y + 'px'; tdot.style.visibility = on ? 'visible' : 'hidden';
    let last = -9; TAPS.forEach(s => { if (t >= s) last = s; }); const pr = t - last; tdot.style.transform = `scale(${pr < 0.15 ? 0.8 : 1})`;
    trip.style.visibility = on && pr < 0.45 ? 'visible' : 'hidden'; trip.style.left = x + 'px'; trip.style.top = y + 'px'; trip.style.transform = `scale(${1 + pr * 4})`; trip.style.opacity = 1 - pr / 0.45; }
  bpApply(t);
  // ---- S0
  show(s0a, t, 0.05); show(s0b, t, 1.72);
  { const p = clamp(sp(t, 0.1)); ph0.style.transform = `translateY(${(1 - p) * 1100}px)`;
    nts.forEach((n, k) => { const ts = NOTIF[k][0]; const after = NOTIF.filter(x => t > x[0]).length; const idx = after - 1 - k; const vis = t > ts && idx < 5; n.style.visibility = vis ? 'visible' : 'hidden'; n.style.top = (idx * 132) + 'px'; n.style.transform = `scale(${clamp(sp(t, ts))})`; });
    bdg0.forEach((b, k) => { pop(b, t, 0.6 + k * 0.3, 1e9, `rotate(${Math.sin(t * 4 + k) * 6}deg)`); b.querySelector('.c').textContent = Math.round((k ? 23 : 47) * ramp(t, 0.8, 4.2)); }); }
  // ---- S1
  show(s1a, t, 6.0); show(s1b, t, 7.3);
  { qs1.forEach((c, k) => { pop(c, t, QS[k][0] - 0.25); const sk = c.querySelector('.sk'); sk.style.width = (ramp(t, QS[k][0] + 0.45, 0.35) * 560) + 'px'; }); xs1.forEach((x, k) => pop(x, t, QS[k][0] + 0.65, 1e9, 'rotate(-8deg)')); }
  // ---- S2
  show(s2a, t, 11.8); show(s2b, t, 14.9);
  { pop(web, t, 11.65); const pd = ramp(t, 17.0, 0.45); pdp2.style.transform = `translateX(${(1 - pd) * 1000}px)`; pdp2.style.visibility = t > 16.95 ? 'visible' : 'hidden';
    grid2[1].style.boxShadow = t > 16.6 && t < 17.1 ? `0 0 0 5px ${PUR}` : `0 0 0 2px ${LIN}`;
    pdpAd.style.transform = `scale(${press(t, 18.52)})`; pdpAd.style.background = t > 18.52 ? INK : PUR; pop(pdpOk, t, 18.8);
    ck2.forEach((c, k) => pop(c, t, CK2[k][0])); }
  // ---- S3
  animLogo(lg3, t, 20.35); show(s3a, t, 20.5); show(s3b, t, 21.7);
  { const sn = t > 28.2; snap3.style.boxShadow = sn ? `0 0 0 ${4 + 4 * Math.sin(Math.PI * clamp((t - 28.2) / 0.4))}px ${PUR}` : 'none'; feats.forEach((f, k) => { f.style.transform = `scale(${t > FEAT[k][0] ? bump(t, FEAT[k][0], 0.4, 0.06) : 1})`; }); }
  // ---- S4
  show(s4a, t, 28.9); show(s4b, t, 32.1);
  { pop(jour4, t, 28.85); jp4.style.strokeDashoffset = 1 - ramp(t, 30.1, 1.2); jn4.forEach((n, k) => n.style.transform = `scale(${clamp(sp(t, 30.1 + k * 0.5))})`); pop(store4, t, 32.2); store4.style.boxShadow = t > 33.2 ? `0 0 0 ${3 + 3 * Math.sin(t * 6)}px ${PUR}` : ''; }
  // ---- S5
  show(s5a, t, 34.85);
  { pop(tangle, t, 34.8); const k = ramp(t, 35.8, 1.4); const d = pathAt(k); tgP.setAttribute('d', d); const a = d.split(' L'); const f = a[0].slice(1).split(' '), l = a[a.length - 1].split(' ');
    tgC1.setAttribute('cx', f[0]); tgC1.setAttribute('cy', f[1]); tgC2.setAttribute('cx', l[0]); tgC2.setAttribute('cy', l[1]); tgP.style.stroke = k > 0.95 ? GRN : PUR; tgLab.style.opacity = clamp((t - 35.0) / 0.3);
    pop(endL, t, 38.1, 1e9, `rotate(${(1 - clamp(sp(t, 38.1))) * -12}deg)`); show(s5b, t, 38.3); show(s5c, t, 39.5); pop(cta5, t, 40.5); }
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p) * 50}% 0 ${(1 - p) * 50}%)`; }
};
window.DURATION = 42.4;
window.seek(0);
</script>
</body>
</html>
