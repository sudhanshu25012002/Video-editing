// ===================== HeliosLabs · Business websites v2 — slice wipes, live site build, kinetic type =====================
const RED = '#E5484D', TEAL = '#0E7C7B', SAND = '#E9DCC8', GOLD = '#F2B33D';
const SC = [0, 7.1, 14.3, 23.6, 31.5, 36.6];
const scenes = SC.map((s, k) => E(stage, { zIndex: 2 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5] = scenes;
const ramp = (t, a, d) => inout(clamp((t - a) / d));
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
const eob = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const bk = (t, a, d = 0.5) => t < a ? 0 : clamp(eob(clamp((t - a) / d)), 0, 1.25);
const vis = (e, on) => e.style.visibility = on ? 'visible' : 'hidden';
const qb = (a, c, b, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * c + u * u * b;
function fadeUp(e, t, a, b = 1e9, dy = 60, extra = '') { const p = sp(t, a), q = clamp((t - b) / 0.3); e.style.opacity = clamp((t - a) / 0.25) * (1 - q); e.style.transform = `${extra} translateY(${(1 - p) * dy}px)`; vis(e, !(t < a || q >= 1)); }
// ---------- ambient: slow gradient orbs + grid shimmer ----------
const amb = E(stage, { inset: '0px', zIndex: 1, pointerEvents: 'none' });
const orbs = [[TEAL, 560, -120, 240], [PUR, 480, 760, 1360], [GOLD, 380, 720, 260]].map(([c, s, x, y]) => E(amb, { left: x + 'px', top: y + 'px', width: s + 'px', height: s + 'px', borderRadius: '50%', background: c, opacity: 0.1, filter: 'blur(50px)' }));
// ---------- slice wipe: three diagonal bands sweep across at each cut ----------
const wipe = E(stage, { inset: '0px', zIndex: 300, pointerEvents: 'none', overflow: 'hidden' });
const bands = [TEAL, PUR, GOLD].map((c, k) => E(wipe, { left: '-300px', top: '-400px', width: '2200px', height: '900px', background: c, transformOrigin: '0 0' }));
// ---------- kinetic headline: words slide up from a mask; [[x]] words get a sweeping pill highlight ----------
function KH(p, y, size, txt, color = INK) { const e = E(p, { top: y + 'px', left: '0px', width: '1080px', textAlign: 'center', fontSize: size + 'px', fontWeight: 800, letterSpacing: '-0.035em', whiteSpace: 'nowrap', lineHeight: 1.15, color, zIndex: 20 });
  e.innerHTML = txt.split(' ').map(w => { const hl = /^\[\[.*\]\]$/.test(w); const ww = w.replace(/\[\[|\]\]/g, ''); return `<span style="display:inline-block;overflow:hidden;vertical-align:top;padding:0 0.06em"><span class="w" style="display:inline-block;position:relative;${hl ? 'color:#fff' : ''}">${hl ? `<i class="hl" style="position:absolute;left:-0.12em;right:-0.12em;top:0.08em;bottom:0.02em;border-radius:0.22em;background:${PUR};z-index:-1;transform-origin:0 50%;display:block"></i>` : ''}${ww}</span></span>`; }).join(' ');
  e.ws = [...e.querySelectorAll('.w')]; e.hl = [...e.querySelectorAll('.hl')]; e.ws.forEach(w => w.style.zIndex = 1); return e; }
function kin(e, t, a, b = 1e9, st = 0.07) { const q = clamp((t - b) / 0.25); vis(e, !(t < a || q >= 1)); e.style.opacity = 1 - q;
  e.ws.forEach((w, i) => { const s = a + i * st, p = expo(t, s, 0.5); w.style.transform = `translateY(${(1 - p) * 110}%)`; });
  e.hl.forEach((h, k) => { const s = a + e.ws.length * st; h.style.transform = `scaleX(${ramp(t, s + k * 0.15, 0.4)})`; });
  e.hl.forEach(h => { h.parentElement.style.color = h.style.transform === 'scaleX(0)' ? INK : '#fff'; }); }
const cursorSVG = s => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M4 3 L4 31 L11.5 24 L16.5 35 L21.5 33 L16.5 22.5 L27 22.5 Z" fill="${INK}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>`;

// ===================== S0: search → no website (glitch 404) → goes to competitor =====================
const s0a = KH(S0, 170, 56, 'Customers are [[searching]] for you…');
const s0b = KH(S0, 250, 56, 'but find [[no]] website 😕');
const sb0 = E(S0, { left: '90px', top: '380px', width: '900px', height: '110px', borderRadius: '55px', background: '#fff', boxShadow: '0 20px 50px rgba(28,23,38,0.15), 0 0 0 3px #E2D8C6', zIndex: 5 }, `<div style="position:absolute;left:36px;top:30px;font-size:44px">🔍</div><div class="q" style="position:absolute;left:110px;top:30px;font-size:40px;font-weight:600"></div><div class="cr" style="position:absolute;top:30px;width:4px;height:50px;background:${PUR}"></div>`);
const sbQ = sb0.querySelector('.q'), sbC = sb0.querySelector('.cr');
const lens0 = E(S0, { width: '220px', height: '220px', borderRadius: '50%', border: `12px solid ${INK}`, background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(0px)', zIndex: 9, boxShadow: 'inset 0 0 30px rgba(255,255,255,0.6), 0 20px 40px rgba(28,23,38,0.25)' }, `<div style="position:absolute;left:180px;top:180px;width:100px;height:26px;border-radius:13px;background:${INK};transform:rotate(45deg);transform-origin:0 50%"></div>`);
const R0 = [['Aarav Interiors', 'Interior design · Pune · ★ 4.8', 0], ['Studio Nest', 'nest-interiors.in · Portfolio · Reviews', 1], ['Urban Living Co.', 'urbanliving.in · Book a consultation', 1]];
const res0 = R0.map(([n, d, ok], k) => E(S0, { left: '90px', top: (540 + k * 300) + 'px', width: '900px', height: '270px', zIndex: 4 }, `<div style="position:absolute;left:30px;top:26px;font-size:40px;font-weight:900">${n}</div><div style="position:absolute;left:30px;top:84px;font-size:26px;color:${ok ? GRN : MUT};font-weight:700">${d}</div>
  <div style="position:absolute;left:30px;top:150px;display:flex;gap:14px">${['📞 Call', '📍 Map', '🌐 Website'].map((s, i) => `<div class="b${i}" style="position:relative;width:250px;height:84px;border-radius:42px;box-shadow:0 0 0 3px ${LIN};font-size:28px;font-weight:800;display:grid;place-items:center;overflow:hidden;background:#fff">${s}</div>`).join('')}</div>`, 'card'));
const web0 = res0[0].querySelector('.b2');
const g404 = E(web0, { inset: '0px', background: INK, color: RED, fontSize: '30px', fontWeight: 900, display: 'grid', placeItems: 'center', fontFamily: 'DejaVu Sans Mono, monospace' }, '404 ✕');
const glitch0 = [0, 1, 2].map(k => E(res0[0], { left: '0px', width: '900px', height: (8 + k * 6) + 'px', background: [RED, CY, PUR][k], opacity: 0.6, zIndex: 3 }));
const cust0 = E(S0, { width: '120px', height: '120px', borderRadius: '60px', background: '#F1D9C7', fontSize: '66px', display: 'grid', placeItems: 'center', zIndex: 10, boxShadow: '0 0 0 6px #fff, 0 16px 30px rgba(28,23,38,0.25)' }, '🙋‍♀️');
const trail0 = E(S0, { left: '0px', top: '0px', width: '1080px', height: '1920px', zIndex: 9 }, `<svg width="1080" height="1920"><path class="tr" fill="none" stroke="${RED}" stroke-width="6" stroke-dasharray="12 12" stroke-linecap="round"/></svg>`);
const tr0 = trail0.querySelector('.tr');

// ===================== S1: social page in 3D, questions orbit, trust gauge =====================
const s1a = KH(S1, 170, 52, 'Your social page [[introduces]] you…');
const s1b = KH(S1, 250, 52, 'but customers need [[more]] 🤔');
const ph1 = E(S1, { left: '330px', top: '400px', width: '420px', height: '760px', borderRadius: '64px', background: '#fff', overflow: 'hidden', zIndex: 6, boxShadow: '0 50px 90px -30px rgba(28,23,38,0.45), 0 0 0 2px #E2D8C6', transformStyle: 'preserve-3d' }, `
  <div style="position:absolute;left:150px;top:14px;width:120px;height:36px;border-radius:18px;background:#000"></div>
  <div style="position:absolute;left:24px;top:76px;width:100px;height:100px;border-radius:50px;background:conic-gradient(#F58529,#DD2A7B,#8134AF,#F58529);padding:5px;box-sizing:border-box"><div style="width:100%;height:100%;border-radius:50%;background:${TEAL};border:4px solid #fff;box-sizing:border-box;color:#fff;font-size:40px;font-weight:900;display:grid;place-items:center">A</div></div>
  <div style="position:absolute;left:140px;top:90px;font-size:26px;font-weight:800">aarav.interiors</div><div style="position:absolute;left:140px;top:128px;font-size:20px;color:${MUT}">Interior studio ✨ · DM for prices</div>
  <div style="position:absolute;left:14px;top:200px;width:392px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${['🛋️', '🪴', '🛏️', '🪑', '🖼️', '💡', '🍽️', '🛁', '📚'].map((e, i) => `<div class="g" style="height:128px;border-radius:8px;background:${[SAND, '#DCEBDF', '#E7DDF7', '#F8E1E4', '#DDE4F1', '#FDE2C8'][i % 6]};font-size:58px;display:grid;place-items:center">${e}</div>`).join('')}</div>`);
const ph1g = [...ph1.querySelectorAll('.g')];
const QQ = ['💰 Pricing?', '🖼️ Past projects?', '⭐ Reviews?', '📍 Location?', '📞 Contact?', '🧾 Services?'];
const qq1 = QQ.map(s => E(S1, { padding: '16px 24px', borderRadius: '28px', background: '#fff', boxShadow: '0 14px 30px rgba(28,23,38,0.18)', fontSize: '30px', fontWeight: 800, whiteSpace: 'nowrap' }, s));
const gauge1 = E(S1, { left: '290px', top: '1140px', width: '500px', height: '340px', zIndex: 7 }, `<svg width="500" height="290"><path d="M50 260 A200 200 0 0 1 450 260" fill="none" stroke="#EEE6D8" stroke-width="34" stroke-linecap="round"/><path class="ga" d="M50 260 A200 200 0 0 1 450 260" fill="none" stroke="${RED}" stroke-width="34" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><g class="nd" style="transform-origin:250px 260px"><path d="M243 260 L250 90 L257 260 Z" fill="${INK}"/></g><circle cx="250" cy="260" r="20" fill="${INK}"/></svg><div class="gv" style="position:absolute;left:0;width:500px;top:296px;text-align:center;font-size:30px;font-weight:900"></div>`);
const gA1 = gauge1.querySelector('.ga'), gN1 = gauge1.querySelector('.nd'), gV1 = gauge1.querySelector('.gv');

// ===================== S2: the website builds itself, then a camera fly-through =====================
const s2a = KH(S2, 170, 50, 'A [[professional]] business website');
const site = E(S2, { left: '90px', top: '300px', width: '900px', height: '1140px', overflow: 'hidden', zIndex: 5, transformOrigin: '50% 40%' }, `
  <div style="position:absolute;left:0;top:0;width:900px;height:62px;background:#F1EEE8;display:flex;align-items:center;gap:9px;padding-left:22px;box-sizing:border-box;z-index:5">${[RED, AMB, GRN].map(c => `<div style="width:15px;height:15px;border-radius:8px;background:${c}"></div>`).join('')}<div class="mono" style="margin-left:14px;width:700px;height:38px;border-radius:19px;background:#fff;font-size:21px;color:${MUT};display:flex;align-items:center;padding-left:18px;box-sizing:border-box">🔒 aaravinteriors.in</div></div>
  <div class="pg" style="position:absolute;left:0;top:62px;width:900px"></div>`, 'card');
const pg = site.querySelector('.pg');
// blocks: [height, bg, content, build-time]
const BLK = [
  [90, TEAL, `<div style="position:absolute;left:30px;top:24px;font-size:32px;font-weight:900;color:#fff;letter-spacing:.06em">AARAV INTERIORS</div><div style="position:absolute;right:30px;top:32px;font-size:21px;font-weight:700;color:#fff;opacity:.85">Services · Work · Reviews · Contact</div>`, 14.6],
  [360, `linear-gradient(120deg,${SAND},#F6EFE4)`, `<div style="position:absolute;left:40px;top:60px;font-size:58px;font-weight:900;line-height:1.05">Spaces designed<br>around you.</div><div class="cta" style="position:absolute;left:40px;top:230px;padding:18px 32px;border-radius:32px;background:${TEAL};color:#fff;font-size:28px;font-weight:800">Book a consultation →</div><div class="hs" style="position:absolute;right:60px;top:50px;font-size:220px">🛋️</div>`, 14.9],
  [300, '#fff', `<div style="position:absolute;left:40px;top:28px;font-size:38px;font-weight:900">Our services</div><div style="position:absolute;left:40px;top:96px;width:820px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px">${[['🏠', 'Home interiors'], ['🏢', 'Office design'], ['🛠️', 'Renovation']].map(([e, n]) => `<div class="sv" style="height:180px;border-radius:24px;background:#F7F3EC;text-align:center;padding-top:28px;box-sizing:border-box"><div style="font-size:72px">${e}</div><div style="font-size:26px;font-weight:800;margin-top:8px">${n}</div></div>`).join('')}</div>`, 15.2],
  [400, '#fff', `<div style="position:absolute;left:40px;top:20px;font-size:38px;font-weight:900">Our work</div><div style="position:absolute;left:40px;top:86px;width:820px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${['🛋️', '🛏️', '🪴', '🍽️', '🛁', '💡', '🪑', '🖼️'].map((e, i) => `<div class="wk" style="height:140px;border-radius:16px;background:${[SAND, '#E7DDF7', '#DCEBDF', '#FDE2C8', '#DDE4F1', '#F8E1E4', SAND, '#DCEBDF'][i]};font-size:72px;display:grid;place-items:center">${e}</div>`).join('')}</div>`, 15.5],
  [300, '#FBF8F3', `<div style="position:absolute;left:40px;top:26px;font-size:38px;font-weight:900">What clients say</div><div style="position:absolute;left:40px;top:94px;width:820px;display:flex;gap:18px">${[['Riya M.', 'Loved every detail of our new home!'], ['Kunal S.', 'On time, on budget, beautiful work.']].map(([n, q]) => `<div class="ts" style="flex:1;height:180px;border-radius:24px;background:#fff;padding:22px;box-sizing:border-box;box-shadow:0 0 0 2px ${LIN}"><div class="st" style="color:${GOLD};font-size:32px;letter-spacing:2px"></div><div style="font-size:25px;font-weight:700;margin-top:8px;line-height:1.35">“${q}”</div><div style="font-size:22px;color:${MUT};margin-top:6px;font-weight:700">— ${n}</div></div>`).join('')}</div>`, 15.8],
  [260, '#fff', `<div style="position:absolute;left:40px;top:26px;font-size:38px;font-weight:900">Get in touch</div><div style="position:absolute;left:40px;top:100px;width:820px;display:flex;gap:18px">${['📞 Call us', '💬 WhatsApp', '📧 Enquire'].map((s, i) => `<div class="ct" style="flex:1;height:100px;border-radius:28px;background:${i === 2 ? TEAL : '#F7F3EC'};color:${i === 2 ? '#fff' : INK};font-size:30px;font-weight:800;display:grid;place-items:center">${s}</div>`).join('')}</div>`, 16.1],
];
let yy = 0; const blks = BLK.map(([h, bg, html, ts]) => { const b = E(pg, { left: '0px', top: yy + 'px', width: '900px', height: h + 'px' }); b.ts = ts; b.bg = bg; b.inner = E(b, { inset: '0px' }, html); b.wire = E(b, { left: '16px', top: '12px', right: '16px', bottom: '12px', border: `3px dashed ${PUR}`, borderRadius: '18px' }); b.paint = E(b, { inset: '0px', background: bg }); b.paint.style.zIndex = -1; b.inner.style.zIndex = 1; b.y = yy; yy += h; return b; });
const svs = [...site.querySelectorAll('.sv')], wks = [...site.querySelectorAll('.wk')], sts = [...site.querySelectorAll('.st')], cts = [...site.querySelectorAll('.ct')], cta2 = site.querySelector('.cta'), hs2 = site.querySelector('.hs');
const bTag = E(S2, { left: '0px', width: '1080px', top: '1455px', display: 'flex', justifyContent: 'center', zIndex: 8 }, '');
const LAB = [[14.6, '🧱 Building your site…'], [16.6, '🛠️ Showcase services'], [18.2, '🖼️ Display your work'], [19.48, '⭐ Customer testimonials'], [22.7, '📞 Easy to contact']];
const cur2 = E(S2, { width: '64px', height: '64px', zIndex: 12 }, cursorSVG(64));
const ring2 = E(S2, { borderRadius: '50%', border: `5px solid ${TEAL}`, zIndex: 11 });
// scroll positions per section
const SCR = [[16.4, 330], [18.0, 560], [19.4, 632]];

// ===================== S3: HeliosLabs design studio =====================
const s3a = KH(S3, 170, 50, 'At [[HeliosLabs]] we build websites');
const s3b = KH(S3, 245, 44, 'designed around your…', MUT);
const lgw3 = E(S3, { left: '460px', top: '320px', width: '160px', height: '160px', zIndex: 8 }); const lg3 = logoSVG(160); lgw3.appendChild(lg3);
const mock3 = E(S3, { left: '140px', top: '540px', width: '800px', height: '560px', overflow: 'hidden', zIndex: 5 }, `
  <div class="nv" style="height:84px;background:#DDD6CA;transition:none"></div>
  <div class="hr" style="margin:20px;height:190px;border-radius:22px;background:#EEE8DE;position:relative"><div class="hl" style="position:absolute;left:30px;top:40px;width:330px;height:32px;border-radius:10px;background:#D8D0C2"></div><div class="hl2" style="position:absolute;left:30px;top:90px;width:240px;height:32px;border-radius:10px;background:#D8D0C2"></div><div class="bt" style="position:absolute;left:30px;top:140px;width:180px;height:30px;border-radius:15px;background:#C9C1B4"></div></div>
  <div class="gd" style="margin:0 20px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px"></div>
  <div class="ch" style="position:absolute;right:30px;top:120px;width:300px;height:150px"></div>`, 'card');
const nv3 = mock3.querySelector('.nv'), hr3 = mock3.querySelector('.hr'), hl3 = mock3.querySelector('.hl'), hl23 = mock3.querySelector('.hl2'), bt3 = mock3.querySelector('.bt'), gd3 = mock3.querySelector('.gd'), ch3 = mock3.querySelector('.ch');
const svc3 = [['🏠', 'Homes'], ['🏢', 'Offices'], ['🛠️', 'Renovation']].map(([e, n]) => E(gd3, { position: 'relative', height: '200px', borderRadius: '20px', background: '#F7F3EC', textAlign: 'center', paddingTop: '30px', boxSizing: 'border-box' }, `<div style="font-size:76px">${e}</div><div style="font-size:26px;font-weight:800;margin-top:6px">${n}</div>`));
ch3.innerHTML = `<svg width="300" height="150"><path class="cl" d="M10 140 L70 115 L120 122 L180 80 L240 55 L290 12" fill="none" stroke="${GRN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path class="ar" d="M270 10 L292 10 L292 32" fill="none" stroke="${GRN}" stroke-width="9" stroke-linecap="round"/></svg><div class="cv" style="position:absolute;left:0;top:-46px;font-size:30px;font-weight:900;color:${GRN}"></div>`;
const cl3 = ch3.querySelector('.cl'), ar3 = ch3.querySelector('.ar'), cv3 = ch3.querySelector('.cv');
const SW = [TEAL, SAND, INK, GOLD, '#F6EFE4'];
const sw3 = SW.map((c, k) => E(S3, { width: '90px', height: '90px', borderRadius: '24px', background: c, boxShadow: '0 12px 24px rgba(28,23,38,0.2), 0 0 0 4px #fff', zIndex: 9 }));
const CHIP3 = [[27.6, '🎨 Your brand'], [29.1, '🧰 Your services'], [30.46, '🎯 Your goals']];
const chip3 = CHIP3.map(([ts, s], k) => E(S3, { left: (70 + k * 320) + 'px', top: '1150px', width: '300px', height: '96px', borderRadius: '48px', background: '#fff', boxShadow: '0 14px 30px rgba(28,23,38,0.15)', fontSize: '30px', fontWeight: 900, display: 'grid', placeItems: 'center', zIndex: 9 }, s));

// ===================== S4: kinetic FIND · UNDERSTAND · TRUST =====================
const s4a = KH(S4, 170, 50, 'Make it easier for customers to…');
const WRD = [[33.5, 'FIND', '🔎', 'you', 440], [34.3, 'UNDERSTAND', '💡', 'you', 720], [35.6, 'TRUST', '🤝', 'you', 1000]];
const wrd4 = WRD.map(([ts, w, e, s, y]) => E(S4, { left: '0px', width: '1080px', top: y + 'px', textAlign: 'center', zIndex: 6 }, `<span class="ic" style="display:inline-block;font-size:110px;vertical-align:middle;margin-right:20px">${e}</span><span class="tx" style="display:inline-block;font-size:150px;font-weight:900;letter-spacing:-0.05em;vertical-align:middle;background:linear-gradient(90deg,${PUR},${TEAL});-webkit-background-clip:text;color:transparent">${w}</span><span style="display:inline-block;font-size:54px;font-weight:800;color:${MUT};vertical-align:middle;margin-left:16px">${s}</span>`));
const sweep4 = E(S4, { top: '440px', width: '260px', height: '200px', borderRadius: '50%', zIndex: 7, background: 'radial-gradient(circle, rgba(255,255,255,0.8), rgba(255,255,255,0) 60%)' });
const bulb4 = E(S4, { left: '0px', width: '1080px', top: '700px', height: '220px', zIndex: 5, background: `radial-gradient(ellipse at 50% 50%, rgba(242,179,61,0.45), rgba(242,179,61,0) 60%)` });
const tring4 = E(S4, { left: '410px', top: '1230px', width: '260px', height: '260px', zIndex: 6 }, `<svg width="260" height="260"><circle cx="130" cy="130" r="110" fill="none" stroke="#EEE6D8" stroke-width="22"/><circle class="tr" cx="130" cy="130" r="110" fill="none" stroke="${GRN}" stroke-width="22" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 130 130)"/></svg><div class="tv" style="position:absolute;left:0;width:260px;top:95px;text-align:center;font-size:56px;font-weight:900;color:${GRN}"></div>`);
const tr4 = tring4.querySelector('.tr'), tv4 = tring4.querySelector('.tv');

// ===================== S5: CTA with orbiting site screens =====================
const rays5 = Array.from({ length: 16 }, (_, k) => E(S5, { left: '540px', top: '640px', width: '8px', height: '0px', borderRadius: '4px', background: k % 2 ? TEAL : PUR, transformOrigin: '50% 0%', zIndex: 2, opacity: 0.35 }));
const endL = E(S5, { left: '390px', top: '490px', width: '300px', height: '300px', zIndex: 5 }, logoImg(300));
const SCR5 = [['🛋️', SAND], ['🦷', '#DDE4F1'], ['⚖️', '#E7DDF7'], ['🏋️', '#DCEBDF'], ['📚', '#FDE2C8'], ['☕', '#F8E1E4']];
const orb5 = SCR5.map(([e, c]) => E(S5, { width: '170px', height: '130px', borderRadius: '18px', background: '#fff', boxShadow: '0 16px 32px rgba(28,23,38,0.2)', zIndex: 4, overflow: 'hidden' }, `<div style="height:26px;background:${INK}"></div><div style="height:104px;background:${c};display:grid;place-items:center;font-size:56px">${e}</div>`));
const s5a = KH(S5, 940, 60, 'Build your [[business]] website');
const s5b = KH(S5, 1030, 60, 'with HeliosLabs ✨');
const cta5 = E(S5, { left: '290px', top: '1160px', width: '500px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '34px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 6 }, 'Websites · Apps · Software');

const SUBS = [
  [0.0, 6.9, 'Imagine a potential customer searching for your business, but finding no proper website to learn about your services.'],
  [7.1, 14.1, 'Your social media page might introduce your business, but customers often need more information before trusting you.'],
  [14.3, 19.3, 'A professional business website helps you showcase your services, display your work,'],
  [19.3, 23.6, 'share customer testimonials and make it easy for people to contact you.'],
  [23.6, 31.3, 'At HeliosLabs, we build professional websites designed around your brand, your services and your business goals.'],
  [31.5, 36.4, 'Make it easier for customers to find you, understand you and trust you.'],
  [36.6, 41.0, 'Build your business website with HeliosLabs.'],
];
const subBox = document.querySelector('#sub span');
window.seek = function (t) {
  orbs.forEach((o, k) => o.style.transform = `translate(${Math.sin(t * 0.3 + k * 2) * 70}px, ${Math.cos(t * 0.27 + k) * 60}px)`);
  // slice wipe
  { let on = false, u = 0; SC.slice(1).forEach(c => { if (t > c - 0.38 && t < c + 0.38) { on = true; u = (t - (c - 0.38)) / 0.76; } });
    vis(wipe, on); bands.forEach((b, k) => { const p = inout(clamp(u * 1.25 - k * 0.12)); b.style.transform = `rotate(-28deg) translate(${lerp(-2600, 2600, p)}px, ${600 + k * 420}px)`; }); }
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; const on = t >= s && t < next; S.style.display = on ? 'block' : 'none'; S.style.background = 'transparent'; });
  // ---- S0
  kin(s0a, t, 0.05); kin(s0b, t, 3.55);
  { pop(sb0, t, 0.1); const q = 'interior designer pune'; const n = Math.floor(clamp((t - 0.5) / 1.6) * q.length); sbQ.textContent = q.slice(0, n); sbC.style.left = (110 + sbQ.getBoundingClientRect().width + 6) + 'px'; sbC.style.opacity = Math.sin(t * 10) > 0 ? 1 : 0;
    { const u = ramp(t, 1.9, 1.6); const on = t > 1.8 && t < 3.6; vis(lens0, on); lens0.style.left = lerp(120, 700, u) + 'px'; lens0.style.top = (520 + Math.sin(u * Math.PI) * 80) + 'px'; lens0.style.transform = `scale(${bk(t, 1.8, 0.4)}) rotate(${u * 20}deg)`; }
    res0.forEach((r, k) => { const ts = 2.2 + k * 0.22; r.style.transform = `translateY(${(1 - clamp(sp(t, ts))) * 140}px) rotateX(${(1 - clamp(sp(t, ts))) * 40}deg)`; r.style.opacity = clamp((t - ts) / 0.2); vis(r, t > ts); });
    const gl = t > 3.94 && t < 4.6; vis(g404, t > 3.94); g404.style.transform = `translateX(${gl ? Math.sin(t * 90) * 8 : 0}px)`; web0.style.boxShadow = t > 3.94 ? `0 0 0 4px ${RED}` : `0 0 0 3px ${LIN}`;
    glitch0.forEach((g, k) => { vis(g, gl && Math.sin(t * 70 + k * 3) > 0.2); g.style.top = (((t * 1500 + k * 97) % 260)) + 'px'; g.style.left = (Math.sin(t * 50 + k) * 30) + 'px'; });
    res0[0].style.transform += gl ? ` translateX(${Math.sin(t * 80) * 6}px)` : ''; res0[0].style.filter = t > 4.6 ? `grayscale(${ramp(t, 4.6, 0.5) * 0.9}) opacity(${1 - ramp(t, 4.6, 0.5) * 0.35})` : 'none';
    res0[1].style.boxShadow = t > 5.2 ? `0 0 0 ${4 + 3 * Math.sin(t * 6)}px ${GRN}, 0 30px 60px rgba(31,157,85,0.25)` : '';
    { const u = ramp(t, 5.0, 1.3); vis(cust0, t > 4.7); vis(trail0, t > 5.0); const x = qb(820, 1060, 860, u), y = qb(700, 820, 980, u); cust0.style.left = (x - 60) + 'px'; cust0.style.top = (y - 60) + 'px'; cust0.style.transform = `scale(${bk(t, 4.7, 0.4)})`;
      let d = 'M820 700'; for (let i = 1; i <= 24; i++) { const w = Math.min(u, i / 24); d += ` L${qb(820, 1060, 860, w).toFixed(0)} ${qb(700, 820, 980, w).toFixed(0)}`; } tr0.setAttribute('d', d); tr0.style.strokeDashoffset = (-t * 40) + ''; } }
  // ---- S1
  kin(s1a, t, 7.3); kin(s1b, t, 10.7);
  { const p = bk(t, 7.25, 0.6); ph1.style.transform = `perspective(1400px) rotateY(${Math.sin(t * 0.9) * 18}deg) rotateX(${6 + Math.cos(t * 0.7) * 4}deg) scale(${p})`; vis(ph1, t > 7.25);
    ph1g.forEach((g, k) => g.style.transform = `scale(${bk(t, 7.6 + k * 0.08, 0.35)})`);
    qq1.forEach((q, k) => { const ts = 11.0 + k * 0.2; const a = t * 0.7 + k * Math.PI * 2 / 6; const r = 380 * clamp(sp(t, ts)); const x = 540 + Math.cos(a) * r, y = 780 + Math.sin(a) * r * 0.5;
      q.style.left = (x - q.offsetWidth / 2) + 'px'; q.style.top = (y - 34) + 'px'; q.style.zIndex = Math.sin(a) > 0 ? 8 : 4; q.style.transform = `scale(${(0.8 + 0.2 * (Math.sin(a) + 1) / 2) * clamp(sp(t, ts))})`; q.style.opacity = Math.sin(a) > 0 ? 1 : 0.6; vis(q, t > ts); });
    pop(gauge1, t, 12.6); const v = 0.32 * ramp(t, 12.9, 0.6) + Math.sin(t * 7) * 0.02 * clamp(t - 13); gA1.style.strokeDashoffset = 1 - v; gN1.style.transform = `rotate(${-90 + 180 * v}deg)`; gV1.innerHTML = `🤝 Trust: <span style="color:${RED}">${Math.round(v * 100)}%</span>`; }
  // ---- S2 build + fly-through
  kin(s2a, t, 14.5);
  { const z = ramp(t, 14.3, 0.7); site.style.transform = `perspective(1600px) rotateX(${(1 - z) * 25}deg) scale(${0.85 + 0.15 * z})`; site.style.opacity = clamp((t - 14.3) / 0.3);
    blks.forEach((b, k) => { const w = clamp((t - (b.ts - 0.3)) / 0.25), pnt = ramp(t, b.ts, 0.35), ct = ramp(t, b.ts + 0.2, 0.35);
      b.wire.style.opacity = w * (1 - pnt); b.paint.style.clipPath = `inset(0 ${(1 - pnt) * 100}% 0 0)`; b.inner.style.opacity = ct; b.inner.style.transform = `translateY(${(1 - ct) * 30}px)`; vis(b, t > b.ts - 0.3); });
    let y = 0; SCR.forEach(([ts, v], i) => { if (t > ts) { const prev = i ? SCR[i - 1][1] : 0; y = lerp(prev, v, ramp(t, ts, 0.7)); } }); pg.style.transform = `translateY(${-y}px)`;
    hs2.style.transform = `translateY(${Math.sin(t * 1.5) * 8}px) rotate(${Math.sin(t) * 4}deg)`; cta2.style.transform = `scale(${1 + 0.04 * Math.sin(t * 5)})`;
    svs.forEach((s, k) => s.style.transform = `translateY(${t > 16.6 ? -Math.max(0, Math.sin((t - 16.6 - k * 0.2) * 5)) * 22 * (t < 18 ? 1 : 0) : 0}px)`);
    wks.forEach((w, k) => { const ts = 18.3 + k * 0.1; const f = clamp((t - ts) / 0.35); w.style.transform = `perspective(600px) rotateY(${t > ts && f < 1 ? 180 * (1 - f) : 0}deg)`; });
    sts.forEach((s, k) => { const n = Math.floor(clamp((t - 19.6 - k * 0.3) / 0.8) * 5); s.textContent = '★'.repeat(n) + '☆'.repeat(5 - n); });
    cts.forEach((c, k) => c.style.transform = `scale(${t > 22.7 + k * 0.15 ? bump(t, 22.7 + k * 0.15, 0.35, 0.12) : 1})`);
    let lab = ''; LAB.forEach(([ts, s]) => { if (t > ts) lab = s; }); const lt = Math.max(...LAB.map(([ts]) => t > ts ? ts : -9));
    bTag.innerHTML = lab ? `<span style="display:inline-block;padding:14px 30px;border-radius:32px;background:${INK};color:#fff;font-size:30px;font-weight:800;transform:scale(${clamp(sp(t, lt))})">${lab}</span>` : '';
    { const P = [[16.4, 300, 980], [17.0, 300, 800], [18.2, 640, 820], [19.5, 380, 900], [22.6, 860, 1290], [23.0, 860, 1290]]; let x = 300, yy2 = 980;
      for (let j = 0; j < P.length; j++) { const [ts, px, py] = P[j], nx = P[j + 1]; if (t >= ts) { if (nx && t < nx[0]) { const q = inout(clamp((t - ts) / Math.min(0.7, nx[0] - ts))); x = lerp(px, nx[1], q); yy2 = lerp(py, nx[2], q); } else { x = px; yy2 = py; } } }
      cur2.style.left = x + 'px'; cur2.style.top = yy2 + 'px'; vis(cur2, t > 16.4 && t < 23.5);
      const rt = [17.0, 18.2, 19.5, 22.9].find(r => t > r && t < r + 0.6); vis(ring2, !!rt); if (rt) { const u = (t - rt) / 0.6; ring2.style.left = (x - u * 60) + 'px'; ring2.style.top = (yy2 - u * 60) + 'px'; ring2.style.width = ring2.style.height = (u * 120) + 'px'; ring2.style.opacity = 1 - u; } } }
  // ---- S3 studio
  kin(s3a, t, 23.8); kin(s3b, t, 27.2);
  { vis(lgw3, t > 24.0); animLogo(lg3, t, 24.0); lgw3.style.transform = `translateY(${Math.sin(t * 1.5) * 6}px)`;
    const m = bk(t, 25.6, 0.6); mock3.style.transform = `scale(${m})`; vis(mock3, t > 25.6);
    // brand: swatches fly from logo into mock & paint
    sw3.forEach((s, k) => { const ts = 27.5 + k * 0.12, u = clamp((t - ts) / 0.55); const on = t > ts; vis(s, on && u < 1); const tx = [540, 300, 300, 500, 540][k], ty = [580, 660, 720, 760, 640][k];
      s.style.left = (qb(540, 540 + (k - 2) * 220, tx, u) - 45) + 'px'; s.style.top = (qb(400, 300, ty, u) - 45) + 'px'; s.style.transform = `rotate(${u * 360}deg) scale(${1 - u * 0.5})`; });
    const br = t > 28.1; nv3.style.background = br ? TEAL : '#DDD6CA'; hr3.style.background = br ? SAND : '#EEE8DE'; hl3.style.background = br ? INK : '#D8D0C2'; hl23.style.background = br ? INK : '#D8D0C2'; bt3.style.background = br ? GOLD : '#C9C1B4';
    [nv3, hr3].forEach(e => e.style.transform = `scale(${br ? bump(t, 28.1, 0.35, 0.04) : 1})`);
    svc3.forEach((s, k) => { const ts = 29.1 + k * 0.15; s.style.transform = `translateY(${(1 - clamp(bk(t, ts, 0.45))) * -400}px)`; s.style.opacity = clamp((t - ts) / 0.15); });
    cl3.style.strokeDashoffset = 1 - ramp(t, 30.46, 0.8); ar3.style.opacity = clamp((t - 31.1) / 0.2); cv3.textContent = t > 30.46 ? `+${Math.round(120 * ramp(t, 30.46, 0.8))}% enquiries` : '';
    chip3.forEach((c, k) => pop(c, t, CHIP3[k][0], 1e9, `translateY(${Math.sin(t * 2 + k) * 5}px)`)); }
  // ---- S4 kinetic
  kin(s4a, t, 31.7);
  { wrd4.forEach((w, k) => { const ts = WRD[k][0]; const p = clamp(springS(t - ts, 2.2, 0.5), 0, 1.2); w.style.transform = `scale(${0.4 + 0.6 * p}) translateY(${(1 - clamp(p)) * 60}px)`; w.style.opacity = clamp((t - ts) / 0.15); vis(w, t > ts);
      w.querySelector('.ic').style.transform = `rotate(${Math.sin(t * 3 + k) * 10}deg) scale(${bump(t, ts + 0.1, 0.4, 0.3)})`; });
    { const u = clamp((t - 33.6) / 0.7); vis(sweep4, u > 0 && u < 1); sweep4.style.left = lerp(150, 830, u) + 'px'; }
    bulb4.style.opacity = t > 34.4 ? 0.5 + 0.5 * Math.sin((t - 34.4) * 8) * Math.exp(-(t - 34.4)) + 0.3 : 0;
    pop(tring4, t, 35.7); const v = ramp(t, 35.8, 0.7); tr4.style.strokeDashoffset = 1 - v * 0.95; tv4.textContent = Math.round(v * 95) + '%'; }
  // ---- S5
  { rays5.forEach((r, k) => { r.style.height = (Math.min(1, clamp((t - 36.7) / 0.6)) * (500 + (k % 3) * 120)) + 'px'; r.style.transform = `rotate(${k * 22.5 + t * 12}deg)`; });
    pop(endL, t, 36.75, 1e9, `rotate(${(1 - clamp(sp(t, 36.75))) * -14}deg) translateY(${Math.sin(t * 1.6) * 6}px)`);
    orb5.forEach((o, k) => { const a = t * 0.8 + k * Math.PI / 3; const r = 400 * clamp(sp(t, 37.0 + k * 0.08)); o.style.left = (540 + Math.cos(a) * r - 85) + 'px'; o.style.top = (640 + Math.sin(a) * r * 0.45 - 65) + 'px'; o.style.zIndex = Math.sin(a) > 0 ? 6 : 3; o.style.transform = `scale(${0.7 + 0.3 * (Math.sin(a) + 1) / 2}) rotate(${Math.cos(a) * 8}deg)`; vis(o, t > 37.0 + k * 0.08); });
    kin(s5a, t, 37.0); kin(s5b, t, 38.2); pop(cta5, t, 39.3); }
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p2 = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p2) * 50}% 0 ${(1 - p2) * 50}%)`; }
};
window.DURATION = 41.0;
window.seek(0);
</script>
</body>
</html>
