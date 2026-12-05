// =====================================================================================
// SF10 · "Give them a place to shop" — stitch-seam wipe transitions + thread-reveal headlines
// =====================================================================================
const AMB = '#E8A33D', WHT = '#FFFDF8', LIN = '#E2D8C6', MINT = '#7CE0A3';
// ---------- thread reveal headline: text wipes in L→R while a dashed stitch sews underneath ----------
function TH(p, y, size, html, color = INK) { const e = E(p, { top: y + 'px', fontSize: size + 'px', color }, `<span class="tx" style="position:relative;display:inline-block">${html}<i class="st" style="position:absolute;left:0;bottom:-0.06em;height:${Math.max(5, size * 0.07)}px;width:0;border-radius:3px;background:repeating-linear-gradient(90deg,${PUR} 0 ${size * 0.22}px,transparent ${size * 0.22}px ${size * 0.34}px);display:block"></i></span>`, 'hd'); e.tx = e.querySelector('.tx'); e.st = e.querySelector('.st'); return e; }
function thread(e, t, a, b = 1e9) { const p = ramp(t, a, 0.55), q = clamp((t - b) / 0.25); e.style.visibility = t < a || q >= 1 ? 'hidden' : 'visible'; e.style.opacity = 1 - q;
  e.tx.style.clipPath = `inset(-20% ${(1 - p) * 100}% -20% 0)`; e.tx.style.transform = `translateY(${(1 - expo(t, a, 0.6)) * 26}px)`;
  const u = ramp(t, a + 0.1, 0.6); e.st.style.width = (u * 100) + '%'; e.st.style.opacity = 1 - 0.55 * ramp(t, a + 0.9, 0.5); }
// ---------- iPhone screen (UI only) ----------
const sicons = (c = INK) => `<svg width="80" height="22" viewBox="0 0 96 26"><rect x="0" y="16" width="6" height="8" rx="2" fill="${c}"/><rect x="9" y="11" width="6" height="13" rx="2" fill="${c}"/><rect x="18" y="6" width="6" height="18" rx="2" fill="${c}"/><rect x="27" y="1" width="6" height="23" rx="2" fill="${c}"/><path d="M50 6c4.6 0 8.6 1.8 11.6 4.6l2.1-2.1C60 4.9 55.3 3 50 3s-10 1.9-13.7 5.5l2.1 2.1C41.4 7.8 45.4 6 50 6z" fill="${c}"/><path d="M50 12.3c2.8 0 5.4 1.1 7.3 2.9l2.1-2.1C56.9 10.7 53.6 9.3 50 9.3s-6.9 1.4-9.4 3.8l2.1 2.1c1.9-1.8 4.5-2.9 7.3-2.9z" fill="${c}"/><path d="M50 18.4c1 0 2 .4 2.8 1L50 22.4l-2.8-3c.8-.6 1.8-1 2.8-1z" fill="${c}"/><rect x="68.5" y="5.5" width="23" height="14" rx="4" fill="none" stroke="${c}" stroke-opacity=".4"/><rect x="70.5" y="7.5" width="19" height="10" rx="2.5" fill="${c}"/></svg>`;
function iphone(p, x, y, w, h) { const e = E(p, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: (w * 0.15) + 'px', background: '#fff', overflow: 'hidden', boxShadow: '0 50px 90px -30px rgba(28,23,38,0.45), 0 0 0 2px #E2D8C6' }, `
  <div class="scr" style="position:absolute;left:0;top:${w * 0.13}px;width:${w}px;height:${h - w * 0.13}px;overflow:hidden"></div>
  <div style="position:absolute;left:0;top:0;width:${w}px;height:${w * 0.13}px;background:#fff"></div>
  <div style="position:absolute;left:${w * 0.13}px;top:${w * 0.045}px;font-size:${w * 0.045}px;font-weight:700">9:41</div>
  <div style="position:absolute;left:${w * 0.345}px;top:${w * 0.025}px;width:${w * 0.31}px;height:${w * 0.09}px;border-radius:${w * 0.05}px;background:#000"></div>
  <div style="position:absolute;right:${w * 0.07}px;top:${w * 0.05}px">${sicons()}</div>
  <div style="position:absolute;left:${w * 0.035}px;right:${w * 0.035}px;bottom:${w * 0.07}px;height:${w * 0.12}px;display:flex;gap:${w * 0.02}px;align-items:center;z-index:5">
    <div style="width:${w * 0.12}px;height:${w * 0.12}px;border-radius:50%;background:rgba(250,250,252,.9);box-shadow:0 4px 14px rgba(0,0,0,.18);display:grid;place-items:center;font-size:${w * 0.06}px">‹</div>
    <div class="url" style="flex:1;height:${w * 0.12}px;border-radius:${w * 0.06}px;background:rgba(250,250,252,.92);box-shadow:0 4px 14px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;font-size:${w * 0.036}px;font-weight:600">🔒 ruhaani.in</div>
    <div style="width:${w * 0.12}px;height:${w * 0.12}px;border-radius:50%;background:rgba(250,250,252,.9);box-shadow:0 4px 14px rgba(0,0,0,.18);display:grid;place-items:center;font-size:${w * 0.045}px;font-weight:800">···</div></div>
  <div style="position:absolute;left:${w * 0.33}px;bottom:${w * 0.02}px;width:${w * 0.34}px;height:${w * 0.012}px;border-radius:4px;background:#000;z-index:6"></div>`); e.scr = e.querySelector('.scr'); return e; }

// ---------- stitch-seam wipe ----------
const CUTS = [8.5, 18.9, 28.7, 38.3, 49.7, 54.1, 66.0, 70.9];
const scenes = [];
function S(a, b) { const e = E(stage, {}, '', 'scene'); e.a = a; e.b = b; scenes.push(e); return e; }
const seam = E(document.body, { left: '0px', top: '0px', width: '1080px', height: '1920px', zIndex: 590, pointerEvents: 'none' }, `<svg width="1080" height="1920"><path class="sh" fill="rgba(28,23,38,0.12)"/><path class="ln" fill="none" stroke="${PUR}" stroke-width="7" stroke-dasharray="26 16" stroke-linecap="round"/></svg>`);
const seamSh = seam.querySelector('.sh'), seamLn = seam.querySelector('.ln');
const wave = (yb, ph, amp = 34) => { let d = ''; for (let x = 0; x <= 1080; x += 30) d += (x ? ' L' : 'M') + x + ' ' + (yb + amp * Math.sin(x / 120 + ph)).toFixed(1); return d; };
const TAPS = [[45.66, 380, 1040], [47.62, 540, 1300], [71.9, 900, 1270]];
const touch = E(document.body, { width: '70px', height: '70px', margin: '-35px 0 0 -35px', borderRadius: '35px', background: 'rgba(28,23,38,0.30)', boxShadow: '0 0 0 5px rgba(255,253,248,0.95), 0 8px 20px rgba(28,23,38,0.25)', zIndex: 650 });
const ripple = E(document.body, { width: '70px', height: '70px', margin: '-35px 0 0 -35px', borderRadius: '50%', border: '5px solid #5A17E6', zIndex: 649 });
const heartSVG = (s, c = RED) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="${c}"/></svg>`;
const PRICES = ['₹1,899', '₹2,499', '₹1,299', '₹1,699', '₹2,999', '₹1,499'];
const NAMES = ['Mustard Block Kurti', 'Indigo Dot Kurti', 'Rose Chikan Kurti', 'Sage Stripe Kurti', 'Maroon Festive Kurti', 'Ivory Chikan Kurti'];

// ===== S0 brand + Instagram =====
const S0 = S(0, 8.5);
const s0a = TH(S0, 200, 70, 'Imagine karo…', MUT);
const s0b = TH(S0, 290, 60, 'aapne ek <span class="pur">clothing brand</span> start kiya');
const tag0 = E(S0, { left: '390px', top: '430px', width: '300px', height: '420px', transformOrigin: '150px 0px', zIndex: 4 }, `<svg width="300" height="420" viewBox="0 0 300 420"><path d="M150 0 C150 40 150 60 150 80" stroke="${INK}" stroke-width="4"/><path d="M60 110 L150 80 L240 110 L240 400 Q240 415 225 415 L75 415 Q60 415 60 400 Z" fill="${PUR}"/><circle cx="150" cy="122" r="14" fill="#F3ECDF"/>
  <text x="150" y="250" text-anchor="middle" font-family="Inter" font-size="31" font-weight="900" fill="#fff" letter-spacing="2">RUHAANI</text><text x="150" y="292" text-anchor="middle" font-family="Inter" font-size="20" font-weight="600" fill="rgba(255,255,255,.75)" letter-spacing="3">ETHNIC WEAR</text><path d="M95 330 H205" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-dasharray="10 8"/></svg>`);
const ig = E(S0, { left: '150px', top: '440px', width: '780px', height: '1060px', overflow: 'hidden' }, `
  <div style="position:absolute;left:40px;top:40px;width:150px;height:150px;border-radius:75px;background:conic-gradient(#F58529,#DD2A7B,#8134AF,#F58529);padding:6px;box-sizing:border-box"><div style="width:100%;height:100%;border-radius:50%;background:${PUR};border:5px solid #fff;box-sizing:border-box;color:#fff;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center">R</div></div>
  <div style="position:absolute;left:220px;top:52px;font-size:36px;font-weight:800">ruhaani_official</div>
  <div style="position:absolute;left:220px;top:110px;display:flex;gap:44px;font-size:24px;color:${MUT};font-weight:600">${['Posts', 'Followers', 'Following'].map((l, i) => `<div style="text-align:center"><div class="${['np', 'nf', 'ng'][i]}" style="font-size:34px;font-weight:900;color:${INK}">${['6', '0', '180'][i]}</div>${l}</div>`).join('')}</div>
  <div style="position:absolute;left:40px;top:220px;width:700px;height:72px;border-radius:18px;background:#EFE9DE;font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center">Following ✓</div>
  <div class="gr" style="position:absolute;left:40px;top:320px;width:700px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[0, 1, 2, 3, 4, 5].map(i => `<div class="po" style="height:300px;border-radius:12px;background:${BGS[i]};display:flex;align-items:center;justify-content:center;position:relative">${thumb(i, 260)}<div class="hl" style="position:absolute;left:12px;bottom:10px;display:flex;align-items:center;gap:6px;font-size:22px;font-weight:800;color:${INK}">${heartSVG(26)}${[312, 486, 274, 391, 558, 233][i]}</div></div>`).join('')}</div>`, 'card');
const igPo = [...ig.querySelectorAll('.po')], igNf = ig.querySelector('.nf');
const hearts0 = Array.from({ length: 9 }, (_, k) => E(S0, { left: (700 + (k % 3) * 70) + 'px', top: '600px', zIndex: 6 }, heartSVG(56 + (k % 3) * 10)));

// ===== S1 DM: "can I see your complete collection?" =====
const S1 = S(8.5, 18.9);
const s1a = TH(S1, 200, 66, 'Customer poochta hai…', MUT);
const s1b = TH(S1, 290, 70, 'har baar <span class="red">individually</span> bhejo 😮‍💨');
const dm = E(S1, { left: '120px', top: '420px', width: '840px', height: '1080px', overflow: 'hidden' }, `
  <div style="position:absolute;left:0;top:0;width:840px;height:110px;border-bottom:2px solid ${LIN};display:flex;align-items:center;gap:18px;padding-left:34px;box-sizing:border-box"><div style="width:64px;height:64px;border-radius:32px;background:#F1D9C7;font-size:34px;display:grid;place-items:center">🙋‍♀️</div><div><div style="font-size:30px;font-weight:800">priya.sharma</div><div style="font-size:20px;color:${MUT}">Direct message</div></div></div>
  <div class="cv" style="position:absolute;left:0;top:110px;width:840px;height:970px;overflow:hidden"><div class="ct" style="position:absolute;left:0;top:0;width:840px"></div></div>`, 'card');
const dmCt = dm.querySelector('.ct');
const qB = E(dmCt, { left: '34px', top: '40px', maxWidth: '560px', padding: '26px 30px', borderRadius: '30px 30px 30px 8px', background: '#EFE9DE', fontSize: '36px', fontWeight: 700, lineHeight: 1.3 }, 'Can I see your complete collection? 👀');
const SENT = Array.from({ length: 9 }, (_, k) => 13.3 + k * 0.55);
const sentB = SENT.map((ts, k) => E(dmCt, { right: '34px', top: (200 + k * 250) + 'px', width: '470px', height: '220px', borderRadius: '30px 30px 8px 30px', background: PUR, color: '#fff', overflow: 'hidden' }, `<div style="position:absolute;left:14px;top:14px;width:190px;height:192px;border-radius:20px;background:${BGS[k % 6]};display:flex;align-items:center;justify-content:center">${thumb(k, 170)}</div>
  <div style="position:absolute;left:224px;top:36px;font-size:28px;font-weight:800">${PRICES[k % 6]}</div><div style="position:absolute;left:224px;top:82px;width:230px;font-size:22px;line-height:1.35;opacity:.85">${NAMES[k % 6]}<br>Sizes: S · M · L</div>`));
const sentC = E(S1, { left: '640px', top: '446px', padding: '14px 24px', borderRadius: '24px', background: INK, color: '#fff', fontSize: '28px', fontWeight: 800, zIndex: 5, whiteSpace: 'nowrap' }, '');
const typing1 = E(dmCt, { left: '34px', width: '130px', height: '70px', borderRadius: '35px', background: '#EFE9DE', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }, [0, 1, 2].map(() => `<div style="width:14px;height:14px;border-radius:7px;background:${MUT}"></div>`).join(''));

// ===== S2 chaos: wait · size? · disappear =====
const S2 = S(18.9, 28.7);
const s2a = TH(S2, 200, 66, 'Phir shuru hota hai…', MUT);
const s2b = TH(S2, 290, 74, '<span class="red">Order lost.</span> 💔');
const PAIN = [[19.0, '⏳', 'Reply ka wait', 'Seen 2h ago'], [21.4, '📏', 'Size available?', ''], [24.14, '💬', 'Order confirm se pehle…', '']];
const pains = PAIN.map(([ts, e, n, s], k) => E(S2, { left: '120px', top: (420 + k * 345) + 'px', width: '840px', height: '310px', overflow: 'hidden' }, `<div style="position:absolute;left:34px;top:30px;width:86px;height:86px;border-radius:24px;background:${['#FFF1D6', '#EFE7FD', '#FDE8E8'][k]};font-size:50px;display:grid;place-items:center">${e}</div>
  <div style="position:absolute;left:146px;top:36px;font-size:40px;font-weight:900">${n}</div><div class="sb" style="position:absolute;left:146px;top:90px;font-size:26px;color:${MUT};font-weight:600">${s}</div><div class="bd" style="position:absolute;left:34px;top:150px;width:772px;height:140px"></div>`, 'card'));
const p0b = pains[0].querySelector('.bd'), p1b = pains[1].querySelector('.bd'), p2b = pains[2].querySelector('.bd');
const clock2 = E(p0b, { left: '0px', top: '6px', display: 'flex', alignItems: 'center', gap: '18px', fontSize: '30px', fontWeight: 700, color: MUT }, `<svg width="110" height="110" viewBox="0 0 110 110"><circle cx="55" cy="55" r="48" fill="#FFF1D6" stroke="${AMB}" stroke-width="6"/><line class="hh" x1="55" y1="55" x2="55" y2="22" stroke="${INK}" stroke-width="6" stroke-linecap="round" style="transform-origin:55px 55px"/><circle cx="55" cy="55" r="6" fill="${INK}"/></svg><span>Customer is still waiting…</span>`);
const clkH = clock2.querySelector('.hh');
const sizeQ = Array.from({ length: 5 }, (_, k) => E(p1b, { left: (k * 150) + 'px', top: ((k % 2) * 56) + 'px', padding: '14px 20px', borderRadius: '24px 24px 24px 6px', background: '#EFE9DE', fontSize: '26px', fontWeight: 800, whiteSpace: 'nowrap' }, ['Size M?', 'L hai?', 'M available?', 'XL? 🙏', 'Size??'][k]));
const conv = Array.from({ length: 4 }, (_, k) => E(p2b, { left: (k % 2 ? 330 : 0) + 'px', top: (k > 1 ? 70 : 0) + 'px', padding: '14px 22px', borderRadius: '24px', background: k % 2 ? PUR : '#EFE9DE', color: k % 2 ? '#fff' : INK, fontSize: '26px', fontWeight: 700, whiteSpace: 'nowrap' }, ['M size please', 'Sure! ₹1,899', 'Address bhejun?', 'UPI kar du?'][k]));
const dust = Array.from({ length: 36 }, (_, k) => E(p2b, { left: (60 + (k * 97) % 640) + 'px', top: (10 + (k * 53) % 110) + 'px', width: '12px', height: '12px', borderRadius: '6px', background: k % 2 ? PUR : '#CFC6B8' }));
const lost2 = E(pains[2], { left: '470px', top: '160px', padding: '16px 30px', borderRadius: '16px', border: `6px solid ${RED}`, color: RED, fontSize: '40px', fontWeight: 900, letterSpacing: '0.05em', background: 'rgba(255,253,248,0.9)' }, 'LOST SALE ✕');

// ===== S3 problem reframe =====
const S3 = S(28.7, 38.3);
const s3a = TH(S3, 200, 66, 'Problem products mein <span class="pur">nahi</span> thi ✓');
const s3b = TH(S3, 290, 66, 'Missing tha: <span class="red">shopping experience</span>');
const prod3 = [0, 1, 2].map(k => E(S3, { left: (100 + k * 300) + 'px', top: '440px', width: '280px', height: '400px' }, `<div style="position:absolute;left:14px;top:14px;width:252px;height:252px;border-radius:20px;background:${BGS[k]};display:flex;align-items:center;justify-content:center">${thumb(k, 230)}</div>
  <div style="position:absolute;left:20px;top:282px;font-size:30px;font-weight:900">${PRICES[k]}</div><div style="position:absolute;left:20px;top:330px;display:flex;align-items:center;gap:8px;font-size:22px;font-weight:800;color:${GRN}"><span class="ck" style="width:32px;height:32px;font-size:18px;background:${GRN}">✓</span>${['Beautiful', 'Great price', 'Loved'][k]}</div>`, 'card'));
const SLOT = ['🔎 Browse', '👗 Select', '🛒 Order'];
const slots3 = SLOT.map((n, k) => E(S3, { left: (100 + k * 300) + 'px', top: '960px', width: '280px', height: '230px', borderRadius: '30px', border: `5px dashed ${RED}`, background: 'rgba(229,53,79,0.05)', boxSizing: 'border-box' }, `<div style="position:absolute;left:0;width:270px;top:40px;text-align:center;font-size:76px;color:${RED};font-weight:900">?</div><div style="position:absolute;left:0;width:270px;top:150px;text-align:center;font-size:30px;font-weight:800;color:${RED}">${n}</div>`));
const arr3 = [0, 1].map(k => E(S3, { left: (372 + k * 300) + 'px', top: '1050px', fontSize: '40px', color: RED, fontWeight: 900 }, '→'));
const miss3 = E(S3, { left: '200px', top: '1280px', width: '680px', height: '110px', borderRadius: '55px', background: INK, color: '#fff', fontSize: '36px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }, '✕ No simple shopping experience');

// ===== S4 the website =====
const S4 = S(38.3, 49.7);
const s4a = TH(S4, 200, 66, 'Ab imagine karo…', MUT);
const s4b = TH(S4, 290, 72, 'brand ki <span class="pur">apni website</span> 🛍️');
const ph4 = iphone(S4, 270, 420, 540, 1080);
ph4.scr.innerHTML = `<div class="home" style="position:absolute;left:0;top:0;width:540px">
    <div style="height:90px;background:${PUR};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:32px;font-weight:900;letter-spacing:.12em">RUHAANI<span style="margin-left:auto;font-size:30px;letter-spacing:0">🛍️</span></div>
    <div style="margin:20px;height:200px;border-radius:24px;background:linear-gradient(120deg,#F7E7C4,#F1DCD7);position:relative;overflow:hidden"><div style="position:absolute;left:24px;top:34px;font-size:34px;font-weight:900;line-height:1.1">New Festive<br>Collection</div><div style="position:absolute;left:24px;top:132px;padding:10px 20px;border-radius:20px;background:${INK};color:#fff;font-size:20px;font-weight:800">Shop now →</div><div style="position:absolute;right:10px;top:8px">${thumb(4, 200)}</div></div>
    <div style="padding:0 20px;font-size:28px;font-weight:900">All Kurtis <span style="color:${MUT};font-weight:600;font-size:22px">· 48 products</span></div>
    <div style="margin:14px 20px;display:grid;grid-template-columns:1fr 1fr;gap:14px">${Array.from({ length: 10 }, (_, i) => `<div class="pt" style="height:330px;border-radius:20px;background:#fff;box-shadow:0 0 0 2px ${LIN};overflow:hidden;position:relative"><div style="height:220px;background:${BGS[i % 6]};display:flex;align-items:center;justify-content:center">${thumb(i, 190)}</div><div style="padding:12px 14px;font-size:20px;font-weight:700">${NAMES[i % 6]}</div><div style="padding:0 14px;font-size:22px;font-weight:900;color:${PUR}">${PRICES[i % 6]}</div></div>`).join('')}</div></div>
  <div class="pdp" style="position:absolute;left:0;top:0;width:540px;height:960px;background:#fff">
    <div style="height:90px;background:${PUR};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:30px;font-weight:800">‹ &nbsp;Mustard Block Kurti</div>
    <div style="margin:20px;height:400px;border-radius:24px;background:${BGS[0]};display:flex;align-items:center;justify-content:center">${thumb(0, 360)}</div>
    <div style="padding:0 24px;font-size:34px;font-weight:900">Mustard Block Kurti</div><div style="padding:6px 24px;font-size:32px;font-weight:900;color:${PUR}">₹1,899 <span style="font-size:20px;color:${GRN};font-weight:800">· In stock</span></div>
    <div style="padding:10px 24px;font-size:22px;color:${MUT};line-height:1.4">Pure cotton · hand block print · regular fit</div>
    <div style="padding:6px 24px;display:flex;gap:12px">${['S', 'M', 'L', 'XL'].map(s => `<div class="sz" style="width:72px;height:64px;border-radius:16px;box-shadow:0 0 0 2px ${LIN};display:grid;place-items:center;font-size:26px;font-weight:800">${s}</div>`).join('')}</div>
    <div class="ob" style="margin:24px;height:84px;border-radius:24px;background:${PUR};color:#fff;font-size:30px;font-weight:800;display:flex;align-items:center;justify-content:center">Order now →</div></div>
  <div class="toast" style="position:absolute;left:30px;right:30px;top:360px;height:240px;border-radius:30px;background:${WHT};box-shadow:0 30px 60px rgba(28,23,38,0.3);text-align:center;z-index:4"><div style="margin:30px auto 0;width:90px;height:90px;border-radius:45px;background:${GRN};color:#fff;font-size:54px;font-weight:900;display:grid;place-items:center">✓</div><div style="margin-top:16px;font-size:34px;font-weight:900">Order placed!</div><div style="font-size:22px;color:${MUT};font-weight:600">#RH1042 · ₹1,899</div></div>`;
const ph4Home = ph4.scr.querySelector('.home'), ph4Pdp = ph4.scr.querySelector('.pdp'), ph4Sz = [...ph4.scr.querySelectorAll('.sz')], ph4Ob = ph4.scr.querySelector('.ob'), ph4Toast = ph4.scr.querySelector('.toast'), ph4Pt = ph4.scr.querySelector('.pt');
const CH4 = [[42.9, '🛍️ Complete collection', 40, 760], [45.9, '📋 Product details', 700, 640], [48.2, '⚡ Direct order', 720, 1160]];
const ch4 = CH4.map(([ts, s, x, y]) => E(S4, { left: x + 'px', top: y + 'px', zIndex: 8 }, s, 'chip'));
const conf4 = Array.from({ length: 26 }, (_, k) => E(S4, { width: '16px', height: '26px', borderRadius: '4px', background: [PUR, AMB, GRN, RED, '#3B82F6'][k % 5], zIndex: 9 }));

// ===== S5 one dashboard =====
const S5 = S(49.7, 54.1);
const s5a = TH(S5, 200, 66, 'Aur aap sab kuch');
const s5b = TH(S5, 290, 72, '<span class="pur">ek jagah</span> manage karo');
const dash = E(S5, { left: '90px', top: '440px', width: '900px', height: '1020px', overflow: 'hidden' }, `
  <div style="height:100px;background:${INK};color:#fff;display:flex;align-items:center;padding:0 34px;font-size:30px;font-weight:800;gap:14px"><span style="width:52px;height:52px;display:inline-block">${LG(52)}</span>Store dashboard<span style="margin-left:auto;font-size:22px;opacity:.7">ruhaani.in</span></div>
  <div style="display:flex;gap:18px;padding:30px 34px">${[['👗', 'Products', '48', 'np'], ['📦', 'Orders today', '12', 'no'], ['💰', 'Revenue', '₹48,600', 'nr']].map(([e, l, v, c]) => `<div class="kp" style="flex:1;height:170px;border-radius:24px;background:#F6F1E8;padding:22px;box-sizing:border-box"><div style="font-size:24px;font-weight:700;color:${MUT}">${e} ${l}</div><div class="${c}" style="font-size:48px;font-weight:900;margin-top:16px">${v}</div></div>`).join('')}</div>
  <div style="padding:0 34px;font-size:28px;font-weight:900">Recent orders</div>
  <div class="ol" style="position:relative;margin:16px 34px;height:620px"></div>`, 'card');
const dKp = [...dash.querySelectorAll('.kp')], dOl = dash.querySelector('.ol');
const ORD = [['#RH1042', 'Mustard Block Kurti · M', '₹1,899', 'Paid'], ['#RH1041', 'Rose Chikan Kurti · L', '₹1,299', 'Shipped'], ['#RH1040', 'Indigo Dot Kurti · S', '₹2,499', 'Paid'], ['#RH1039', 'Sage Stripe Kurti · M', '₹1,699', 'Delivered']];
const ords = ORD.map(([id, n, p, st], k) => E(dOl, { left: '0px', top: (k * 150) + 'px', width: '832px', height: '130px', borderRadius: '22px', background: '#fff', boxShadow: `0 0 0 2px ${LIN}` }, `<div style="position:absolute;left:18px;top:15px;width:100px;height:100px;border-radius:18px;background:${BGS[k]};display:flex;align-items:center;justify-content:center;overflow:hidden">${thumb([0, 2, 1, 3][k], 90)}</div>
  <div style="position:absolute;left:140px;top:24px;font-size:28px;font-weight:900">${id} <span style="font-weight:700;color:${MUT};font-size:24px">· ${n}</span></div><div style="position:absolute;left:140px;top:72px;font-size:28px;font-weight:900;color:${PUR}">${p}</div>
  <div style="position:absolute;right:20px;top:40px;padding:10px 20px;border-radius:20px;background:${st === 'Paid' ? '#E3F6EA' : st === 'Shipped' ? '#EFE7FD' : '#F1EEE8'};color:${st === 'Paid' ? GRN : st === 'Shipped' ? PUR : MUT};font-size:24px;font-weight:800">${st}</div>`));

// ===== S6 Storefront reveal + pricing =====
const S6 = S(54.1, 66.0);
const s6a = TH(S6, 200, 62, 'That’s exactly why we built', MUT);
E(S6, { left: '190px', top: '330px', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,23,230,0.2), rgba(90,23,230,0) 65%)' });
const lg6 = E(S6, { left: '390px', top: '400px', width: '300px', height: '300px', zIndex: 3 }, LG(300));
const s6b = TH(S6, 740, 82, 'HeliosLabs <span class="pur">Storefront</span>');
const s6c = TH(S6, 850, 44, 'An online store for <span class="pur">growing brands</span> 📈');
const price6 = E(S6, { left: '190px', top: '960px', width: '700px', height: '250px', borderRadius: '40px', background: `linear-gradient(150deg,#6A22FF,#4A0FCC)`, color: '#fff', boxShadow: '0 30px 60px -20px rgba(90,23,230,0.6)', zIndex: 3 }, `<div style="position:absolute;left:0;width:700px;top:30px;text-align:center;font-size:30px;font-weight:600;opacity:.85">Plans starting at</div><div class="pv" style="position:absolute;left:0;width:700px;top:72px;text-align:center;font-size:130px;font-weight:900;letter-spacing:-0.05em;line-height:1.1"></div>`);
const pv6 = price6.querySelector('.pv');
const inc6 = [['☁️', 'Hosting', 64.28], ['🛠️', 'Maintenance', 65.16]].map(([e, n, ts], k) => E(S6, { left: (190 + k * 370) + 'px', top: '1260px', zIndex: 4 }, `<span class="ck" style="background:${GRN}">✓</span>${e} ${n}`, 'chip'));

// ===== S7 Instagram → store =====
const S7 = S(66.0, 70.9);
const s7a = TH(S7, 200, 58, 'Your Instagram brings <span class="pur">customers</span>…');
const s7b = TH(S7, 290, 66, 'Give them a <span class="pur">place to shop</span> 🛍️');
const igI = E(S7, { left: '90px', top: '620px', width: '280px', height: '280px', borderRadius: '70px', background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)', zIndex: 3 }, `<svg style="position:absolute;left:60px;top:60px" width="160" height="160" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#fff"/></svg>`);
const shop7 = E(S7, { left: '600px', top: '520px', width: '400px', height: '520px', zIndex: 3, overflow: 'hidden' }, `<div style="height:110px;background:repeating-linear-gradient(90deg,${PUR} 0 50px,#8B5CF6 50px 100px);border-radius:0 0 40px 40px"></div><div style="position:absolute;left:0;width:400px;top:140px;text-align:center;font-size:34px;font-weight:900;letter-spacing:.1em">RUHAANI</div><div style="position:absolute;left:0;width:400px;top:186px;text-align:center;font-size:22px;color:${MUT};font-weight:700">ruhaani.in</div>
  <div style="position:absolute;left:30px;top:240px;width:340px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">${[0, 1, 2, 3, 4, 5].map(i => `<div style="height:110px;border-radius:14px;background:${BGS[i]};display:flex;align-items:center;justify-content:center;overflow:hidden">${thumb(i, 100)}</div>`).join('')}</div>`, 'card');
const flow7 = Array.from({ length: 9 }, (_, k) => E(S7, { width: '64px', height: '64px', borderRadius: '32px', background: ['#F1D9C7', '#DDE4F1', '#E4EEE0', '#F8E1E4'][k % 4], boxShadow: `0 0 0 4px #fff, 0 6px 16px rgba(28,23,38,0.2)`, fontSize: '34px', display: 'grid', placeItems: 'center', zIndex: 4 }, ['🙋‍♀️', '🙋‍♂️', '👩', '🧑', '👱‍♀️', '👨', '👩‍🦱', '🧔', '👧'][k]));
const bag7 = E(S7, { left: '250px', top: '1140px', width: '580px', height: '110px', borderRadius: '55px', background: INK, color: '#fff', fontSize: '36px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', zIndex: 4 }, '🛍️ Browse · Shop · Order');

// ===== S8 CTA: comment STORE + end =====
const S8 = S(70.9, 75.8);
const s8a = TH(S8, 200, 70, 'Comment <span class="pur">STORE</span> 💬');
const s8b = TH(S8, 290, 56, 'let’s take your brand <span class="pur">online</span> 🚀');
const cm8 = E(S8, { left: '120px', top: '440px', width: '840px', height: '900px', overflow: 'hidden' }, `
  <div style="height:100px;border-bottom:2px solid ${LIN};display:flex;align-items:center;padding:0 30px;gap:16px;font-size:30px;font-weight:800"><span style="width:56px;height:56px;display:inline-block">${LG(56)}</span>helioslabs.store</div>
  <div style="position:absolute;left:30px;top:130px;width:780px;height:380px;border-radius:24px;background:linear-gradient(150deg,#6A22FF,#4A0FCC);color:#fff;overflow:hidden"><div style="position:absolute;left:40px;top:60px;font-size:54px;font-weight:900;line-height:1.08">Your brand.<br>Your own store.</div><div style="position:absolute;left:40px;top:250px;padding:14px 26px;border-radius:26px;background:#fff;color:${PUR};font-size:30px;font-weight:900">₹999/month</div></div>
  <div style="position:absolute;left:30px;top:540px;font-size:26px;font-weight:800;color:${MUT}">Comments</div>
  <div class="cl" style="position:absolute;left:30px;top:590px;width:780px;height:160px"></div>
  <div style="position:absolute;left:30px;top:780px;width:780px;height:90px;border-radius:45px;box-shadow:0 0 0 2px ${LIN};display:flex;align-items:center;padding:0 16px 0 30px;box-sizing:border-box"><span class="in" style="font-size:32px;font-weight:700"></span><span class="cur" style="width:3px;height:40px;background:${PUR};margin-left:4px;display:inline-block"></span><span class="sd" style="margin-left:auto;padding:12px 24px;border-radius:30px;background:${PUR};color:#fff;font-size:26px;font-weight:800">Post</span></div>`, 'card');
const cmIn = cm8.querySelector('.in'), cmCur = cm8.querySelector('.cur'), cmSd = cm8.querySelector('.sd'), cmL = cm8.querySelector('.cl');
const cmPosted = E(cmL, { left: '0px', top: '0px', display: 'flex', alignItems: 'center', gap: '18px' }, `<div style="width:70px;height:70px;border-radius:35px;background:#F1D9C7;font-size:36px;display:grid;place-items:center">🙋‍♀️</div><div><div style="font-size:24px;font-weight:800;color:${MUT}">ruhaani_official</div><div style="font-size:40px;font-weight:900">STORE 🙌</div></div><div style="margin-left:330px">${heartSVG(44)}</div>`);
const end8 = E(S8, { left: '0px', top: '1380px', width: '1080px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px', fontSize: '36px', fontWeight: 800, zIndex: 5 }, `<span style="width:76px;height:76px;display:inline-block">${LG(76)}</span>HeliosLabs Storefront · <span class="pur">₹999/month</span>`);

// =====================================================================================
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(Math.round(n));
// ===================== v2 enhancement layer: ambient fabric motes, pleated-curtain transitions, extra motion =====================
const vis = (e, on) => e.style.visibility = on ? 'visible' : 'hidden';
const eob = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const bk = (t, a, d = 0.5) => t < a ? 0 : clamp(eob(clamp((t - a) / d)), 0, 1.25);
const qb = (a, c, b, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * c + u * u * b;
stage.style.background = '#F3ECDF'; stage.style.backgroundImage = 'radial-gradient(rgba(90,23,230,0.07) 2.5px, transparent 2.5px)'; stage.style.backgroundSize = '44px 44px';
scenes.forEach(s => { s.style.background = 'transparent'; s.style.backgroundImage = 'none'; });
const amb = E(stage, { inset: '0px', zIndex: 1, pointerEvents: 'none' });
const glow = [['#E3A72F', 520, -140, 260], [PUR, 460, 760, 1380], ['#E8A1AD', 380, 740, 240]].map(([c, s, x, y]) => E(amb, { left: x + 'px', top: y + 'px', width: s + 'px', height: s + 'px', borderRadius: '50%', background: c, opacity: 0.1, filter: 'blur(50px)' }));
const motes = Array.from({ length: 18 }, (_, k) => E(amb, { width: (10 + k % 3 * 6) + 'px', height: (10 + k % 3 * 6) + 'px', borderRadius: k % 2 ? '50%' : '3px', background: ['#E3A72F', PUR, '#E8A1AD', '#8fae8b'][k % 4], opacity: 0.22 }));
// pleated curtains with the Storefront logo tag at the seam
const curL = E(document.body, { left: '0px', top: '0px', width: '560px', height: '1920px', zIndex: 595, background: `repeating-linear-gradient(90deg, #4A0FCC 0 34px, #6A22FF 34px 62px, #5A17E6 62px 90px)`, boxShadow: '20px 0 40px rgba(28,23,38,0.35)' });
const curR = E(document.body, { left: '520px', top: '0px', width: '560px', height: '1920px', zIndex: 595, background: `repeating-linear-gradient(90deg, #5A17E6 0 28px, #6A22FF 28px 56px, #4A0FCC 56px 90px)`, boxShadow: '-20px 0 40px rgba(28,23,38,0.35)' });
const curTag = E(document.body, { left: '440px', top: '860px', width: '200px', height: '200px', zIndex: 596, borderRadius: '44px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.35)' }, LG(200));
// S0 clothes rack with swinging hangers
const rack0 = E(S0, { left: '60px', top: '430px', width: '960px', height: '420px', zIndex: 2 }, `<div style="position:absolute;left:0;top:30px;width:960px;height:14px;border-radius:7px;background:${INK}"></div><div style="position:absolute;left:20px;top:30px;width:12px;height:400px;background:${INK};border-radius:6px"></div><div style="position:absolute;right:20px;top:30px;width:12px;height:400px;background:${INK};border-radius:6px"></div>`);
const hang0 = [0, 1, 3, 4].map((i, k) => E(rack0, { left: [70, 230, 590, 750][k] + 'px', top: '30px', width: '150px', height: '300px', transformOrigin: '75px 0px' }, `<svg width="150" height="60" style="position:absolute;left:0;top:0"><path d="M75 0 Q75 14 85 18 Q95 24 75 34 L10 56 L140 56 L75 34" fill="none" stroke="${MUT}" stroke-width="5" stroke-linejoin="round"/></svg><div style="position:absolute;left:0;top:44px">${thumb(i, 150)}</div>`));
// S1 card-deal: thumbnails fly from a deck into the chat
const deck1 = E(S1, { left: '40px', top: '1530px', width: '200px', height: '200px', zIndex: 7 }, [0, 1, 2].map(k => `<div style="position:absolute;left:${k * 8}px;top:${-k * 8}px;width:170px;height:170px;border-radius:22px;background:${BGS[k]};box-shadow:0 8px 18px rgba(28,23,38,.2);display:flex;align-items:center;justify-content:center">${thumb(k, 150)}</div>`).join(''));
const deal1 = SENT.map((ts, k) => E(S1, { width: '150px', height: '150px', borderRadius: '20px', background: BGS[k % 6], zIndex: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 24px rgba(28,23,38,.25)' }, thumb(k, 130)));
const fatigue1 = E(S1, { left: '300px', top: '1560px', padding: '16px 26px', borderRadius: '30px', background: RED, color: '#fff', fontSize: '30px', fontWeight: 900, zIndex: 8, whiteSpace: 'nowrap' }, '😮‍💨 Har customer ko, har baar…');
// S2 shockwave for LOST SALE
const shock2 = E(S2, { borderRadius: '50%', border: `10px solid ${RED}`, zIndex: 9 });
// S3 sparkles around products
const spark3 = Array.from({ length: 12 }, (_, k) => E(S3, { fontSize: '34px', zIndex: 6 }, '✨'));
// S5 order notifications
const NT5 = [[50.5, '🔔 New order · ₹1,899'], [51.3, '🔔 New order · ₹2,499'], [52.1, '🔔 New order · ₹1,299']];
const nt5 = NT5.map(([ts, s]) => E(S5, { right: '40px', padding: '16px 24px', borderRadius: '24px', background: INK, color: '#fff', fontSize: '28px', fontWeight: 800, zIndex: 9, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(28,23,38,0.3)' }, s));
// S6 rays + sparkles behind the logo
const rays6 = Array.from({ length: 18 }, (_, k) => E(S6, { left: '540px', top: '550px', width: '10px', height: '0px', borderRadius: '5px', background: k % 2 ? PUR : '#E3A72F', transformOrigin: '50% 0%', zIndex: 1, opacity: 0.3 }));
// S7 bags popping out of the store
const bags7 = Array.from({ length: 7 }, () => E(S7, { fontSize: '60px', zIndex: 6 }, '🛍️'));
// S8 heart burst
const hb8 = Array.from({ length: 14 }, (_, k) => E(S8, { zIndex: 9 }, heartSVG(40 + k % 3 * 10, k % 2 ? RED : PUR)));
function enh(t) {
  glow.forEach((g, k) => g.style.transform = `translate(${Math.sin(t * 0.3 + k * 2) * 70}px, ${Math.cos(t * 0.25 + k) * 60}px)`);
  motes.forEach((m, k) => { m.style.left = ((k * 167) % 1040 + Math.sin(t * 0.8 + k) * 30) + 'px'; m.style.top = (1980 - ((t * (20 + k * 3) + k * 233) % 2100)) + 'px'; m.style.transform = `rotate(${t * (40 + k * 7)}deg)`; });
  // curtains: close over [c-0.4, c], hold briefly, open over [c+0.05, c+0.5]
  let cl = 0; CUTS.forEach(c => { if (t > c - 0.42 && t < c + 0.5) cl = t < c ? inout(clamp((t - (c - 0.42)) / 0.42)) : 1 - inout(clamp((t - (c + 0.05)) / 0.45)); });
  curL.style.transform = `translateX(${-(1 - cl) * 600}px) skewY(${(1 - cl) * 3}deg)`; curR.style.transform = `translateX(${(1 - cl) * 600}px) skewY(${-(1 - cl) * 3}deg)`;
  vis(curL, cl > 0.001); vis(curR, cl > 0.001); vis(curTag, cl > 0.6); curTag.style.transform = `scale(${clamp((cl - 0.6) / 0.4)}) rotate(${(1 - cl) * 40}deg)`;
  // S0 rack
  { const r = ramp(t, 0.2, 0.7), q = ramp(t, 3.2, 0.4); rack0.style.transform = `translateX(${(1 - r) * -1100 + q * 1100}px)`; vis(rack0, t < 3.7);
    hang0.forEach((h, k) => h.style.transform = `rotate(${Math.sin(t * 3 + k) * 6 * Math.exp(-Math.max(0, t - 0.9) * 0.6) + (1 - r) * 25}deg)`); }
  // S1 deal
  deal1.forEach((d, k) => { const ts = SENT[k] - 0.4, u = clamp((t - ts) / 0.4); const on = t > ts && u < 1; vis(d, on); if (!on) return; d.style.left = (qb(120, 300, 720, inout(u)) - 75) + 'px'; d.style.top = (qb(1580, 1100, 700, inout(u)) - 75) + 'px'; d.style.transform = `rotate(${(1 - u) * -30 + u * 8}deg) scale(${1 - u * 0.3})`; });
  pop(deck1, t, 12.4, 18.5); pop(fatigue1, t, 16.62);
  if (t > 16.62 && t < 18.5) dm.style.transform += ` translateX(${Math.sin(t * 50) * 4 * clamp((t - 16.62) / 0.5)}px)`;
  // S2 shock
  { const u = clamp((t - 27.6) / 0.6); vis(shock2, u > 0 && u < 1); shock2.style.left = (730 - u * 400) + 'px'; shock2.style.top = (1110 - u * 400) + 'px'; shock2.style.width = shock2.style.height = (u * 800) + 'px'; shock2.style.opacity = 1 - u;
    if (t > 27.6 && t < 28.0) S2.style.transform = `translate(${Math.sin(t * 90) * 10}px, ${Math.cos(t * 70) * 8}px)`; else if (t < 28.7) S2.style.transform = 'none'; }
  // S3 sparkles
  spark3.forEach((s, k) => { const ts = 29.4 + k * 0.12, u = ((t - ts) % 1.2) / 1.2; vis(s, t > ts && t < 33.0); s.style.left = (130 + (k % 3) * 300 + Math.cos(k * 2.1) * 120) + 'px'; s.style.top = (480 + Math.sin(k * 1.7) * 160) + 'px'; s.style.transform = `scale(${Math.sin(u * Math.PI)}) rotate(${u * 90}deg)`; });
  // S4: 3D phone fly-in + gentle tilt
  if (t > 38.3 && t < 49.75) { const p = clamp(sp(t, 38.5)); ph4.style.transform = `perspective(1600px) rotateY(${(1 - p) * -60 + Math.sin(t * 0.8) * 5}deg) rotateX(${(1 - p) * 20 + 3}deg) translateY(${(1 - p) * 500}px)`; ph4.style.opacity = clamp((t - 38.5) / 0.2); vis(ph4, t > 38.5); }
  // S5 notifications
  nt5.forEach((n, k) => { const ts = NT5[k][0]; const p = clamp(sp(t, ts)); n.style.top = (1480 - k * 0) + 'px'; n.style.transform = `translateX(${(1 - p) * 700}px) translateY(${-Math.max(0, NT5.filter(x => t > x[0]).length - 1 - k) * 90}px)`; vis(n, t > ts); });
  // S6 rays
  rays6.forEach((r, k) => { r.style.height = (clamp((t - 56.1) / 0.7) * (520 + (k % 3) * 140)) + 'px'; r.style.transform = `rotate(${k * 20 + t * 10}deg)`; });
  // S7 bags
  bags7.forEach((b, k) => { const ts = 67.6 + k * 0.45, u = (t - ts) / 1.2; const on = u > 0 && u < 1; vis(b, on); b.style.left = (780 + Math.sin(k * 2.3) * 120) + 'px'; b.style.top = (560 - u * 260) + 'px'; b.style.transform = `scale(${Math.sin(u * Math.PI) * 1.1}) rotate(${Math.sin(u * 6 + k) * 12}deg)`; b.style.opacity = 1 - clamp((u - 0.7) / 0.3); });
  // S8 hearts
  hb8.forEach((h, k) => { const u = (t - 72.05) / 1.1; const on = u > 0 && u < 1; vis(h, on); const a = -Math.PI / 2 + (k - 6.5) * 0.22; h.style.left = (840 + Math.cos(a) * u * 360) + 'px'; h.style.top = (1060 + Math.sin(a) * u * 420) + 'px'; h.style.transform = `scale(${Math.sin(u * Math.PI) * 1.2})`; h.style.opacity = 1 - clamp((u - 0.7) / 0.3); });
}

window.seek = function (t) {
  scenes.forEach((s, k) => { const ci = k ? CUTS[k - 1] : 0, co = k < CUTS.length ? CUTS[k] : 1e9; const on = t >= ci && t < co; s.style.display = on ? 'block' : 'none'; s.style.zIndex = 10 + k; s.style.clipPath = 'none'; });
  seam.style.display = 'none';
  document.getElementById('logoTL').style.opacity = clamp((t - 0.2) / 0.4) * (1 - clamp((t - 73.6) / 0.3));
  let tp = null; TAPS.forEach(x => { if (t > x[0] - 0.45 && t < x[0] + 0.35) tp = x; });
  if (tp) { const [tc, x, y] = tp; touch.style.display = 'block'; touch.style.left = x + 'px'; touch.style.top = y + 'px'; touch.style.opacity = clamp((t - (tc - 0.45)) / 0.2) * clamp((tc + 0.35 - t) / 0.15); touch.style.transform = `scale(${t > tc - 0.06 && t < tc + 0.1 ? 0.8 : 1})`;
    const rr = clamp((t - tc) / 0.45); ripple.style.display = rr > 0 && rr < 1 ? 'block' : 'none'; ripple.style.left = x + 'px'; ripple.style.top = y + 'px'; ripple.style.transform = `scale(${1 + rr * 1.8})`; ripple.style.opacity = 1 - rr; }
  else { touch.style.display = 'none'; ripple.style.display = 'none'; }

  // S0
  thread(s0a, t, 0.1); thread(s0b, t, 1.12);
  { const a = clamp(sp(t, 1.75)); const sw = 18 * Math.exp(-(t - 1.75) * 1.4) * Math.sin((t - 1.75) * 6); const q = ramp(t, 3.3, 0.4);
    tag0.style.transform = `translateY(${(1 - a) * -500 - q * 300}px) rotate(${t > 1.75 ? sw : 0}deg) scale(${1 - q * 0.6})`; tag0.style.opacity = 1 - q; tag0.style.visibility = t < 1.7 || q >= 1 ? 'hidden' : 'visible';
    fadeUp(ig, t, 3.35, 1e9, 900);
    igPo.forEach((e, k) => { const ts = 4.32 + k * 0.2; e.style.transform = `scale(${clamp(sp(t, ts), 0, 1.1)})`; e.style.visibility = t < ts ? 'hidden' : 'visible'; });
    const f = 120 + (12400 - 120) * ramp(t, 6.9, 1.3); igNf.textContent = t < 6.84 ? '120' : fmtK(f);
    igNf.style.color = t > 6.84 && t < 8.3 ? PUR : INK;
    hearts0.forEach((h, k) => { const u = t - (6.9 + k * 0.13); const on = u > 0 && u < 1.4; h.style.visibility = on ? 'visible' : 'hidden'; h.style.transform = `translate(${Math.sin(u * 4 + k) * 30}px, ${-u * 300}px) scale(${clamp(u * 4)})`; h.style.opacity = 1 - clamp((u - 0.9) / 0.5); }); }
  // S1
  thread(s1a, t, 8.6); thread(s1b, t, 16.62);
  { fadeUp(dm, t, 8.6, 1e9, 400); pop(qB, t, 10.8); const n = SENT.filter(s => t > s).length;
    sentB.forEach((b, k) => { const p = clamp(sp(t, SENT[k]), 0, 1.1); b.style.transform = `translateX(${(1 - clamp(p)) * 300}px) scale(${0.6 + 0.4 * clamp(p)})`; b.style.visibility = t < SENT[k] ? 'hidden' : 'visible'; });
    const scroll = Math.max(0, (200 + n * 250) - 900); const cs = dmCt._s || 0; dmCt.style.transform = `translateY(${-lerp(0, scroll, 1)}px)`;
    typing1.style.top = (200 + n * 250 + 10) + 'px'; typing1.style.visibility = t > 13.0 && n > 0 && t < 18.5 ? 'visible' : 'hidden'; [...typing1.children].forEach((d, k) => d.style.transform = `translateY(${-8 * Math.max(0, Math.sin(t * 8 - k))}px)`);
    sentC.textContent = `📤 Sent: ${n * 3} photos`; pop(sentC, t, 13.3, 1e9, `scale(${1 + 0.12 * Math.sin(Math.PI * clamp(((t - 13.3) % 0.55) / 0.2))})`); }
  // S2
  thread(s2a, t, 19.0, 26.7); thread(s2b, t, 26.9);
  { pains.forEach((c, k) => fadeUp(c, t, PAIN[k][0], 1e9, 200));
    clkH.style.transform = `rotate(${(t - 19) * 220}deg)`;
    sizeQ.forEach((e, k) => pop(e, t, 21.62 + k * 0.28, 1e9, `rotate(${(k % 2 - 0.5) * 6}deg)`));
    const dis = ramp(t, 26.9, 0.7); conv.forEach((e, k) => { const a = 24.4 + k * 0.35; e.style.visibility = t < a || dis >= 1 ? 'hidden' : 'visible'; e.style.opacity = clamp((t - a) / 0.2) * (1 - dis); e.style.filter = `blur(${dis * 8}px)`; e.style.transform = `translateY(${-dis * 30}px)`; });
    dust.forEach((d, k) => { const u = t - 26.95 - (k % 6) * 0.04; const on = u > 0 && u < 1.2; d.style.visibility = on ? 'visible' : 'hidden'; d.style.transform = `translate(${Math.sin(k * 7.1) * u * 220}px, ${-u * (120 + (k % 5) * 40)}px) scale(${1 - u / 1.2})`; });
    pop(lost2, t, 27.6, 1e9, `rotate(-8deg)`); }
  // S3
  thread(s3a, t, 28.84); thread(s3b, t, 31.44);
  { prod3.forEach((e, k) => pop(e, t, 29.3 + k * 0.18, 1e9, `translateY(${Math.sin(t * 2 + k) * 6}px)`));
    slots3.forEach((e, k) => { pop(e, t, 33.4 + k * 0.4, 1e9, `rotate(${Math.sin(t * 3 + k) * 2}deg)`); }); arr3.forEach((e, k) => { e.style.opacity = clamp((t - 33.8 - k * 0.4) / 0.3); });
    pop(miss3, t, 36.8, 1e9, `scale(${1 + 0.05 * Math.sin(Math.PI * clamp((t - 36.8) / 0.35))})`); }
  // S4
  thread(s4a, t, 38.4); thread(s4b, t, 39.6);
  { fadeUp(ph4, t, 38.5, 1e9, 900);
    const scroll = 760 * ramp(t, 42.6, 2.2) - 760 * ramp(t, 45.0, 0.5); ph4Home.style.transform = `translateY(${-scroll}px)`;
    ph4Pt.style.boxShadow = t > 45.2 && t < 45.8 ? `0 0 0 5px ${PUR}` : `0 0 0 2px ${LIN}`;
    const pd = ramp(t, 45.75, 0.45); ph4Pdp.style.transform = `translateX(${(1 - pd) * 560}px)`; ph4Pdp.style.visibility = t > 45.7 ? 'visible' : 'hidden';
    ph4Sz.forEach((z, k) => { const sel = k === 1 && t > 46.42; z.style.background = sel ? PUR : '#fff'; z.style.color = sel ? '#fff' : INK; z.style.transform = `scale(${sel ? 1 + 0.15 * Math.sin(Math.PI * clamp((t - 46.42) / 0.3)) : 1})`; });
    ph4Ob.style.transform = `scale(${1 - 0.06 * Math.sin(Math.PI * clamp((t - 47.62) / 0.2))})`; ph4Ob.style.background = t > 47.62 ? INK : PUR;
    pop(ph4Toast, t, 48.56); ch4.forEach((c, k) => fadeUp(c, t, CH4[k][0], 1e9, 40));
    conf4.forEach((c, k) => { const u = t - 48.6; const on = u > 0 && u < 1.1; c.style.visibility = on ? 'visible' : 'hidden'; const a = k / 26 * Math.PI * 2; c.style.left = (540 + Math.cos(a) * u * (420 + (k % 4) * 60)) + 'px'; c.style.top = (900 + Math.sin(a) * u * 360 + u * u * 500) + 'px'; c.style.transform = `rotate(${u * 600 + k * 30}deg)`; c.style.opacity = 1 - clamp((u - 0.7) / 0.4); }); }
  // S5
  thread(s5a, t, 49.85); thread(s5b, t, 52.3);
  { fadeUp(dash, t, 49.8, 1e9, 500); dKp.forEach((k, i) => { k.style.boxShadow = (i === 0 && t > 51.28 && t < 52.3) || (i === 1 && t > 52.06 && t < 53) ? `inset 0 0 0 4px ${PUR}` : 'none'; });
    ords.forEach((o, k) => fadeUp(o, t, 50.4 + k * 0.3, 1e9, 60)); dash.style.boxShadow = t > 52.48 ? `0 30px 70px rgba(28,23,38,0.12), 0 0 0 ${2 + 6 * Math.sin(Math.PI * clamp((t - 52.48) / 0.6))}px ${PUR}` : ''; }
  // S6
  thread(s6a, t, 54.2);
  { pop(lg6, t, 56.15, 1e9, `rotate(${(1 - clamp(sp(t, 56.15))) * -15}deg)`); thread(s6b, t, 56.4); thread(s6c, t, 57.65);
    fadeUp(price6, t, 60.48, 1e9, 80); const v = Math.round(999 * ramp(t, 61.4, 0.9)); pv6.innerHTML = `₹${v}<span style="font-size:44px;font-weight:700;opacity:.85">/month</span>`;
    inc6.forEach((c, k) => pop(c, t, [64.28, 65.16][k])); }
  // S7
  thread(s7a, t, 66.16); thread(s7b, t, 69.26);
  { pop(igI, t, 66.4, 1e9, `rotate(${Math.sin(t * 2) * 4}deg)`); pop(shop7, t, 67.2); const glow = t > 69.26; shop7.style.boxShadow = glow ? `0 30px 70px rgba(28,23,38,0.12), 0 0 0 ${4 + 4 * Math.sin(t * 6)}px ${PUR}` : '';
    flow7.forEach((f, k) => { const u = ((t - 66.8 - k * 0.32) / 1.4); const on = t > 66.8 + k * 0.32; const p = clamp(u % 1 + 0, 0, 1); f.style.visibility = on ? 'visible' : 'hidden';
      const x = lerp(330, 640, inout(p)), y = 760 + Math.sin(p * Math.PI) * -140 + (k % 3 - 1) * 40; f.style.left = (x - 32) + 'px'; f.style.top = (y - 32) + 'px'; f.style.transform = `scale(${Math.sin(p * Math.PI) * 0.4 + 0.7})`; f.style.opacity = Math.sin(p * Math.PI) * 1.4; });
    pop(bag7, t, 69.7); }
  // S8
  thread(s8a, t, 70.98); thread(s8b, t, 72.34);
  { fadeUp(cm8, t, 71.0, 1e9, 500); const typed = 'STORE'.slice(0, Math.floor(clamp((t - 71.3) / 0.45) * 5)); cmIn.textContent = t > 71.95 ? '' : typed; cmIn.style.color = INK;
    if (!typed && t < 71.95) { cmIn.textContent = 'Add a comment…'; cmIn.style.color = '#B5AEA3'; }
    cmCur.style.opacity = Math.sin(t * 12) > 0 ? 1 : 0; cmSd.style.transform = `scale(${1 - 0.08 * Math.sin(Math.PI * clamp((t - 71.9) / 0.2))})`;
    pop(cmPosted, t, 72.0); fadeUp(end8, t, 73.8, 1e9, 40); }
  enh(t);
};
window.seek(0);
</script>
</body>
</html>
