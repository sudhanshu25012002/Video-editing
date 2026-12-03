// ===================== HeliosLabs · Real estate websites — card-swipe transitions + slide-up headlines =====================
const RED = '#E5484D', NAVY = '#16324F', GOLD = '#C9A227', WAG = '#25D366';
const SC = [0, 8.6, 12.6, 21.3, 29.9, 36.0];
const scenes = SC.map((s, k) => E(stage, { zIndex: 1 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5] = scenes;
const ramp = (t, a, d) => inout(clamp((t - a) / d));
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
function fadeUp(e, t, a, b = 1e9, dy = 60, extra = '') { const p = sp(t, a), q = clamp((t - b) / 0.3); e.style.opacity = clamp((t - a) / 0.25) * (1 - q); e.style.transform = `${extra} translateY(${(1 - p) * dy}px)`; e.style.visibility = (t < a || q >= 1) ? 'hidden' : 'visible'; }
// slide-up headline with accent bar
function HL(p, y, size, html, color = INK) { const e = E(p, { top: y + 'px', left: '0px', width: '1080px', textAlign: 'center', zIndex: 10 }, `<span class="w" style="display:inline-block;position:relative;font-size:${size}px;font-weight:800;letter-spacing:-0.035em;white-space:nowrap;color:${color};line-height:1.1">${html}<i style="position:absolute;left:0;bottom:-10px;height:7px;border-radius:4px;background:${GOLD};display:block;width:0"></i></span>`); e.w = e.querySelector('.w'); e.bar = e.querySelector('i'); return e; }
function slideUp(e, t, a, b = 1e9) { const p = expo(t, a, 0.55), q = clamp((t - b) / 0.25); e.style.visibility = t < a || q >= 1 ? 'hidden' : 'visible'; e.style.opacity = clamp((t - a) / 0.2) * (1 - q); e.w.style.transform = `translateY(${(1 - p) * 60}px)`; e.bar.style.width = (ramp(t, a + 0.25, 0.5) * 100) + '%'; }
const PROPS = [['🏡', '3 BHK Villa', 'Baner, Pune', '₹1.45 Cr', '#DDEBF7'], ['🏢', '2 BHK Apartment', 'Wakad, Pune', '₹78 L', '#E7F1E4'], ['🏠', '4 BHK Bungalow', 'Aundh, Pune', '₹2.10 Cr', '#F6E8D8'], ['🏘️', 'Row House', 'Kharadi, Pune', '₹1.05 Cr', '#EDE4F7'], ['🏬', 'Office Space', 'Hinjewadi', '₹95 L', '#F7E1E4'], ['🏡', '3 BHK Duplex', 'Baner, Pune', '₹1.30 Cr', '#E4EEF7']];
const propCard = (k, w, h) => { const [e, n, l, pr, bg] = PROPS[k]; return `<div style="position:absolute;left:0;top:0;width:${w}px;height:${h * 0.58}px;background:linear-gradient(180deg,${bg},#fff);display:grid;place-items:center;font-size:${h * 0.3}px">${e}</div>
  <div class="av" style="position:absolute;left:12px;top:12px;padding:6px 14px;border-radius:14px;background:${GRN};color:#fff;font-size:${Math.max(16, h * 0.05)}px;font-weight:800">Available</div>
  <div style="position:absolute;left:16px;top:${h * 0.62}px;font-size:${h * 0.075}px;font-weight:900">${n}</div><div style="position:absolute;left:16px;top:${h * 0.74}px;font-size:${h * 0.055}px;color:${MUT};font-weight:700">📍 ${l}</div>
  <div class="pr" style="position:absolute;left:16px;top:${h * 0.84}px;font-size:${h * 0.07}px;font-weight:900;color:${NAVY}">${pr}</div>`; };

// ===================== S0: sending photos to every buyer on WhatsApp =====================
const s0a = HL(S0, 190, 54, 'Still sending property photos');
const s0b = HL(S0, 270, 54, 'to <span style="color:#E5484D">every buyer</span>, one by one? 📲');
const chats = [0, 1, 2].map(k => E(S0, { left: (60 + k * 330) + 'px', top: '420px', width: '300px', height: '880px', overflow: 'hidden' }, `<div style="height:96px;background:#075E54;color:#fff;display:flex;align-items:center;gap:12px;padding:0 16px"><div style="width:56px;height:56px;border-radius:28px;background:#fff3;display:grid;place-items:center;font-size:30px">${['👨', '👩', '🧔'][k]}</div><div style="font-size:24px;font-weight:800">Buyer ${k + 1}</div></div><div class="ms" style="position:absolute;left:0;top:96px;width:300px;height:784px;background:#ECE5DD"></div>`, 'card'));
const SENDS = [0.9, 1.3, 1.7, 2.1, 2.5, 2.9, 3.3, 3.7, 4.1];
const photos = SENDS.map((ts, i) => { const c = chats[i % 3].querySelector('.ms'); const row = Math.floor(i / 3); return E(c, { right: '14px', top: (16 + row * 230) + 'px', width: '210px', height: '210px', borderRadius: '18px 18px 4px 18px', background: '#DCF8C6', padding: '8px', boxSizing: 'border-box' }, `<div style="width:194px;height:150px;border-radius:12px;background:${PROPS[row][4]};display:grid;place-items:center;font-size:84px">${PROPS[row][0]}</div><div style="font-size:18px;font-weight:700;margin-top:6px">${PROPS[row][1]} · ${PROPS[row][3]}</div>`); });
const q0 = [['Price?', 80, 1330], ['Available?', 400, 1360], ['Location?', 720, 1330]].map(([s, x, y]) => E(S0, { left: x + 'px', top: y + 'px', padding: '16px 24px', borderRadius: '26px 26px 26px 6px', background: '#fff', boxShadow: '0 12px 28px rgba(28,23,38,0.16)', fontSize: '30px', fontWeight: 800, zIndex: 5, whiteSpace: 'nowrap' }, s));
const hard0 = E(S0, { left: '250px', top: '640px', width: '580px', height: '140px', borderRadius: '70px', background: INK, color: '#fff', fontSize: '40px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 6 }, '😩 Discovery made hard');

// ===================== S1: all properties in one place =====================
const s1a = HL(S1, 190, 56, 'Imagine all your properties');
const s1b = HL(S1, 270, 56, 'listed in <span style="color:#16324F">one place</span> 🏘️');
const site1 = E(S1, { left: '90px', top: '420px', width: '900px', height: '1020px' }, `<div style="height:96px;background:${NAVY};color:#fff;display:flex;align-items:center;padding:0 30px;font-size:34px;font-weight:900;letter-spacing:.05em;border-radius:28px 28px 0 0">🏙️ SKYLINE REALTY<span style="margin-left:auto;font-size:22px;opacity:.8;letter-spacing:0">skylinerealty.in</span></div>`, 'card');
const cards1 = PROPS.map((_, k) => E(S1, { width: '270px', height: '380px', overflow: 'hidden', zIndex: 3 }, propCard(k, 270, 380), 'card'));

// ===================== S2: explore · price · photos · compare · enquire =====================
const s2a = HL(S2, 190, 52, 'Buyers explore, check prices,');
const s2b = HL(S2, 270, 52, 'compare & <span style="color:#16324F">enquire</span> — online');
const ph2 = E(S2, { left: '240px', top: '400px', width: '600px', height: '1080px', borderRadius: '90px', background: '#fff', overflow: 'hidden', boxShadow: '0 50px 90px -30px rgba(28,23,38,0.45), 0 0 0 2px #E2D8C6' }, `
  <div style="position:absolute;left:66px;top:26px;font-size:28px;font-weight:700">9:41</div><div style="position:absolute;left:205px;top:16px;width:190px;height:54px;border-radius:27px;background:#000"></div>
  <div class="vw" style="position:absolute;left:0;top:90px;width:600px;height:990px;overflow:hidden"></div>`);
const vw2 = ph2.querySelector('.vw');
const list2 = E(vw2, { left: '0px', top: '0px', width: '600px', height: '990px' }, `<div style="height:84px;background:${NAVY};color:#fff;display:flex;align-items:center;padding:0 24px;font-size:28px;font-weight:900">🏙️ SKYLINE · Listings</div>
  <div style="padding:16px 20px;display:grid;grid-template-columns:1fr 1fr;gap:14px">${[0, 1, 2, 3].map(k => `<div class="lc" style="position:relative;height:380px;border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 0 0 2px #E2D8C6">${propCard(k, 270, 380)}</div>`).join('')}</div>`);
const lc2 = [...list2.querySelectorAll('.lc')], pr2 = [...list2.querySelectorAll('.pr')];
const det2 = E(vw2, { left: '0px', top: '0px', width: '600px', height: '990px', background: '#fff' }, `<div style="height:84px;background:${NAVY};color:#fff;display:flex;align-items:center;padding:0 24px;font-size:26px;font-weight:800">‹ 3 BHK Villa · Baner</div>
  <div class="gal" style="position:relative;height:360px;overflow:hidden"><div class="gs" style="position:absolute;left:0;top:0;width:1800px;height:360px;display:flex">${['🏡', '🛋️', '🛏️'].map((e, i) => `<div style="width:600px;height:360px;background:${['#DDEBF7', '#F6E8D8', '#EDE4F7'][i]};display:grid;place-items:center;font-size:190px">${e}</div>`).join('')}</div><div class="gd" style="position:absolute;left:0;width:600px;bottom:14px;display:flex;justify-content:center;gap:8px"></div></div>
  <div style="padding:20px 24px;font-size:36px;font-weight:900">₹1.45 Cr <span style="font-size:22px;color:${GRN}">● Available</span></div>
  <div style="padding:0 24px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${[['🛏️', '3 BHK'], ['📐', '1,850 sqft'], ['🚗', '2 parking']].map(([e, s]) => `<div style="height:96px;border-radius:16px;background:#F3F6FA;text-align:center;padding-top:14px;box-sizing:border-box;font-size:22px;font-weight:800"><div style="font-size:34px">${e}</div>${s}</div>`).join('')}</div>
  <div class="cmp" style="margin:20px 24px;height:170px;border-radius:20px;box-shadow:0 0 0 2px #E2D8C6;padding:16px 20px;box-sizing:border-box;font-size:22px;font-weight:700"><div style="display:flex;font-weight:900;margin-bottom:8px"><span style="flex:1">Compare</span><span style="width:150px">This villa</span><span style="width:150px;color:${MUT}">Duplex</span></div>${[['Price', '₹1.45 Cr', '₹1.30 Cr'], ['Area', '1,850', '1,600'], ['Possession', 'Ready', '2026']].map(r => `<div style="display:flex;line-height:1.6"><span style="flex:1;color:${MUT}">${r[0]}</span><span style="width:150px">${r[1]}</span><span style="width:150px;color:${MUT}">${r[2]}</span></div>`).join('')}</div>
  <div class="enq" style="margin:0 24px;height:84px;border-radius:24px;background:${NAVY};color:#fff;font-size:30px;font-weight:800;display:grid;place-items:center">✉️ Enquire now</div>
  <div class="ok" style="position:absolute;left:60px;top:330px;width:480px;height:240px;border-radius:30px;background:#fff;box-shadow:0 30px 60px rgba(28,23,38,0.3);text-align:center"><div style="margin:30px auto 0;width:90px;height:90px;border-radius:45px;background:${GRN};color:#fff;font-size:54px;font-weight:900;display:grid;place-items:center">✓</div><div style="margin-top:14px;font-size:32px;font-weight:900">Enquiry sent!</div><div style="font-size:22px;color:${MUT};font-weight:600">The team will call you back</div></div>`);
const gs2 = det2.querySelector('.gs'), gd2 = det2.querySelector('.gd'), cmp2 = det2.querySelector('.cmp'), enq2 = det2.querySelector('.enq'), ok2 = det2.querySelector('.ok');
gd2.innerHTML = [0, 1, 2].map(() => `<span style="width:14px;height:14px;border-radius:7px;background:#fff;opacity:.6;display:block"></span>`).join(''); const gdots = [...gd2.children];
const CH2 = [[13.84, '🏘️ Explore listings', 40, 520], [15.52, '💰 Check prices', 760, 640], [16.74, '📷 View photos', 40, 860], [17.6, '⚖️ Compare details', 740, 1080], [19.38, '✉️ Enquire', 60, 1260]];
const ch2 = CH2.map(([ts, s, x, y]) => E(S2, { left: x + 'px', top: y + 'px', padding: '16px 24px', borderRadius: '24px', background: '#FFFDF8', boxShadow: '0 14px 34px rgba(28,23,38,0.15), 0 0 0 2px #E2D8C6', fontSize: '28px', fontWeight: 800, zIndex: 8, whiteSpace: 'nowrap' }, s));

// ===================== S3: what HeliosLabs builds =====================
const lgw3 = E(S3, { left: '485px', top: '345px', width: '110px', height: '110px' }); const lg3 = logoSVG(110); lgw3.appendChild(lg3);
const s3a = HL(S3, 190, 52, 'At <span class="pur">HeliosLabs</span> we build');
const s3b = HL(S3, 260, 44, 'real estate websites with…', MUT);
const RF = [[25.08, '🏘️', 'Property listings', 'Every project, always up to date'], [26.18, '🔎', 'Search filters', 'BHK · budget · location'], [27.36, '📄', 'Detailed property pages', 'Photos, specs, amenities, map'], [29.22, '✉️', 'Enquiry forms', 'Leads straight to your team']];
const rf3 = RF.map(([ts, e, n, d], k) => E(S3, { left: '120px', top: (480 + k * 240) + 'px', width: '840px', height: '210px' }, `<div style="position:absolute;left:28px;top:30px;width:150px;height:150px;border-radius:40px;background:${['#E4EEF7', '#FFF4D6', '#EFE7FD', '#E3F6EA'][k]};font-size:84px;display:grid;place-items:center">${e}</div><div style="position:absolute;left:210px;top:46px;font-size:46px;font-weight:900">${n}</div><div style="position:absolute;left:210px;top:114px;font-size:28px;color:${MUT};font-weight:600">${d}</div>`, 'card'));
const flt3 = E(rf3[1], { left: '600px', top: '40px', width: '220px', display: 'flex', flexDirection: 'column', gap: '8px' }, ['2–3 BHK', '₹50L–1.5Cr', 'Baner'].map(s => `<span style="padding:6px 12px;border-radius:12px;background:${NAVY};color:#fff;font-size:20px;font-weight:800;text-align:center">${s}</span>`).join(''));

// ===================== S4: buyers explore · team focuses =====================
const s4a = HL(S4, 190, 52, 'Buyers explore <span style="color:#16324F">online</span>…');
const s4b = HL(S4, 270, 52, 'your team gets <span class="pur">serious enquiries</span> ⭐');
const buy4 = E(S4, { left: '90px', top: '420px', width: '900px', height: '420px' }, `<div style="position:absolute;left:34px;top:28px;font-size:34px;font-weight:900">🌐 Buyers browsing 24/7</div><div class="bv" style="position:absolute;left:34px;top:100px;width:832px;height:290px;overflow:hidden"></div>`, 'card');
const bv4 = buy4.querySelector('.bv');
const mini4 = PROPS.concat(PROPS).map((p, k) => E(bv4, { top: '20px', width: '220px', height: '250px', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 0 0 2px #E2D8C6', background: '#fff' }, propCard(k % 6, 220, 250)));
const inbox4 = E(S4, { left: '90px', top: '880px', width: '900px', height: '560px' }, `<div style="position:absolute;left:34px;top:28px;font-size:34px;font-weight:900">📥 Team inbox <span style="font-size:24px;color:${MUT};font-weight:700">· enquiries</span></div><div class="il" style="position:absolute;left:34px;top:100px;width:832px;height:440px"></div>`, 'card');
const il4 = inbox4.querySelector('.il');
const LEADS = [['Rohit K.', '3 BHK Villa · site visit Sat', true], ['Ananya P.', '2 BHK Wakad · loan ready', true], ['Vikram S.', '4 BHK Aundh · budget ₹2Cr', true]];
const leads4 = LEADS.map(([n, d], k) => E(il4, { left: '0px', top: (k * 140) + 'px', width: '832px', height: '120px', borderRadius: '22px', background: '#F6F8FB', boxShadow: '0 0 0 2px #E2D8C6' }, `<div style="position:absolute;left:20px;top:20px;width:80px;height:80px;border-radius:40px;background:#E4EEF7;font-size:40px;display:grid;place-items:center">${['👨', '👩', '🧔'][k]}</div><div style="position:absolute;left:124px;top:22px;font-size:30px;font-weight:900">${n}</div><div style="position:absolute;left:124px;top:66px;font-size:24px;color:${MUT};font-weight:700">${d}</div><div style="position:absolute;right:20px;top:34px;padding:10px 18px;border-radius:18px;background:#FFF4D6;color:#8A6A00;font-size:22px;font-weight:900">⭐ Serious</div>`));

// ===================== S5: online presence → CTA =====================
const s5a = HL(S5, 190, 50, 'Give your properties the');
const s5b = HL(S5, 260, 50, '<span style="color:#16324F">online presence</span> they deserve ✨');
const hero5 = E(S5, { left: '240px', top: '400px', width: '600px', height: '520px', overflow: 'hidden' }, propCard(0, 600, 520), 'card');
const badge5 = E(S5, { left: '640px', top: '380px', padding: '16px 26px', borderRadius: '30px', background: GOLD, color: '#fff', fontSize: '30px', fontWeight: 900, zIndex: 4, boxShadow: '0 16px 30px rgba(201,162,39,0.45)', whiteSpace: 'nowrap' }, '🌐 Listed online');
const endL = E(S5, { left: '425px', top: '980px', width: '230px', height: '230px' }, logoImg(230));
const s5c = HL(S5, 1250, 54, 'Build your <span class="pur">real estate website</span>');
const s5d = HL(S5, 1330, 54, 'with HeliosLabs 🏡');

const SUBS = [
  [0.0, 4.9, 'Still sending property photos and details individually to every potential buyer?'],
  [4.9, 8.5, 'You’re making property discovery harder than it needs to be.'],
  [8.6, 12.5, 'Imagine having all your properties listed in one place.'],
  [12.6, 21.2, 'Customers can explore available properties, check prices, view photos, compare details and enquire about the ones they like.'],
  [21.3, 29.8, 'At HeliosLabs, we build real estate websites with property listings, search filters, detailed property pages and enquiry forms.'],
  [29.9, 35.9, 'So buyers can explore properties online, while your team can focus on serious enquiries.'],
  [36.0, 39.7, 'Give your properties the online presence they deserve.'],
  [39.8, 44.6, 'Build your real estate website with HeliosLabs.'],
];
const subBox = document.querySelector('#sub span');
window.seek = function (t) {
  // card-swipe: the outgoing scene flies off to the left with a tilt (0.55 s), revealing the next scene beneath
  let prevK = -1, p = 0; SC.slice(1).forEach((c, i) => { if (t >= c && t < c + 0.55) { prevK = i; p = inout(clamp((t - c) / 0.55)); } });
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; const on = (t >= s && t < next) || k === prevK; S.style.display = on ? 'block' : 'none'; S.style.zIndex = k === prevK ? 150 : 1 + k;
    if (k === prevK) { S.style.transformOrigin = '50% 120%'; S.style.transform = `translateX(${-p * 1300}px) rotate(${-p * 14}deg)`; S.style.boxShadow = `0 40px 80px rgba(28,23,38,${0.35 * (1 - p)})`; S.style.borderRadius = (p * 60) + 'px'; }
    else { S.style.transform = 'none'; S.style.boxShadow = 'none'; S.style.borderRadius = '0'; } });
  // ---- S0
  slideUp(s0a, t, 0.05); slideUp(s0b, t, 2.0);
  { chats.forEach((c, k) => fadeUp(c, t, 0.15 + k * 0.12, 1e9, 400)); photos.forEach((ph, i) => pop(ph, t, SENDS[i]));
    q0.forEach((q, k) => pop(q, t, 4.6 + k * 0.25, 1e9, `rotate(${(k - 1) * 4}deg)`)); pop(hard0, t, 6.4, 1e9, `rotate(-3deg) scale(${bump(t, 6.4, 0.4, 0.08)})`);
    chats.forEach(c => c.style.filter = t > 6.4 ? `blur(${3 * ramp(t, 6.4, 0.4)}px)` : 'none'); }
  // ---- S1
  slideUp(s1a, t, 8.8); slideUp(s1b, t, 10.6);
  { pop(site1, t, 8.65); const g = ramp(t, 10.9, 0.9);
    cards1.forEach((c, k) => { const sx = [-100, 900, 20, 820, 380, 500][k], sy = [500, 450, 1250, 1200, 1400, 340][k], sr = [-16, 14, 10, -12, 7, -8][k];
      const tx = 120 + (k % 3) * 290, ty = 540 + Math.floor(k / 3) * 420; c.style.left = lerp(sx, tx, g) + 'px'; c.style.top = lerp(sy, ty, g) + 'px';
      c.style.transform = `rotate(${sr * (1 - g)}deg) scale(${clamp(sp(t, 9.0 + k * 0.1))})`; c.style.visibility = t < 9.0 + k * 0.1 ? 'hidden' : 'visible'; }); }
  // ---- S2
  slideUp(s2a, t, 12.8); slideUp(s2b, t, 17.5);
  { fadeUp(ph2, t, 12.7, 1e9, 900); lc2.forEach((c, k) => c.style.transform = `scale(${t > 13.84 + k * 0.12 ? bump(t, 13.84 + k * 0.12, 0.35, 0.05) : 1})`);
    pr2.forEach((p2, k) => { p2.style.background = t > 15.5 && t < 16.4 ? '#FFF4D6' : 'transparent'; p2.style.transform = `scale(${t > 15.52 + k * 0.1 ? bump(t, 15.52 + k * 0.1, 0.35, 0.2) : 1})`; });
    const d = ramp(t, 16.3, 0.45); det2.style.transform = `translateX(${(1 - d) * 620}px)`; det2.style.visibility = t > 16.25 ? 'visible' : 'hidden';
    const gi = t < 16.9 ? 0 : t < 17.3 ? lerp(0, 1, ramp(t, 16.9, 0.3)) : lerp(1, 2, ramp(t, 17.3, 0.3)); gs2.style.transform = `translateX(${-gi * 600}px)`; gdots.forEach((g, k) => g.style.opacity = Math.round(gi) === k ? 1 : 0.5);
    cmp2.style.boxShadow = t > 17.6 && t < 19.0 ? `0 0 0 4px ${GOLD}` : '0 0 0 2px #E2D8C6'; enq2.style.transform = `scale(${press(t, 19.38)})`; enq2.style.background = t > 19.38 ? INK : NAVY; pop(ok2, t, 19.7);
    ch2.forEach((c, k) => pop(c, t, CH2[k][0], 1e9, `translateY(${Math.sin(t * 2 + k) * 6}px)`)); }
  // ---- S3
  slideUp(s3a, t, 21.5); slideUp(s3b, t, 22.8); animLogo(lg3, t, 21.6);
  { rf3.forEach((c, k) => fadeUp(c, t, RF[k][0] - 0.1, 1e9, 120)); flt3.style.opacity = ramp(t, 26.5, 0.4); }
  // ---- S4
  slideUp(s4a, t, 30.1); slideUp(s4b, t, 33.0);
  { pop(buy4, t, 30.2); mini4.forEach((m, k) => { const x = ((k * 240 - (t - 30) * 140) % (12 * 240) + 12 * 240) % (12 * 240) - 240; m.style.left = x + 'px'; });
    pop(inbox4, t, 33.0); leads4.forEach((l, k) => fadeUp(l, t, 33.4 + k * 0.35, 1e9, 40)); }
  // ---- S5
  slideUp(s5a, t, 36.2); slideUp(s5b, t, 37.0);
  { pop(hero5, t, 36.2); pop(badge5, t, 38.4, 1e9, `rotate(6deg) scale(${bump(t, 38.4, 0.4, 0.12)})`); hero5.style.boxShadow = t > 38.4 ? `0 30px 70px rgba(28,23,38,0.12), 0 0 0 ${4 + 3 * Math.sin(t * 5)}px ${GOLD}` : '';
    pop(endL, t, 39.9, 1e9, `rotate(${(1 - clamp(sp(t, 39.9))) * -12}deg)`); slideUp(s5c, t, 40.1); slideUp(s5d, t, 41.5); }
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p2 = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p2) * 50}% 0 ${(1 - p2) * 50}%)`; }
};
window.DURATION = 44.6;
window.seek(0);
</script>
</body>
</html>
