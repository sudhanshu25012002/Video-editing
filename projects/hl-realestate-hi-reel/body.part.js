// ===================== HeliosLabs · Real estate (Hinglish) v2 — isometric city, parallax push transitions, rich motion =====================
const RED = '#E5484D', SAF = '#E07A1F', TERR = '#B5532E', WAG = '#25D366', SKY = '#CFE3EE';
const SC = [0, 8.4, 13.6, 24.1, 36.1, 43.2];
const scenes = SC.map((s, k) => E(stage, { zIndex: 2 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5] = scenes;
const ramp = (t, a, d) => inout(clamp((t - a) / d));
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
const eob = (p) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };   // ease-out-back
const bk = (t, a, d = 0.5) => clamp(t < a ? 0 : eob(clamp((t - a) / d)), 0, 1.2);
function fadeUp(e, t, a, b = 1e9, dy = 60, extra = '') { const p = sp(t, a), q = clamp((t - b) / 0.3); e.style.opacity = clamp((t - a) / 0.25) * (1 - q); e.style.transform = `${extra} translateY(${(1 - p) * dy}px)`; e.style.visibility = (t < a || q >= 1) ? 'hidden' : 'visible'; }
const vis = (e, on) => e.style.visibility = on ? 'visible' : 'hidden';
// ---------- ambient parallax background (behind all scenes) ----------
const amb = E(stage, { inset: '0px', zIndex: 1, pointerEvents: 'none' });
const blobs = [[SAF, 520, -80, 200], [PUR, 420, 820, 1500], ['#F2C14E', 360, 700, 300], [TERR, 300, -60, 1300]].map(([c, s, x, y]) => E(amb, { left: x + 'px', top: y + 'px', width: s + 'px', height: s + 'px', borderRadius: '50%', background: c, opacity: 0.09, filter: 'blur(40px)' }));
const motes = Array.from({ length: 22 }, (_, k) => E(amb, { width: (6 + k % 4 * 3) + 'px', height: (6 + k % 4 * 3) + 'px', borderRadius: '50%', background: k % 3 ? SAF : PUR, opacity: 0.18 }));
// ---------- wave headline ----------
function WV(p, y, size, html, color = INK) { const e = E(p, { top: y + 'px', left: '0px', width: '1080px', textAlign: 'center', fontSize: size + 'px', fontWeight: 800, letterSpacing: '-0.03em', whiteSpace: 'nowrap', color, lineHeight: 1.1, zIndex: 20 });
  e.innerHTML = html.split(/(<[^>]+>)/).map(s => s.startsWith('<') ? s : [...s].map(ch => ch === ' ' ? ' ' : `<span class="c" style="display:inline-block">${ch}</span>`).join('')).join(''); e.cs = [...e.querySelectorAll('.c')]; return e; }
function wave(e, t, a, b = 1e9, st = 0.016) { const q = clamp((t - b) / 0.25); vis(e, !(t < a || q >= 1)); e.style.opacity = 1 - q;
  e.cs.forEach((c, i) => { const s = a + i * st, p = clamp(springS(t - s, 2.8, 0.5), 0, 1.25); c.style.transform = `translateY(${(1 - p) * 46}px) rotate(${(1 - clamp(p)) * 12}deg)`; c.style.opacity = clamp((t - s) / 0.12); }); }
// ---------- isometric building (SVG) ----------
function iso(w, d, h, c1, c2, c3, win = true) { const W = w + d, H = h + (w + d) / 2;
  const L = `0,${d / 2} ${d},${d} ${d},${d + h} 0,${d / 2 + h}`, R = `${d},${d} ${W},${d / 2 + 0 * 1 + (w - d) / 2 * 0} ${W},${h + d / 2 + 0} ${d},${d + h}`;
  const top = `0,${d / 2} ${w},0 ${W},${d / 2} ${d},${d}`;
  const rows = Math.max(1, Math.floor(h / 34)); let wins = '';
  if (win) for (let r = 0; r < rows; r++) for (let k = 0; k < 2; k++) { const y = d + 16 + r * 34 - k * 0; wins += `<rect x="${d + 10 + k * (w - 10) / 2 * 0.8}" y="${y - (k * (w) / 2 * 0.8) / 2 * 0 + (k ? -(w * 0.4) / 2 : 0) + 4}" width="${w * 0.22}" height="16" fill="#FFF6D6" opacity="${0.6 + 0.4 * ((r + k) % 2)}" transform="skewY(-26.5)" transform-origin="${d} ${d}"/>`; }
  return `<svg width="${W}" height="${H + 4}" viewBox="0 0 ${W} ${H + 4}" style="overflow:visible"><polygon points="${L}" fill="${c2}"/><polygon points="${d},${d} ${W},${d / 2} ${W},${d / 2 + h} ${d},${d + h}" fill="${c3}"/><polygon points="${top}" fill="${c1}"/>${wins}</svg>`; }
const pinSVG = (s, c = SAF) => `<svg width="${s}" height="${s * 1.3}" viewBox="0 0 40 52"><path d="M20 51 C20 51 3 31 3 19 A17 17 0 0 1 37 19 C37 31 20 51 20 51 Z" fill="${c}"/><circle cx="20" cy="19" r="7" fill="#fff"/></svg>`;
const HOMES = [['🏡', '3 BHK Villa', '₹1.2 Cr', '#FBE3C8'], ['🏢', '2 BHK Flat', '₹68 L', '#E3EEDF'], ['🏠', 'Independent House', '₹95 L', '#F6DCD2'], ['🏘️', 'Row House', '₹82 L', '#E8E0F4'], ['🏬', 'Shop / Office', '₹55 L', '#DCE7F3']];
const phoneShell = (p, x, y, w, h, z = 5) => E(p, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: (w * 0.14) + 'px', background: '#fff', overflow: 'hidden', zIndex: z, boxShadow: '0 40px 80px -30px rgba(28,23,38,0.5), 0 0 0 2px #E2D8C6' });

// ===================== S0: one-by-one WhatsApp sending =====================
const s0a = WV(S0, 170, 50, 'Real estate business mein hain? 🏠');
const s0b = WV(S0, 248, 48, 'Har customer ko <span style="color:#25A35A">WhatsApp</span> par photos…');
const house0 = E(S0, { left: '70px', top: '560px', zIndex: 4 }, iso(170, 120, 190, '#F6C08A', '#D9874A', '#B5532E'));
const roof0 = E(S0, { left: '160px', top: '470px', width: '90px', height: '90px', zIndex: 5, fontSize: '70px' }, '🏡');
const agent0 = E(S0, { left: '95px', top: '900px', width: '240px', zIndex: 5, textAlign: 'center' }, `<div style="width:150px;height:150px;margin:0 auto;border-radius:75px;background:#FBE3C8;font-size:90px;display:grid;place-items:center;box-shadow:0 0 0 6px #fff,0 16px 30px rgba(28,23,38,.2)">🧑‍💼</div><div style="margin-top:12px;font-size:28px;font-weight:900">You (agent)</div><div class="sw" style="position:absolute;left:170px;top:10px;font-size:44px">💦</div>`);
const sweat0 = agent0.querySelector('.sw');
const clock0 = E(S0, { left: '110px', top: '1180px', width: '200px', height: '200px', zIndex: 5 }, `<svg width="200" height="200"><circle cx="100" cy="100" r="86" fill="#fff" stroke="${INK}" stroke-width="8"/><line class="hm" x1="100" y1="100" x2="100" y2="50" stroke="${INK}" stroke-width="9" stroke-linecap="round" style="transform-origin:100px 100px"/><line class="mm" x1="100" y1="100" x2="100" y2="30" stroke="${SAF}" stroke-width="6" stroke-linecap="round" style="transform-origin:100px 100px"/><circle cx="100" cy="100" r="9" fill="${INK}"/></svg>`);
const clkH = clock0.querySelector('.hm'), clkM = clock0.querySelector('.mm');
const CUST = [[440, 430], [760, 470], [440, 880], [760, 920]];
const phones0 = CUST.map(([x, y], k) => { const p = phoneShell(S0, x, y, 260, 380, 6); p.innerHTML = `<div style="height:62px;background:#075E54;color:#fff;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:20px;font-weight:800"><span style="font-size:26px">${['👨', '👩', '🧔', '👵'][k]}</span>Customer ${k + 1}</div><div class="ms" style="position:absolute;left:0;top:62px;width:250px;height:298px;background:#ECE5DD"></div>`; p.ms = p.querySelector('.ms'); return p; });
const FLY = [1.5, 2.0, 2.5, 3.0, 3.5, 4.4, 4.9, 5.4, 5.9, 6.4];
const flies0 = FLY.map((ts, i) => E(S0, { width: '120px', height: '96px', borderRadius: '14px', background: HOMES[i % 5][3], fontSize: '54px', display: 'grid', placeItems: 'center', zIndex: 8, boxShadow: '0 10px 24px rgba(28,23,38,0.25)' }, HOMES[i % 5][0]));
const recv0 = FLY.map((ts, i) => { const ph = phones0[i % 4]; const n = Math.floor(i / 4) % 2; return E(ph.ms, { right: '10px', top: (10 + n * 140) + 'px', width: '150px', height: '124px', borderRadius: '14px 14px 3px 14px', background: '#DCF8C6', padding: '6px', boxSizing: 'border-box' }, `<div style="height:80px;border-radius:9px;background:${HOMES[i % 5][3]};display:grid;place-items:center;font-size:44px">${HOMES[i % 5][0]}</div><div style="font-size:14px;font-weight:800;margin-top:4px">${HOMES[i % 5][1]} <span style="color:#34B7F1">✓✓</span></div>`); });
const ask0 = phones0.map((ph, k) => E(S0, { left: (CUST[k][0] + 150) + 'px', top: (CUST[k][1] - 30) + 'px', padding: '10px 16px', borderRadius: '20px 20px 20px 4px', background: '#fff', boxShadow: '0 10px 22px rgba(28,23,38,.18)', fontSize: '22px', fontWeight: 800, zIndex: 9, whiteSpace: 'nowrap' }, ['Price?', 'Location?', 'More pics?', 'Available?'][k]));
const cnt0 = E(S0, { left: '70px', top: '420px', padding: '14px 22px', borderRadius: '26px', background: WAG, color: '#fff', fontSize: '28px', fontWeight: 900, zIndex: 9, whiteSpace: 'nowrap', boxShadow: '0 12px 26px rgba(37,211,102,.4)' }, '');

// ===================== S1: isometric city rises, pins drop, lines converge to website =====================
const s1a = WV(S1, 170, 58, 'Sochiye… 💭');
const s1b = WV(S1, 252, 50, 'saari properties <span style="color:#E07A1F">ek hi website</span> par!');
const ground1 = E(S1, { left: '40px', top: '520px', width: '1000px', height: '760px', zIndex: 2 }, `<svg width="1000" height="760"><polygon points="500,40 980,300 500,560 20,300" fill="#EADFCB"/><polygon points="500,560 980,300 980,330 500,590" fill="#D8C8AE"/><polygon points="20,300 500,560 500,590 20,330" fill="#E2D3BA"/>${Array.from({ length: 5 }, (_, i) => `<line x1="${20 + i * 120}" y1="${300 - i * 65}" x2="${500 + i * 120}" y2="${560 - i * 65}" stroke="#fff" stroke-width="6" opacity=".7"/>`).join('')}</svg>`);
const BLD = [[220, 900, 80, 60, 120, ['#F6C08A', '#D9874A', '#B5532E']], [360, 820, 70, 60, 170, ['#C9D8F0', '#8FA9D6', '#6B86B8']], [520, 760, 90, 70, 210, ['#E6D3F4', '#B79AD6', '#8F6DBA']], [670, 850, 80, 70, 120, ['#CFE8D2', '#8EC296', '#6AA273']], [820, 920, 70, 60, 150, ['#F6D2C8', '#DB9A87', '#BD7562']], [450, 990, 80, 60, 100, ['#FBE3C8', '#E3B07C', '#C38A52']], [640, 1040, 70, 60, 90, ['#DCE7F3', '#9DB6D2', '#7895B6']]];
const blds1 = BLD.map(([x, y, w, d, h, c], k) => { const e = E(S1, { left: (x - (w + d) / 2) + 'px', top: (y - h - (w + d) / 2) + 'px', zIndex: 3 + Math.round(y / 100), transformOrigin: '50% 100%' }, iso(w, d, h, c[0], c[1], c[2])); e.base = [x, y - h - (w + d) / 4]; return e; });
const pins1 = BLD.map(([x, y, w, d, h], k) => E(S1, { left: (x - 26) + 'px', top: (y - h - (w + d) / 2 - 80) + 'px', width: '52px', height: '68px', zIndex: 30 }, pinSVG(52, k % 2 ? TERR : SAF)));
const rings1 = BLD.map(([x, y, w, d, h]) => E(S1, { left: x + 'px', top: (y - h - (w + d) / 2 - 12) + 'px', width: '0px', height: '0px', borderRadius: '50%', border: `4px solid ${SAF}`, zIndex: 29 }));
const lines1 = E(S1, { left: '0px', top: '0px', width: '1080px', height: '1920px', zIndex: 31 }, `<svg width="1080" height="1920">${BLD.map(([x, y, w, d, h]) => `<path class="ln" d="M${x} ${y - h - (w + d) / 2 - 20} Q ${(x + 540) / 2} ${y - 200} 540 1250" fill="none" stroke="${SAF}" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round"/>`).join('')}</svg>`);
const ln1 = [...lines1.querySelectorAll('.ln')];
const site1 = E(S1, { left: '190px', top: '1230px', width: '700px', height: '250px', borderRadius: '30px', background: '#fff', boxShadow: '0 30px 60px rgba(28,23,38,0.3)', zIndex: 32, overflow: 'hidden' }, `<div style="height:62px;background:${TERR};color:#fff;display:flex;align-items:center;padding:0 22px;font-size:24px;font-weight:900">🏠 sharmaproperties.in</div><div style="padding:14px;display:grid;grid-template-columns:repeat(5,1fr);gap:10px">${HOMES.map(h => `<div class="tn" style="height:150px;border-radius:14px;background:${h[3]};display:grid;place-items:center;font-size:56px">${h[0]}</div>`).join('')}</div>`);
const tn1 = [...site1.querySelectorAll('.tn')];

// ===================== S2: inside the website =====================
const s2a = WV(S2, 160, 46, 'Customers <span style="color:#E07A1F">explore</span>, photos dekhein,');
const s2b = WV(S2, 232, 46, 'details check karein & <span class="pur">enquire</span> 📩');
const br2 = E(S2, { left: '50px', top: '330px', width: '980px', height: '1090px', overflow: 'hidden', transformOrigin: '50% 30%' }, `<div style="height:60px;background:#F1EEE8;display:flex;align-items:center;gap:9px;padding-left:22px">${['#E5484D', '#E8A33D', '#1F9D55'].map(c => `<div style="width:14px;height:14px;border-radius:7px;background:${c}"></div>`).join('')}<div class="mono" style="margin-left:14px;width:760px;height:36px;border-radius:18px;background:#fff;font-size:20px;color:${MUT};display:flex;align-items:center;padding-left:18px;box-sizing:border-box">🔒 sharmaproperties.in/properties</div></div>
  <div style="height:76px;background:${TERR};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:28px;font-weight:900">🏠 SHARMA PROPERTIES<span style="margin-left:auto;font-size:21px;font-weight:700;opacity:.9">Buy · Rent · Sell</span></div>
  <div class="mp" style="position:absolute;left:0;top:136px;width:430px;height:954px;overflow:hidden;background:#F2E6D3"></div>
  <div class="ls" style="position:absolute;left:450px;top:152px;width:510px;perspective:900px"></div>
  <div class="dt" style="position:absolute;left:0;top:136px;width:980px;height:954px;background:#fff;overflow:hidden"></div>`, 'card');
const mp2 = br2.querySelector('.mp'), ls2 = br2.querySelector('.ls'), dt2 = br2.querySelector('.dt');
mp2.innerHTML = `<svg width="430" height="954" style="position:absolute;left:0;top:0">${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${i * 130 + 30} C 150 ${i * 130 - 20}, 280 ${i * 130 + 70}, 430 ${i * 130 + 10}" stroke="#fff" stroke-width="${i % 3 ? 9 : 18}" fill="none"/>`).join('')}${[60, 200, 330].map(x => `<path d="M${x} 0 L ${x - 50} 954" stroke="#fff" stroke-width="12"/>`).join('')}<path d="M260 0 Q 380 300 430 330 L 430 0 Z" fill="${SKY}"/><circle cx="90" cy="760" r="60" fill="#D7E8C9"/></svg>`;
const MP = [[100, 220], [300, 160], [220, 440], [340, 620], [130, 740]];
const mpins = MP.map(([x, y], k) => E(mp2, { left: (x - 24) + 'px', top: (y - 62) + 'px', width: '48px', height: '62px' }, pinSVG(48, k ? SAF : TERR)));
const mring = E(mp2, { width: '0px', height: '0px', borderRadius: '50%', border: `4px solid ${TERR}` });
const rows2 = HOMES.slice(0, 4).map((h, k) => E(ls2, { left: '0px', top: (k * 228) + 'px', width: '510px', height: '210px', borderRadius: '22px', background: '#fff', boxShadow: '0 0 0 2px #E2D8C6', transformOrigin: '0% 50%' }, `<div style="position:absolute;left:12px;top:12px;width:186px;height:186px;border-radius:16px;background:${h[3]};display:grid;place-items:center;font-size:88px">${h[0]}</div><div style="position:absolute;left:216px;top:34px;font-size:28px;font-weight:900">${h[1]}</div><div style="position:absolute;left:216px;top:82px;font-size:30px;font-weight:900;color:${TERR}">${h[2]}</div><div style="position:absolute;left:216px;top:134px;font-size:22px;color:${MUT};font-weight:700">📍 Nagpur · ${['1,600', '1,050', '1,400', '1,250'][k]} sqft</div>`));
dt2.innerHTML = `<div class="gl" style="position:relative;height:430px;overflow:hidden"><div class="gs" style="position:absolute;left:0;top:0;width:2940px;height:430px;display:flex">${[['🏡', '#FBE3C8'], ['🛋️', '#F6DCD2'], ['🛏️', '#E3EEDF']].map(([e, c]) => `<div style="width:980px;height:430px;background:${c};display:grid;place-items:center;overflow:hidden"><span class="kb" style="font-size:250px;display:block">${e}</span></div>`).join('')}</div><div class="gd" style="position:absolute;left:0;width:980px;bottom:16px;display:flex;justify-content:center;gap:10px">${[0, 1, 2].map(() => `<span style="width:16px;height:16px;border-radius:8px;background:#fff;display:block"></span>`).join('')}</div><div style="position:absolute;right:18px;top:16px;padding:8px 16px;border-radius:16px;background:#0008;color:#fff;font-size:22px;font-weight:800">📷 12 photos</div></div>
  <div style="position:absolute;left:34px;top:450px;font-size:42px;font-weight:900">3 BHK Villa · Civil Lines</div>
  <div class="dp" style="position:absolute;left:34px;top:506px;font-size:54px;font-weight:900;color:${TERR};font-variant-numeric:tabular-nums"></div>
  <div class="dd" style="position:absolute;left:34px;top:590px;width:440px;display:grid;grid-template-columns:1fr 1fr;gap:12px">${[['🛏️', '3 Bedrooms'], ['📐', '1,600 sqft'], ['🚗', 'Parking'], ['🌳', 'Garden']].map(([e, s]) => `<div class="sc" style="height:80px;border-radius:18px;background:#FBF4EA;display:flex;align-items:center;gap:10px;padding-left:16px;font-size:25px;font-weight:800">${e} ${s}</div>`).join('')}</div>
  <div class="fm" style="position:absolute;left:500px;top:450px;width:446px;border-radius:24px;box-shadow:0 0 0 2px #E2D8C6;padding:22px;box-sizing:border-box"><div style="font-size:28px;font-weight:900">📩 Enquire now</div>${['Name', 'Phone'].map(l => `<div class="fi" style="margin-top:14px;height:62px;border-radius:14px;background:#FBF4EA;display:flex;align-items:center;padding-left:16px;font-size:25px;color:${MUT};font-weight:700">${l}</div>`).join('')}<div class="sb" style="margin-top:16px;height:72px;border-radius:20px;background:${TERR};color:#fff;font-size:28px;font-weight:800;display:grid;place-items:center">Send enquiry ✈️</div></div>
  <div class="ok" style="position:absolute;left:290px;top:300px;width:400px;height:260px;border-radius:30px;background:#fff;box-shadow:0 30px 60px rgba(28,23,38,0.3);text-align:center;z-index:5"><div style="margin:34px auto 0;width:100px;height:100px;border-radius:50px;background:${GRN};color:#fff;font-size:58px;font-weight:900;display:grid;place-items:center">✓</div><div style="margin-top:14px;font-size:32px;font-weight:900">Enquiry received!</div></div>`;
const gs2 = dt2.querySelector('.gs'), kb2 = [...dt2.querySelectorAll('.kb')], gd2 = [...dt2.querySelector('.gd').children], dp2 = dt2.querySelector('.dp'), sc2 = [...dt2.querySelectorAll('.sc')], fi2 = [...dt2.querySelectorAll('.fi')], sb2 = dt2.querySelector('.sb'), ok2 = dt2.querySelector('.ok');
const exp2 = E(S2, { borderRadius: '22px', background: '#FBE3C8', zIndex: 6, display: 'grid', placeItems: 'center', fontSize: '88px' }, '🏡');
const cur2 = E(S2, { width: '64px', height: '64px', zIndex: 12 }, `<svg width="64" height="64" viewBox="0 0 40 40"><path d="M4 3 L4 31 L11.5 24 L16.5 35 L21.5 33 L16.5 22.5 L27 22.5 Z" fill="${INK}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>`);
const plane2 = E(S2, { fontSize: '64px', zIndex: 13 }, '✈️');
const trail2 = E(S2, { left: '0px', top: '0px', width: '1080px', height: '1920px', zIndex: 12 }, `<svg width="1080" height="1920"><path class="tr" fill="none" stroke="${SAF}" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/></svg>`);
const tr2 = trail2.querySelector('.tr');
const inbox2 = E(S2, { left: '860px', top: '1450px', padding: '14px 22px', borderRadius: '26px', background: INK, color: '#fff', fontSize: '26px', fontWeight: 800, zIndex: 11, whiteSpace: 'nowrap' }, '📥 Agent inbox <span class="n" style="display:inline-block;margin-left:8px;min-width:36px;height:36px;border-radius:18px;background:#E5484D;text-align:center;line-height:36px">0</span>');
const inN2 = inbox2.querySelector('.n');
const conf2 = Array.from({ length: 30 }, (_, k) => E(S2, { width: '14px', height: '22px', borderRadius: '4px', background: [SAF, PUR, GRN, '#F2C14E', TERR][k % 5], zIndex: 14 }));
const TAG2 = [[14.8, '🗺️ Explore'], [16.6, '📷 Photos'], [18.4, '💰 Price & details'], [20.3, '📩 Direct enquiry']];
const tag2 = E(S2, { left: '50px', width: '800px', top: '1450px', display: 'flex', gap: '10px', zIndex: 5 }, TAG2.map(([, s]) => `<span class="tg" style="padding:12px 18px;border-radius:26px;background:#fff;box-shadow:0 0 0 2px #E2D8C6;font-size:23px;font-weight:800;white-space:nowrap">${s}</span>`).join(''));
const tgs2 = [...tag2.querySelectorAll('.tg')];

// ===================== S3: HeliosLabs builds — laptop hub + feature tiles with mini animations =====================
const s3a = WV(S3, 160, 50, 'At <span class="pur">HeliosLabs</span>, hum banate hain');
const s3b = WV(S3, 236, 44, 'real estate ke liye <span style="color:#E07A1F">professional websites</span>');
const hub3 = E(S3, { left: '340px', top: '760px', width: '400px', height: '300px', zIndex: 5 }, `<div style="position:absolute;left:20px;top:0;width:360px;height:230px;border-radius:20px;background:${INK};padding:12px;box-sizing:border-box"><div style="width:100%;height:100%;border-radius:10px;background:#fff;display:grid;place-items:center"><div class="lg" style="width:120px;height:120px;position:relative"></div></div></div><div style="position:absolute;left:0;top:226px;width:400px;height:26px;border-radius:0 0 18px 18px;background:#C9C1B4"></div>`);
const lg3 = logoSVG(120); hub3.querySelector('.lg').appendChild(lg3);
const halo3 = E(S3, { left: '540px', top: '880px', width: '0px', height: '0px', borderRadius: '50%', border: `4px solid ${PUR}`, zIndex: 4 });
const FT = [[29.98, 'Property listings', 80, 360], [31.3, 'Search filters', 600, 360], [32.5, 'Detailed pages', 80, 1100], [34.4, 'Enquiry forms', 600, 1100]];
const ft3 = FT.map(([ts, n, x, y], k) => E(S3, { left: x + 'px', top: y + 'px', width: '400px', height: '330px', zIndex: 6, overflow: 'hidden' }, `<div class="vz" style="position:absolute;left:20px;top:20px;width:360px;height:210px;border-radius:20px;background:#FBF4EA;overflow:hidden"></div><div style="position:absolute;left:0;width:400px;top:250px;text-align:center;font-size:36px;font-weight:900">${n}</div>`, 'card'));
const vz = ft3.map(f => f.querySelector('.vz'));
const lst3 = [0, 1, 2, 3, 4, 5].map(k => E(vz[0], { left: (14 + (k % 3) * 116) + 'px', width: '104px', height: '86px', borderRadius: '12px', background: HOMES[k % 5][3], fontSize: '44px', display: 'grid', placeItems: 'center' }, HOMES[k % 5][0]));
vz[1].innerHTML = ['BHK', 'Budget', 'Area'].map((l, k) => `<div style="position:absolute;left:20px;top:${22 + k * 64}px;font-size:20px;font-weight:800;color:${MUT}">${l}</div><div style="position:absolute;left:110px;top:${32 + k * 64}px;width:220px;height:10px;border-radius:5px;background:#E6DACA"><div class="fl" style="height:10px;border-radius:5px;background:${SAF}"></div><div class="kn" style="position:absolute;top:-9px;width:28px;height:28px;border-radius:14px;background:#fff;box-shadow:0 0 0 4px ${SAF}"></div></div>`).join('');
const fl3 = [...vz[1].querySelectorAll('.fl')], kn3 = [...vz[1].querySelectorAll('.kn')];
vz[2].innerHTML = `<div class="pg" style="position:absolute;left:0;top:0;width:360px"><div style="height:120px;background:#FBE3C8;display:grid;place-items:center;font-size:70px">🏡</div><div style="margin:12px 16px;font-size:22px;font-weight:900">3 BHK Villa · ₹1.2 Cr</div>${[1, 2, 3, 4, 5].map(i => `<div style="margin:8px 16px;height:16px;width:${300 - i * 30}px;border-radius:8px;background:#E6DACA"></div>`).join('')}<div style="margin:12px 16px;display:flex;gap:8px">${['🛏️', '📐', '🚗'].map(e => `<div style="width:60px;height:60px;border-radius:14px;background:#fff;display:grid;place-items:center;font-size:30px">${e}</div>`).join('')}</div></div>`;
const pg3 = vz[2].querySelector('.pg');
vz[3].innerHTML = `<div style="position:absolute;left:30px;top:30px;width:300px;height:150px"><div class="env" style="position:absolute;left:100px;top:20px;font-size:100px">✉️</div></div>`;
const env3 = vz[3].querySelector('.env');
const lines3 = E(S3, { left: '0px', top: '0px', width: '1080px', height: '1920px', zIndex: 3 }, `<svg width="1080" height="1920">${FT.map(([, , x, y]) => `<path class="l3" d="M540 900 L ${x + 200} ${y + 165}" stroke="${PUR}" stroke-width="5" stroke-dasharray="1" pathLength="1" stroke-dashoffset="1"/>`).join('')}</svg>`);
const l3 = [...lines3.querySelectorAll('.l3')];

// ===================== S4: WhatsApp box shatters → globe of reach =====================
const s4a = WV(S4, 170, 48, 'Properties ko sirf <span style="color:#25A35A">WhatsApp</span> tak');
const s4b = WV(S4, 246, 48, '<span style="color:#E5484D">limited</span> mat rakhiye ✋');
const box4 = E(S4, { left: '390px', top: '640px', width: '300px', height: '300px', borderRadius: '34px', border: `8px solid ${INK}`, boxSizing: 'border-box', zIndex: 6 }, `<div class="wa" style="position:absolute;left:62px;top:62px;width:160px;height:160px;border-radius:44px;background:${WAG};display:grid;place-items:center;font-size:96px;color:#fff">✆</div>`);
const wa4 = box4.querySelector('.wa');
const shards4 = Array.from({ length: 26 }, (_, k) => E(S4, { left: '540px', top: '790px', width: (18 + k % 4 * 10) + 'px', height: (10 + k % 3 * 8) + 'px', background: k % 3 ? INK : WAG, borderRadius: '3px', zIndex: 7 }));
const s4c = WV(S4, 170, 48, 'Unhe dijiye ek <span style="color:#E07A1F">professional</span>');
const s4d = WV(S4, 246, 48, '<span style="color:#E07A1F">online presence</span> 🌍');
const globe4 = E(S4, { left: '290px', top: '520px', width: '500px', height: '500px', zIndex: 5 }, `<svg width="500" height="500"><defs><radialGradient id="gg" cx="35%" cy="30%"><stop offset="0" stop-color="#FFE3C2"/><stop offset="1" stop-color="${SAF}"/></radialGradient></defs><circle cx="250" cy="250" r="220" fill="url(#gg)"/>${[0, 1, 2, 3, 4, 5].map(i => `<ellipse class="mer" cx="250" cy="250" rx="60" ry="220" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>`).join('')}${[-140, -70, 0, 70, 140].map(y => `<ellipse cx="250" cy="${250 + y}" rx="${Math.sqrt(220 * 220 - y * y)}" ry="${Math.sqrt(220 * 220 - y * y) * 0.18}" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>`).join('')}</svg>`);
const mers4 = [...globe4.querySelectorAll('.mer')];
const orb4 = HOMES.map((h, k) => E(S4, { width: '150px', height: '150px', borderRadius: '24px', background: '#fff', boxShadow: '0 16px 32px rgba(28,23,38,0.2)', zIndex: 8, display: 'grid', placeItems: 'center', fontSize: '76px' }, h[0]));
const reach4 = ['📱 Mobile', '🔎 Google', '🌍 Anywhere', '🕐 24/7'].map((s, k) => E(S4, { left: (100 + k * 225) + 'px', top: '1200px', padding: '14px 18px', borderRadius: '24px', background: '#fff', boxShadow: '0 12px 28px rgba(28,23,38,0.14)', fontSize: '26px', fontWeight: 800, zIndex: 9, whiteSpace: 'nowrap' }, s));

// ===================== S5: CTA =====================
const sky5 = E(S5, { left: '90px', top: '700px', width: '900px', height: '380px', zIndex: 2, opacity: 0.55 });
const sk5 = [[30, 70, 60, 150, ['#F6C08A', '#D9874A', '#B5532E']], [170, 80, 60, 220, ['#C9D8F0', '#8FA9D6', '#6B86B8']], [330, 70, 60, 170, ['#E6D3F4', '#B79AD6', '#8F6DBA']], [470, 80, 70, 250, ['#CFE8D2', '#8EC296', '#6AA273']], [630, 70, 60, 160, ['#F6D2C8', '#DB9A87', '#BD7562']], [760, 70, 60, 200, ['#FBE3C8', '#E3B07C', '#C38A52']]].map(([x, w, d, h, c]) => E(sky5, { left: x + 'px', bottom: '0px', transformOrigin: '50% 100%' }, iso(w, d, h, c[0], c[1], c[2])));
const rings5 = [0, 1, 2].map(k => E(S5, { left: '540px', top: '700px', width: '0px', height: '0px', borderRadius: '50%', border: `5px solid ${SAF}`, zIndex: 3 }));
const pinBig = E(S5, { left: '450px', top: '330px', width: '180px', height: '234px', zIndex: 5 }, pinSVG(180, SAF));
const endL = E(S5, { left: '405px', top: '560px', width: '270px', height: '270px', zIndex: 4 }, logoImg(270));
const s5a = WV(S5, 1110, 56, 'Build your <span style="color:#E07A1F">real estate website</span>');
const s5b = WV(S5, 1196, 58, 'with <span class="pur">HeliosLabs</span> 🏡');

const SUBS = [
  [0.0, 8.3, 'Aap real estate business mein hain, lekin abhi bhi har customer ko property ki photos aur details WhatsApp par individually bhejte hain?'],
  [8.4, 13.5, 'Sochiye, agar aapki saari properties ek hi website par available hon.'],
  [13.6, 24.0, 'Jahan customers properties explore kar sakein, photos dekh sakein, price aur details check kar sakein aur directly enquiry kar sakein.'],
  [24.1, 29.6, 'At HeliosLabs, hum real estate businesses ke liye professional websites banate hain,'],
  [29.6, 36.0, 'jisme property listings, search filters, detailed property pages aur enquiry forms jaise features hote hain.'],
  [36.1, 39.6, 'Apni properties ko sirf WhatsApp tak limited mat rakhiye.'],
  [39.6, 43.1, 'Unhe ek professional online presence dijiye.'],
  [43.2, 48.4, 'Build your real estate website with HeliosLabs.'],
];
const subBox = document.querySelector('#sub span');
const qbez = (a, c, b, u) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * c + u * u * b;
window.seek = function (t) {
  // ambient parallax
  blobs.forEach((b, k) => b.style.transform = `translate(${Math.sin(t * 0.3 + k) * 60}px, ${Math.cos(t * 0.25 + k * 2) * 50}px)`);
  motes.forEach((m, k) => { const y = (1980 - ((t * (18 + k * 3) + k * 211) % 2100)); m.style.left = ((k * 149) % 1040 + Math.sin(t + k) * 20) + 'px'; m.style.top = y + 'px'; });
  // parallax push: outgoing scene moves up & back with depth while the next rises from below
  let prevK = -1, p = 0; SC.slice(1).forEach((c, i) => { if (t >= c - 0.0 && t < c + 0.55) { prevK = i; p = inout(clamp((t - c) / 0.55)); } });
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; const cur = t >= s && t < next; const on = cur || k === prevK; vis(S, on); S.style.display = on ? 'block' : 'none'; S.style.background = 'transparent';
    if (k === prevK) { S.style.zIndex = 40; S.style.transform = `translateY(${-p * 700}px) scale(${1 - p * 0.25})`; S.style.opacity = 1 - p; }
    else if (cur) { const q = s > 0 ? inout(clamp((t - s) / 0.55)) : 1; S.style.zIndex = 30; S.style.transform = `translateY(${(1 - q) * 900}px) scale(${0.92 + 0.08 * q})`; S.style.opacity = 1; } });
  // ---- S0
  wave(s0a, t, 0.1); wave(s0b, t, 2.2);
  { pop(house0, t, 0.15, 1e9, `translateY(${Math.sin(t * 2) * 4}px)`); pop(roof0, t, 0.35, 1e9, `translateY(${(1 - clamp(sp(t, 0.35))) * -200}px)`);
    fadeUp(agent0, t, 0.5, 1e9, 80); sweat0.style.opacity = t > 4.8 ? 0.5 + 0.5 * Math.sin(t * 8) : 0; sweat0.style.transform = `translateY(${((t * 60) % 40)}px)`;
    pop(clock0, t, 0.7); clkH.style.transform = `rotate(${t * 60}deg)`; clkM.style.transform = `rotate(${t * 720}deg)`;
    phones0.forEach((ph, k) => pop(ph, t, 0.6 + k * 0.12, 1e9, `rotate(${[-4, 3, -2, 4][k] + Math.sin(t * 1.5 + k) * 1.5}deg)`));
    flies0.forEach((f, i) => { const ts = FLY[i], u = clamp((t - ts) / 0.55), on = t > ts && u < 1; vis(f, on); if (!on) return; const [tx, ty] = CUST[i % 4]; const x = qbez(260, 400, tx + 100, inout(u)), y = qbez(640, 300, ty + 120, inout(u)); f.style.left = (x - 60) + 'px'; f.style.top = (y - 48) + 'px'; f.style.transform = `rotate(${u * 360}deg) scale(${1 - u * 0.4})`; });
    recv0.forEach((r, i) => pop(r, t, FLY[i] + 0.55));
    ask0.forEach((a, k) => pop(a, t, 3.0 + k * 0.6, 1e9, `translateY(${Math.sin(t * 3 + k) * 5}px)`));
    const n = FLY.filter(f => t > f + 0.55).length; cnt0.textContent = `📤 Sent ${n}× · one by one`; pop(cnt0, t, 1.6, 1e9, `scale(${n ? bump(t, FLY[n - 1] + 0.55, 0.3, 0.12) : 1})`);
    S0.style.filter = t > 6.9 && t < 8.4 ? `saturate(${1 - ramp(t, 6.9, 0.8) * 0.6})` : 'none'; }
  // ---- S1
  wave(s1a, t, 8.55); wave(s1b, t, 9.6);
  { const g = clamp((t - 8.5) / 0.4); ground1.style.transform = `scale(${0.6 + 0.4 * eob(g)})`; ground1.style.opacity = g;
    blds1.forEach((b, k) => { const ts = 8.75 + k * 0.17; const p2 = bk(t, ts, 0.55); b.style.transform = `scaleY(${p2})`; vis(b, t > ts); });
    pins1.forEach((pn, k) => { const ts = 9.9 + k * 0.16; const d = clamp(springS(t - ts, 2.6, 0.42), 0, 1.3); vis(pn, t > ts); pn.style.transform = `translateY(${(1 - d) * -360}px)`;
      const r = rings1[k], u = clamp((t - ts - 0.25) / 0.8); vis(r, u > 0 && u < 1); r.style.width = r.style.height = (u * 130) + 'px'; r.style.margin = `${-u * 65}px 0 0 ${-u * 65}px`; r.style.opacity = 1 - u; });
    ln1.forEach((l, k) => { const u = ramp(t, 11.6 + k * 0.05, 0.6); l.style.strokeDashoffset = (-t * 60) + 'px'; l.style.opacity = u; l.setAttribute('stroke-dasharray', `14 10`); l.style.clipPath = `inset(0 0 ${(1 - u) * 100}% 0)`; });
    const s = bk(t, 12.0, 0.6); site1.style.transform = `translateY(${(1 - clamp(s)) * 300}px) scale(${s})`; vis(site1, t > 12.0);
    tn1.forEach((n2, k) => n2.style.transform = `scale(${bk(t, 12.4 + k * 0.08, 0.4)})`); }
  // ---- S2
  wave(s2a, t, 13.8); wave(s2b, t, 18.3);
  { const z = ramp(t, 13.6, 0.9); br2.style.transform = `scale(${0.75 + 0.25 * z}) rotateX(${(1 - z) * 12}deg)`; br2.style.opacity = clamp((t - 13.6) / 0.3);
    mpins.forEach((m, k) => { const ts = 14.0 + k * 0.12; const d = clamp(springS(t - ts, 2.6, 0.45), 0, 1.3); m.style.transform = `translateY(${(1 - d) * -200 + (t > 14.8 ? -Math.max(0, Math.sin((t - 14.8 - k * 0.18) * 6)) * 14 : 0)}px)`; vis(m, t > ts); });
    { const u = ((t - 14.8) % 1.0); const on = t > 14.8 && t < 16.2; vis(mring, on); mring.style.left = (MP[0][0] - u * 60) + 'px'; mring.style.top = (MP[0][1] - 20 - u * 60) + 'px'; mring.style.width = mring.style.height = (u * 120) + 'px'; mring.style.opacity = 1 - u; }
    rows2.forEach((r, k) => { const ts = 14.3 + k * 0.15, p2 = clamp(sp(t, ts)); r.style.transform = `rotateY(${(1 - p2) * -70}deg)`; r.style.opacity = p2; r.style.boxShadow = k === 0 && t > 15.9 && t < 16.3 ? `0 0 0 5px ${SAF}` : '0 0 0 2px #E2D8C6'; });
    // cursor path: map → first card → (detail) → form
    { const P = [[13.9, 300, 700], [14.8, 200, 600], [15.6, 640, 640], [16.05, 640, 620], [19.3, 760, 980], [19.6, 760, 980], [20.7, 780, 1150], [20.88, 780, 1150], [21.6, 780, 1150]]; let x = 300, y = 700;
      for (let j = 0; j < P.length; j++) { const [ts, px, py] = P[j], nx = P[j + 1]; if (t >= ts) { if (nx && t < nx[0]) { const q = inout(clamp((t - ts) / Math.min(0.6, nx[0] - ts))); x = lerp(px, nx[1], q); y = lerp(py, nx[2], q); } else { x = px; y = py; } } }
      cur2.style.left = x + 'px'; cur2.style.top = y + 'px'; vis(cur2, (t > 13.9 && t < 16.4) || (t > 19.2 && t < 21.6)); cur2.style.transform = `scale(${(Math.abs(t - 16.05) < 0.12 || Math.abs(t - 20.88) < 0.12) ? 0.8 : 1})`; }
    // shared-element expand: card image grows into the gallery
    { const u = ramp(t, 16.15, 0.5); const on = t > 16.1 && t < 16.75; vis(exp2, on); const a = [512, 642, 186, 186], b = [50, 466, 980, 430];
      exp2.style.left = lerp(a[0], b[0], u) + 'px'; exp2.style.top = lerp(a[1], b[1], u) + 'px'; exp2.style.width = lerp(a[2], b[2], u) + 'px'; exp2.style.height = lerp(a[3], b[3], u) + 'px'; exp2.style.fontSize = lerp(88, 250, u) + 'px'; }
    vis(dt2, t > 16.6); dt2.style.opacity = clamp((t - 16.6) / 0.15);
    const gi = t < 17.1 ? 0 : t < 17.7 ? ramp(t, 17.1, 0.35) : 1 + ramp(t, 17.7, 0.35); gs2.style.transform = `translateX(${-gi * 980}px)`; gd2.forEach((g, k) => g.style.opacity = Math.round(gi) === k ? 1 : 0.45);
    kb2.forEach((k2, i) => k2.style.transform = `scale(${1 + 0.12 * clamp((t - 16.6 - i * 0.5) / 2)}) translateX(${Math.sin(t * 0.6 + i) * 18}px)`);
    { const v = 1.2 * ramp(t, 18.4, 0.7); dp2.textContent = t < 18.4 ? '₹ —' : `₹${v.toFixed(2)} Cr`; dp2.style.transform = `scale(${bump(t, 19.1, 0.35, 0.15)})`; }
    sc2.forEach((s, k) => s.style.transform = `scale(${bk(t, 18.7 + k * 0.12, 0.4)})`);
    fi2.forEach((f, k) => { const s = ['Rahul Verma', '98xxx xxx21'][k]; const n = Math.floor(clamp((t - 19.7 - k * 0.5) / 0.4) * s.length); f.textContent = n > 0 ? s.slice(0, n) + (n < s.length ? '|' : '') : ['Name', 'Phone'][k]; f.style.color = n > 0 ? INK : MUT; f.style.boxShadow = n > 0 && n < s.length ? `0 0 0 3px ${SAF}` : 'none'; });
    sb2.style.transform = `scale(${press(t, 20.88)})`; sb2.style.background = t > 20.88 ? INK : TERR;
    { const u = clamp((t - 20.95) / 0.75); const on = t > 20.95 && u < 1; vis(plane2, on); vis(trail2, on || (t > 20.95 && t < 21.9)); const x = qbez(780, 1000, 930, u), y = qbez(1110, 700, 1470, u);
      plane2.style.left = (x - 32) + 'px'; plane2.style.top = (y - 32) + 'px'; plane2.style.transform = `rotate(${lerp(-30, 60, u)}deg) scale(${1 - u * 0.3})`;
      let d = `M780 1110`; for (let i = 1; i <= 20; i++) { const w = Math.min(u, i / 20); d += ` L${qbez(780, 1000, 930, w).toFixed(0)} ${qbez(1110, 700, 1470, w).toFixed(0)}`; } tr2.setAttribute('d', d); trail2.style.opacity = t > 21.7 ? 1 - ramp(t, 21.7, 0.3) : 1; }
    pop(inbox2, t, 20.6); inN2.textContent = t > 21.7 ? '1' : '0'; inbox2.style.transform = `scale(${clamp(sp(t, 20.6)) * bump(t, 21.7, 0.35, 0.18)})`;
    pop(ok2, t, 21.75);
    conf2.forEach((c, k) => { const u = t - 21.8; const on = u > 0 && u < 1.3; vis(c, on); const a = k / 30 * Math.PI * 2; c.style.left = (540 + Math.cos(a) * u * (380 + k % 5 * 50)) + 'px'; c.style.top = (800 + Math.sin(a) * u * 330 + u * u * 520) + 'px'; c.style.transform = `rotate(${u * 720 + k * 40}deg)`; c.style.opacity = 1 - clamp((u - 0.9) / 0.4); });
    tgs2.forEach((g, k) => { const on = t > TAG2[k][0]; g.style.background = on ? INK : '#fff'; g.style.color = on ? '#fff' : MUT; g.style.transform = `scale(${on ? bump(t, TAG2[k][0], 0.35, 0.14) : 1})`; }); }
  // ---- S3
  wave(s3a, t, 24.3); wave(s3b, t, 26.4);
  { const h = bk(t, 24.3, 0.6); hub3.style.transform = `scale(${h}) translateY(${Math.sin(t * 1.6) * 6}px)`; vis(hub3, t > 24.3); animLogo(lg3, t, 24.6);
    { const u = ((t - 25) % 1.6) / 1.6; vis(halo3, t > 25); halo3.style.width = halo3.style.height = (u * 700) + 'px'; halo3.style.margin = `${-u * 350}px 0 0 ${-u * 350}px`; halo3.style.opacity = 0.6 * (1 - u); }
    ft3.forEach((f, k) => { const ts = FT[k][0] - 0.15; const p2 = bk(t, ts, 0.55); vis(f, t > ts); const [x, y] = [FT[k][2], FT[k][3]]; f.style.transform = `translate(${(1 - clamp(p2)) * (540 - x - 200)}px, ${(1 - clamp(p2)) * (900 - y - 165)}px) scale(${p2}) rotate(${(1 - clamp(p2)) * (k % 2 ? 20 : -20)}deg)`;
      l3[k].style.strokeDashoffset = 1 - ramp(t, ts - 0.2, 0.4); });
    lst3.forEach((c, k) => { const ph = t * 1.2 + k * 0.5; c.style.top = (16 + Math.floor(k / 3) * 98 + Math.sin(ph) * 4) + 'px'; c.style.transform = `scale(${bk(t, 30.0 + k * 0.08, 0.4)})`; });
    fl3.forEach((f, k) => { const v = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin((t - 31.3) * 1.6 + k * 1.3)) * clamp((t - 31.3) / 0.4); f.style.width = (v * 220) + 'px'; kn3[k].style.left = (v * 220 - 14) + 'px'; });
    pg3.style.transform = `translateY(${-((Math.max(0, t - 32.6) * 40) % 160)}px)`;
    env3.style.transform = `translateY(${-Math.abs(Math.sin((t - 34.4) * 4)) * 26}px) rotate(${Math.sin(t * 4) * 8}deg)`; }
  // ---- S4
  wave(s4a, t, 36.3, 39.4); wave(s4b, t, 37.5, 39.4); wave(s4c, t, 40.0); wave(s4d, t, 40.9);
  { const sq = ramp(t, 36.6, 2.6); const pre = t < 39.5; vis(box4, t > 36.2 && pre); box4.style.transform = `scale(${bk(t, 36.25, 0.5) * (1 - sq * 0.18)})`; box4.style.borderColor = t > 38.2 ? RED : INK;
    wa4.style.transform = `translate(${t > 38.2 ? Math.sin(t * 40) * 6 : 0}px, 0) scale(${1 + sq * 0.25})`;
    shards4.forEach((s, k) => { const u = t - 39.5; const on = u > 0 && u < 1.2; vis(s, on); const a = k / 26 * Math.PI * 2 + k; s.style.left = (540 + Math.cos(a) * u * (520 + k % 4 * 80)) + 'px'; s.style.top = (790 + Math.sin(a) * u * 480 + u * u * 400) + 'px'; s.style.transform = `rotate(${u * 900 + k * 25}deg)`; s.style.opacity = 1 - clamp((u - 0.8) / 0.4); });
    const g = bk(t, 39.7, 0.7); globe4.style.transform = `scale(${g})`; vis(globe4, t > 39.7);
    mers4.forEach((m, k) => { const a = ((t * 40 + k * 30) % 180) * Math.PI / 180; m.setAttribute('rx', Math.abs(Math.cos(a)) * 220); });
    orb4.forEach((o, k) => { const a = t * 0.9 + k * (Math.PI * 2 / 5); const r = 340 * clamp(sp(t, 40.1 + k * 0.1)); o.style.left = (540 + Math.cos(a) * r - 75) + 'px'; o.style.top = (770 + Math.sin(a) * r * 0.55 - 75) + 'px'; o.style.zIndex = Math.sin(a) > 0 ? 8 : 4; o.style.transform = `scale(${0.75 + 0.25 * (Math.sin(a) + 1) / 2})`; vis(o, t > 40.1 + k * 0.1); });
    reach4.forEach((r, k) => pop(r, t, 41.4 + k * 0.18, 1e9, `translateY(${Math.sin(t * 2 + k) * 5}px)`)); }
  // ---- S5
  { sk5.forEach((b, k) => { b.style.transform = `scaleY(${bk(t, 43.4 + k * 0.08, 0.5)})`; });
    const d = clamp(springS(t - 43.35, 2.4, 0.45), 0, 1.25); pinBig.style.transform = `translateY(${(1 - d) * -520}px)`; vis(pinBig, t > 43.35);
    rings5.forEach((r, k) => { const u = ((t - 43.8 - k * 0.5) % 1.5) / 1.5; const on = t > 43.8 + k * 0.5; vis(r, on); r.style.width = r.style.height = (u * 640) + 'px'; r.style.margin = `${-u * 320}px 0 0 ${-u * 320}px`; r.style.opacity = 0.7 * (1 - u); });
    pop(endL, t, 43.75, 1e9, `rotate(${(1 - clamp(sp(t, 43.75))) * -14}deg)`); wave(s5a, t, 44.0); wave(s5b, t, 45.3); }
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p2 = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p2) * 50}% 0 ${(1 - p2) * 50}%)`; }
};
window.DURATION = 48.4;
window.seek(0);
</script>
</body>
</html>
