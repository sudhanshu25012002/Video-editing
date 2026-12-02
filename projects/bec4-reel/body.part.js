// ===================== Behind Every Click · Episode 4 — browser caching =====================
const RED = '#E5484D', MINT = '#7CE0A3', BLU = '#3B82F6';
const SC = [0, 7.2, 11.7, 29.4, 32.1, 36.2, 39.8, 43.9];
const scenes = SC.map((s, k) => E(stage, { zIndex: 1 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5, S6, S7] = scenes;
const tdot = E(stage, {}, '', 'touch'), trip = E(stage, {}, '', 'ripple');
const TP = [[22.4, 900, 1250], [22.9, 905, 520], [23.06, 905, 520], [40.0, 540, 1400], [40.3, 540, 1035], [40.42, 540, 1035]];
const TAPS = [23.06, 40.42];
const TON = [[22.35, 23.6], [39.95, 41.1]];
const glitch = document.getElementById('glitch');
const gbars = Array.from({ length: 12 }, () => E(glitch, {}));
const FILES = [['🖼️', 'images', '#FDE2C8', '1.6 MB'], ['🎨', 'styles.css', '#DCEBDF', '120 KB'], ['⚙️', 'app.js', '#DDE4F1', '640 KB']];
const fileChip = (k, fs = 26) => { const [e, n, bg] = FILES[k]; return `<span style="display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:18px;background:${bg};color:${INK};font-size:${fs}px;font-weight:800;white-space:nowrap;box-shadow:0 8px 20px rgba(28,23,38,0.18)">${e} ${n}</span>`; };
// mini web page that "assembles": img blocks, styles (colour), script (interactive button)
function miniPage(w, h) {
  return `<div class="pg" style="position:absolute;inset:0;background:#fff">
    <div class="hd" style="position:absolute;left:0;top:0;width:${w}px;height:${h * 0.16}px;background:#E9E6E1"></div>
    <div class="ttl" style="position:absolute;left:${w * 0.06}px;top:${h * 0.05}px;font-size:${h * 0.065}px;font-weight:800;color:#9B958C">myshop</div>
    ${[0, 1, 2].map(i => `<div class="im" style="position:absolute;left:${w * (0.06 + i * 0.31)}px;top:${h * 0.24}px;width:${w * 0.26}px;height:${h * 0.38}px;border-radius:${h * 0.03}px;background:#EDEAE5;display:flex;align-items:center;justify-content:center;font-size:${h * 0.16}px"><span>${['👟', '🎧', '⌚'][i]}</span></div>`).join('')}
    ${[0, 1].map(i => `<div class="ln" style="position:absolute;left:${w * 0.06}px;top:${h * (0.68 + i * 0.07)}px;width:${w * (i ? 0.5 : 0.7)}px;height:${h * 0.035}px;border-radius:${h * 0.02}px;background:#E5E1DA"></div>`).join('')}
    <div class="bt" style="position:absolute;left:${w * 0.06}px;top:${h * 0.83}px;width:${w * 0.3}px;height:${h * 0.11}px;border-radius:${h * 0.05}px;background:#D9D4CC;color:#fff;font-size:${h * 0.034}px;font-weight:800;white-space:nowrap;display:flex;align-items:center;justify-content:center">Shop now</div></div>`;
}
function applyPage(root, imgs, css, js, t) {
  const ims = [...root.querySelectorAll('.im')]; ims.forEach(m => { m.firstElementChild.style.opacity = imgs; m.style.background = imgs > 0.5 ? (css > 0.5 ? '#F3E8FF' : '#F1EEE8') : '#EDEAE5'; });
  root.querySelector('.hd').style.background = css > 0.5 ? PUR : '#E9E6E1'; root.querySelector('.ttl').style.color = css > 0.5 ? '#fff' : '#9B958C';
  [...root.querySelectorAll('.ln')].forEach(l => l.style.background = css > 0.5 ? '#D8CCF7' : '#E5E1DA');
  const bt = root.querySelector('.bt'); bt.style.background = css > 0.5 ? PUR : '#D9D4CC'; bt.style.transform = `scale(${js > 0.5 ? 1 + 0.06 * Math.sin(t * 8) : 1})`; bt.style.boxShadow = js > 0.5 ? '0 0 0 6px rgba(90,23,230,0.25)' : 'none';
}
function browser(parent, x, y, w, h, url) {
  const b = E(parent, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }, `
    <div style="position:absolute;left:0;top:0;width:${w}px;height:62px;background:#F1EEE8;display:flex;align-items:center;gap:9px;padding-left:22px;box-sizing:border-box">${[RED, AMB, GRN].map(c => `<div style="width:14px;height:14px;border-radius:7px;background:${c}"></div>`).join('')}
      <div class="mono url" style="margin-left:14px;width:${w - 190}px;height:38px;border-radius:19px;background:#fff;font-size:21px;color:${MUT};display:flex;align-items:center;padding-left:18px;box-sizing:border-box">${url}</div></div>
    <div class="bar" style="position:absolute;left:0;top:62px;height:6px;background:${PUR}"></div>
    <div class="body" style="position:absolute;left:0;top:68px;width:${w}px;height:${h - 68}px;overflow:hidden">${miniPage(w, h - 68)}</div>`, 'card');
  b.url = b.querySelector('.url'); b.bar = b.querySelector('.bar'); b.body = b.querySelector('.body'); return b;
}

// ===================== S0: hook — 1st visit vs 2nd visit race =====================
const h0a = T(S0, 'c', 190, 62, 'Why is the <span class="pur">2nd visit</span> faster?');
const h0b = T(S0, 'c', 190, 66, 'There’s a <span class="pur">reason</span> 🤔');
const bA = browser(S0, 60, 360, 465, 760, 'myshop.in'), bB = browser(S0, 555, 360, 465, 760, 'myshop.in');
const tagA = E(S0, { left: '60px', top: '1150px', width: '465px', display: 'flex', justifyContent: 'center' }, ''), tagB = E(S0, { left: '555px', top: '1150px', width: '465px', display: 'flex', justifyContent: 'center' }, '');
const zap0 = E(S0, { left: '880px', top: '300px', width: '130px', height: '130px', borderRadius: '65px', background: AMB, fontSize: '76px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 6, boxShadow: '0 16px 40px rgba(232,163,61,0.5)' }, '⚡');
const q0 = E(S0, { left: '455px', top: '1300px', width: '170px', height: '170px', borderRadius: '85px', background: PUR, color: '#fff', fontSize: '110px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 7 }, '?');

// ===================== S1: title =====================
const s1a = T(S1, 'c', 560, 70, 'Welcome to', { color: MUT });
const s1b = T(S1, 'c', 660, 130, 'Behind Every');
const s1c = T(S1, 'c', 810, 150, '<span class="pur">Click</span>');
const cur1 = E(S1, { left: '700px', top: '840px', width: '90px', height: '90px', zIndex: 5 }, `<svg width="90" height="90" viewBox="0 0 40 40"><path d="M4 3 L4 31 L11.5 24 L16.5 35 L21.5 33 L16.5 22.5 L27 22.5 Z" fill="${INK}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>`);
const rip1 = [0, 1, 2].map(k => E(S1, { width: '10px', height: '10px', borderRadius: '50%', boxShadow: `0 0 0 5px rgba(90,23,230,${0.6 - k * 0.15})`, zIndex: 4 }));
const ep1 = E(S1, { left: '340px', top: '1020px', width: '400px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '40px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.06em', zIndex: 4 }, 'EPISODE 4');
const by1 = E(S1, { left: '0px', width: '1080px', top: '1170px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px', fontSize: '40px', fontWeight: 700, color: MUT, zIndex: 4 }, `by <span class="lg" style="display:inline-block;width:76px;height:76px;position:relative"></span> <b style="color:${INK}">HeliosLabs</b>`);
const lg1 = logoSVG(76); by1.querySelector('.lg').appendChild(lg1);
const code1 = Array.from({ length: 10 }, (_, k) => E(S1, { left: ((k * 211) % 900 + 40) + 'px', fontSize: '26px', color: 'rgba(90,23,230,0.25)', zIndex: 1 }, ['GET /app.js', '200 OK', 'Cache-Control', 'max-age=31536000', '304 Not Modified', 'ETag ✓', 'from disk cache', 'styles.css', 'hero.webp', 'HIT ⚡'][k], 'a mono'));

// ===================== S2: the caching lab =====================
const srv = E(S2, { left: '90px', top: '210px', width: '900px', height: '250px', background: INK, color: '#fff' }, `
  <div style="position:absolute;left:30px;top:24px;font-size:30px;font-weight:800">🗄️ SERVER <span style="font-weight:600;font-size:22px;opacity:.6;margin-left:10px">myshop.in</span></div><div class="led" style="position:absolute;right:30px;top:32px;width:20px;height:20px;border-radius:10px;background:${MINT}"></div>
  <div style="position:absolute;left:30px;top:96px;display:flex;gap:16px">${FILES.map((_, k) => `<div class="sf">${fileChip(k, 26)}</div>`).join('')}</div>
  <div class="dl mono" style="position:absolute;left:30px;top:180px;font-size:24px;color:rgba(255,255,255,0.7)"></div>`, 'card');
const srvLed = srv.querySelector('.led'), srvDl = srv.querySelector('.dl'), srvF = [...srv.querySelectorAll('.sf')];
const br = browser(S2, 60, 560, 960, 560, 'myshop.in');
const visitC = E(S2, { left: '60px', top: '480px', height: '64px', padding: '0 24px', borderRadius: '32px', fontSize: '27px', fontWeight: 800, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', zIndex: 5 }, '');
const timer = E(S2, { right: '60px', top: '480px', height: '64px', padding: '0 24px', borderRadius: '32px', background: WHT, boxShadow: `0 0 0 2px ${LIN}`, fontSize: '28px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', zIndex: 5 }, '', 'a mono');
const cache = E(S2, { left: '160px', top: '1200px', width: '760px', height: '270px', background: '#F6EEDD', boxShadow: `0 20px 50px rgba(28,23,38,0.14), 0 0 0 3px ${AMB}` }, `
  <div style="position:absolute;left:28px;top:22px;font-size:30px;font-weight:900;letter-spacing:.06em">💾 CACHE <span style="font-weight:600;font-size:22px;color:${MUT};letter-spacing:0;margin-left:8px">saved in your browser</span></div>
  <div style="position:absolute;left:28px;top:96px;width:704px;height:140px;border-radius:22px;background:rgba(232,163,61,0.12);box-shadow:inset 0 0 0 3px rgba(232,163,61,0.35)"></div>
  <div style="position:absolute;left:52px;top:132px;display:flex;gap:16px">${FILES.map((_, k) => `<div class="cf">${fileChip(k, 26)}</div>`).join('')}</div>`, 'card');
const cacheF = [...cache.querySelectorAll('.cf')];
const cacheTag = E(S2, { left: '700px', top: '1150px', height: '76px', padding: '0 28px', borderRadius: '38px', background: AMB, color: INK, fontSize: '32px', fontWeight: 900, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', zIndex: 7, boxShadow: '0 14px 30px rgba(232,163,61,0.45)' }, 'CACHE 💾');
// flying files: server → browser (first visit), browser → cache (save), cache → browser (reuse)
const DL = [16.04, 17.02, 18.0], SAVE = [19.46, 19.8, 20.14], REUSE = [25.6, 25.75, 25.9];
const fly = FILES.map((_, k) => [0, 1, 2].map(() => E(S2, { zIndex: 6 }, fileChip(k, 26))));
const skipX = FILES.map((_, k) => E(S2, { zIndex: 6, width: '56px', height: '56px', borderRadius: '28px', background: RED, color: '#fff', fontSize: '32px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }, '✕'));
const SRVX = [150, 420, 650], CX = [212, 400, 600];
const STEP = [[11.9, '① First visit'], [14.2, '② Browser downloads files'], [18.9, '③ Some get saved → cache'], [22.46, '④ Next visit'], [24.6, '⑤ Reuse saved files ⚡'], [27.3, '⑥ No re-downloading']];
const stepC = E(S2, { left: '60px', top: '1120px', height: '0px' }, '');
const stepB = E(S2, { left: '0px', width: '1080px', top: '1122px', display: 'flex', justifyContent: 'flex-start', paddingLeft: '60px', boxSizing: 'border-box', zIndex: 5 }, '');

// ===================== S3: less downloading → faster loading =====================
const s3a = T(S3, 'c', 230, 74, 'Less downloading');
const s3b = T(S3, 'c', 330, 74, '= <span class="pur">faster loading</span> ⚡');
const chart = E(S3, { left: '90px', top: '500px', width: '900px', height: '820px' }, `
  ${[['📦 Data downloaded', 120, '2.4 MB', '0.1 MB'], ['⏱️ Load time', 470, '2.8 s', '0.4 s']].map(([n, y, a, b], i) => `<div style="position:absolute;left:40px;top:${y - 70}px;font-size:34px;font-weight:800">${n}</div>
    <div style="position:absolute;left:40px;top:${y}px;font-size:24px;font-weight:700;color:${MUT}">1st visit</div><div class="b1 bb" data-i="${i}" style="position:absolute;left:200px;top:${y - 6}px;height:44px;border-radius:22px;background:#CFC6B8"></div><div class="v1 mono" style="position:absolute;top:${y}px;font-size:26px;font-weight:800;white-space:nowrap">${a}</div>
    <div style="position:absolute;left:40px;top:${y + 80}px;font-size:24px;font-weight:700;color:${PUR}">2nd visit</div><div class="b2 bb" style="position:absolute;left:200px;top:${y + 74}px;height:44px;border-radius:22px;background:${PUR}"></div><div class="v2 mono" style="position:absolute;top:${y + 80}px;font-size:26px;font-weight:800;color:${PUR};white-space:nowrap">${b} ⚡</div>`).join('')}`, 'card');
const b1 = [...chart.querySelectorAll('.b1')], b2 = [...chart.querySelectorAll('.b2')], v1 = [...chart.querySelectorAll('.v1')], v2 = [...chart.querySelectorAll('.v2')];

// ===================== S4: smoother browsing — speed gauge =====================
const s4a = T(S4, 'c', 230, 66, 'That’s how <span class="pur">caching</span> makes');
const s4b = T(S4, 'c', 320, 66, 'browsing <span class="pur">smoother.</span> ✨');
const gauge = E(S4, { left: '190px', top: '520px', width: '700px', height: '700px' }, `<svg width="700" height="560" viewBox="0 0 700 560">
  <path d="M110 470 A260 260 0 1 1 590 470" fill="none" stroke="#EEE6D8" stroke-width="46" stroke-linecap="round"/>
  <path class="arc" d="M110 470 A260 260 0 1 1 590 470" fill="none" stroke="${PUR}" stroke-width="46" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
  <g class="ndl" style="transform-origin:350px 350px"><path d="M340 350 L350 140 L360 350 Z" fill="${INK}"/></g><circle cx="350" cy="350" r="30" fill="${INK}"/>
  <text x="120" y="540" font-size="30" font-weight="800" fill="${MUT}" font-family="Inter">SLOW</text><text x="510" y="540" font-size="30" font-weight="800" fill="${PUR}" font-family="Inter">FAST</text></svg>
  <div class="gv" style="position:absolute;left:0;width:700px;top:580px;text-align:center;font-size:44px;font-weight:900"></div>`, 'card');
const gArc = gauge.querySelector('.arc'), gNdl = gauge.querySelector('.ndl'), gV = gauge.querySelector('.gv');

// ===================== S5: small technique, big difference =====================
const s5a = T(S5, 'c', 250, 66, 'One <span class="amb">small</span> technique.');
const s5b = T(S5, 'c', 345, 66, 'A <span class="pur">big</span> difference.');
const tiny5 = E(S5, { left: '170px', top: '700px', width: '180px', height: '180px', zIndex: 3 }, `<div style="position:absolute;left:0;width:180px;top:30px;text-align:center;font-size:80px">💾</div><div style="position:absolute;left:0;width:180px;top:126px;text-align:center;font-size:24px;font-weight:800">cache</div>`, 'card');
const ring5 = E(S5, { left: '430px', top: '560px', width: '480px', height: '560px', zIndex: 3 }, `<svg width="480" height="480" viewBox="0 0 480 480"><circle cx="240" cy="240" r="200" fill="none" stroke="#E3F6EA" stroke-width="36"/><circle class="sc" cx="240" cy="240" r="200" fill="none" stroke="${GRN}" stroke-width="36" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 240 240)"/></svg>
  <div class="num" style="position:absolute;left:0;width:480px;top:170px;text-align:center;font-size:130px;font-weight:900;color:${GRN};letter-spacing:-0.04em"></div><div style="position:absolute;left:0;width:480px;top:500px;text-align:center;font-size:30px;font-weight:800;color:${MUT}">Performance score</div>`);
const r5sc = ring5.querySelector('.sc'), r5n = ring5.querySelector('.num');
const arr5 = E(S5, { left: '360px', top: '760px', width: '70px', height: '60px', zIndex: 2 }, `<svg width="70" height="60" viewBox="0 0 70 60"><path d="M0 30 H58 M42 12 L62 30 L42 48" fill="none" stroke="${PUR}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`);

// ===================== S6: follow =====================
const s6a = T(S6, 'c', 250, 62, 'Follow for more episodes of');
const s6b = T(S6, 'c', 340, 84, 'Behind Every <span class="pur">Click</span>');
const prof = E(S6, { left: '100px', top: '530px', width: '880px', height: '720px' }, `<div style="position:absolute;left:340px;top:50px;width:200px;height:200px">${logoImg(200)}</div>
  <div style="position:absolute;left:0;width:880px;top:280px;text-align:center;font-size:44px;font-weight:800">HeliosLabs</div><div style="position:absolute;left:0;width:880px;top:340px;text-align:center;font-size:26px;font-weight:600;color:${MUT}">Tech, explained simply</div>
  <div class="fb" style="position:absolute;left:240px;top:410px;width:400px;height:96px;border-radius:26px;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:12px"></div>
  ${[['EP 1', 'Sessions'], ['EP 2', 'Add to Cart'], ['EP 3', 'Payments'], ['EP 4', 'Caching']].map(([s, d], i) => `<div class="eps" style="position:absolute;left:${40 + i * 205}px;top:550px;width:185px;height:120px;border-radius:20px;background:${i < 3 ? '#EFE7FD' : PUR};color:${i < 3 ? PUR : '#fff'};font-size:28px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px${i === 3 ? ';box-shadow:0 0 0 6px rgba(90,23,230,0.25)' : ''}">${s}<span style="font-size:20px">${d} ✓</span></div>`).join('')}`, 'card');
const fb6 = prof.querySelector('.fb'), eps6 = [...prof.querySelectorAll('.eps')];

// ===================== S7: end =====================
const endL = E(S7, { left: '370px', top: '420px', width: '340px', height: '340px' }, logoImg(340));
const e1 = T(S7, 'c', 820, 110, 'HeliosLabs');
const e2 = T(S7, 'c', 960, 46, 'Behind Every Click · <span class="pur">Episode 4</span>', { w: 700 });
const e3 = T(S7, 'c', 1040, 38, 'Follow for Episode 5 →', { w: 600, color: MUT });

const SUBS = [
  [0.0, 5.3, 'Ever noticed that a website sometimes loads much faster when you visit it for the second time?'],
  [5.3, 7.3, 'There’s a reason behind that.'],
  [7.3, 11.7, 'Welcome to Behind Every Click, Episode 4 by HeliosLabs.'],
  [11.8, 18.7, 'The first time you visit a website, your browser downloads resources like images, stylesheets and scripts.'],
  [18.7, 22.2, 'Some of these files are saved in something called a cache.'],
  [22.2, 29.3, 'So, the next time you visit, your browser can reuse those saved files instead of downloading everything again.'],
  [29.3, 32.0, 'Less downloading means faster loading.'],
  [32.0, 36.1, 'And that’s how caching helps make your browsing experience smoother.'],
  [36.1, 39.7, 'One small technique. A big difference in performance.'],
  [39.7, 43.9, 'Follow HeliosLabs for more episodes of Behind Every Click.'],
];
const subBox = document.querySelector('#sub span');

let measured = false;
const hsh = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
const flyTo = (el, t, t0, d, x0, y0, x1, y1, arc = -120) => { const u = clamp((t - t0) / d), e = inout(u), on = t >= t0 && t < t0 + d + 0.05;
  el.style.visibility = on ? 'visible' : 'hidden'; if (!on) return; el.style.left = lerp(x0, x1, e) + 'px'; el.style.top = (lerp(y0, y1, e) + arc * Math.sin(Math.PI * e)) + 'px'; el.style.transform = `scale(${0.7 + 0.3 * Math.sin(Math.PI * e)})`; };
window.seek = function (t) {
  if (!measured) { texts.forEach(m => { if (m.cx) m.style.left = (540 - m.inner.getBoundingClientRect().width / 2) + 'px'; }); measured = true; }
  let gl = 0; SC.slice(1).forEach(c => { const d = t - c; if (d > -0.2 && d < 0.18) gl = 1 - Math.abs(d) / 0.2; });
  const fr = Math.floor(t * 30);
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; const on = t >= s && t < next; S.style.display = on ? 'block' : 'none';
    if (on && gl > 0) { S.style.transform = `translateX(${(hsh(fr, k) - 0.5) * 60 * gl}px)`; S.style.filter = `drop-shadow(${10 * gl}px 0 0 rgba(255,61,127,0.75)) drop-shadow(${-10 * gl}px 0 0 rgba(34,184,207,0.75))`; } else { S.style.transform = 'none'; S.style.filter = 'none'; } });
  gbars.forEach((b, i) => { const on = gl > 0.05 && hsh(fr, i + 9) < 0.7 * gl + 0.2; b.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    b.style.top = (hsh(fr, i) * 1920) + 'px'; b.style.height = (8 + hsh(fr, i + 3) * 70) + 'px'; b.style.left = ((hsh(fr, i + 5) - 0.5) * 300) + 'px'; b.style.background = [PUR, PINK, CY, INK, 'rgba(255,253,248,0.9)'][Math.floor(hsh(fr, i + 7) * 5)]; b.style.opacity = 0.35 + 0.5 * gl; });
  { const on = TON.some(([a, b]) => t >= a && t < b); let x = 540, y = 1300;
    for (let j = 0; j < TP.length; j++) { const [ts, px, py] = TP[j], nx = TP[j + 1]; if (t >= ts) { if (nx && t < nx[0]) { const p = inout(clamp((t - ts) / (nx[0] - ts))); x = lerp(px, nx[1], p); y = lerp(py, nx[2], p); } else { x = px; y = py; } } }
    tdot.style.left = x + 'px'; tdot.style.top = y + 'px'; tdot.style.visibility = on ? 'visible' : 'hidden';
    let last = -9; TAPS.forEach(s => { if (t >= s) last = s; }); const pr = t - last; tdot.style.transform = `scale(${pr < 0.15 ? 0.8 : 1})`;
    trip.style.visibility = on && pr < 0.45 ? 'visible' : 'hidden'; trip.style.left = x + 'px'; trip.style.top = y + 'px'; trip.style.transform = `scale(${1 + pr * 4})`; trip.style.opacity = 1 - pr / 0.45; }
  document.getElementById('ep').style.opacity = clamp((t - 9.5) / 0.4);
  // ---- S0 race
  show(h0a, t, 0.3, 5.45); show(h0b, t, 5.6);
  { const pA = clamp(sp(t, 0.05)), pB = clamp(sp(t, 0.15)); bA.style.transform = `translateY(${(1 - pA) * 1200}px)`; bB.style.transform = `translateY(${(1 - pB) * 1200}px)`;
    const la = clamp((t - 0.6) / 2.8), lb = clamp((t - 4.3) / 0.45); // 1st visit slow, 2nd visit fast (on "second time")
    bA.bar.style.width = (la * 465) + 'px'; bB.bar.style.width = (lb * 465) + 'px'; bA.bar.style.opacity = la >= 1 ? 0 : 1; bB.bar.style.opacity = lb >= 1 ? 0 : 1;
    applyPage(bA.body, clamp((la - 0.35) / 0.2), clamp((la - 0.65) / 0.2), clamp((la - 0.9) / 0.1), t); applyPage(bB.body, clamp(lb * 3 - 0.2), clamp(lb * 3 - 1), clamp(lb * 3 - 1.8), t);
    tagA.innerHTML = `<span style="padding:12px 24px;border-radius:30px;background:${WHT};box-shadow:0 0 0 2px ${LIN};font-size:30px;font-weight:800">1st visit · <span class="mono">${(la * 2.8).toFixed(1)}s</span></span>`;
    tagB.innerHTML = `<span style="padding:12px 24px;border-radius:30px;background:${t > 4.3 ? PUR : WHT};color:${t > 4.3 ? '#fff' : MUT};box-shadow:0 0 0 2px ${LIN};font-size:30px;font-weight:800">2nd visit · <span class="mono">${t > 4.3 ? (lb * 0.4).toFixed(1) + 's' : '—'}</span></span>`;
    tagA.style.opacity = pA; tagB.style.opacity = pB;
    pop(zap0, t, 4.8, 1e9, `rotate(${-10 + 6 * Math.sin(t * 6)}deg)`); pop(q0, t, 6.3, 1e9, `rotate(${8 * Math.sin(t * 5)}deg)`); }
  // ---- S1
  show(s1a, t, 7.5); show(s1b, t, 8.14); show(s1c, t, 8.5);
  { const c = clamp(sp(t, 8.55)); cur1.style.transform = `translate(${(1 - c) * 300}px, ${(1 - c) * 300}px) scale(${press(t, 8.95)})`; cur1.style.visibility = t > 8.55 ? 'visible' : 'hidden';
    rip1.forEach((r, k) => { const u = t - (8.95 + k * 0.12), on = u > 0 && u < 0.9; const R = 10 + u * 300; r.style.visibility = on ? 'visible' : 'hidden'; r.style.left = (720 - R) + 'px'; r.style.top = (860 - R) + 'px'; r.style.width = (2 * R) + 'px'; r.style.height = (2 * R) + 'px'; r.style.opacity = 1 - u / 0.9; });
    pop(ep1, t, 9.5); const b = clamp(sp(t, 10.5)); by1.style.opacity = b; by1.style.transform = `translateY(${(1 - b) * 30}px)`; animLogo(lg1, t, 10.6);
    code1.forEach((c, k) => { c.style.top = (1500 - ((t * (30 + k * 6) + k * 170) % 1400)) + 'px'; }); }
  // ---- S2 lab
  { const p = clamp(sp(t, 11.7)); srv.style.transform = `translateY(${(1 - p) * -700}px)`; br.style.transform = `scale(${clamp(sp(t, 11.85))})`; const q = clamp(sp(t, 12.0)); cache.style.transform = `translateY(${(1 - q) * 800}px)`;
    const second = t > 23.06;
    // url typing on first visit, reload on second
    const typed = 'myshop.in'.slice(0, Math.floor(clamp((t - 12.1) / 0.9) * 9)); br.url.textContent = second ? '↻ myshop.in' : (typed || ' ');
    // first visit page build: driven by downloads; second visit: instant from cache
    let im, cs, js, bar;
    if (!second) { im = t > DL[0] + 0.55 ? 1 : 0; cs = t > DL[1] + 0.55 ? 1 : 0; js = t > DL[2] + 0.55 ? 1 : 0; bar = clamp((t - 14.4) / 4.3); }
    else { im = t > REUSE[0] + 0.4 ? 1 : 0; cs = t > REUSE[1] + 0.4 ? 1 : 0; js = t > REUSE[2] + 0.4 ? 1 : 0; bar = clamp((t - 25.6) / 0.75); }
    applyPage(br.body, im, cs, js, t); br.bar.style.width = (bar * 960) + 'px'; br.bar.style.opacity = bar > 0 && bar < 1 ? 1 : 0;
    // visit chip + timer
    visitC.innerHTML = second ? '⚡ 2nd visit' : '1st visit'; visitC.style.background = second ? PUR : WHT; visitC.style.color = second ? '#fff' : INK; visitC.style.boxShadow = `0 0 0 2px ${LIN}`;
    visitC.style.transform = `scale(${clamp(sp(t, 11.95)) * (second ? bump(t, 23.06, 0.4, 0.15) : 1)})`;
    const ft = !second ? clamp((t - 14.4) / 4.3) * 2.8 : clamp((t - 25.6) / 0.75) * 0.4; timer.innerHTML = `⏱️ ${ft.toFixed(1)}s`; timer.style.color = second ? PUR : INK; timer.style.visibility = t > 14.3 ? 'visible' : 'hidden';
    // server
    const busy = (!second && t > 14.4 && t < 18.7); srvLed.style.opacity = 0.5 + 0.5 * Math.sin(t * (busy ? 30 : 4)); srvLed.style.background = second && t > 27.3 ? '#8A8172' : MINT;
    srvDl.textContent = second ? (t > 27.3 ? '0 files downloaded · skipped ✓' : 'checking…') : t > 14.4 ? `sending ${DL.filter(d => t > d).length}/3 files…` : 'waiting for requests';
    srv.style.filter = second && t > 27.3 ? 'grayscale(0.6) brightness(0.9)' : 'none';
    srvF.forEach((f, k) => f.style.opacity = second && t > 27.3 ? 0.35 : 1);
    // flights
    FILES.forEach((_, k) => {
      flyTo(fly[k][0], t, DL[k], 0.55, SRVX[k] + 90, 306, 200 + k * 250, 740, 60);
      flyTo(fly[k][1], t, SAVE[k], 0.6, 200 + k * 250, 820, CX[k] + 160, 1332, 80);
      flyTo(fly[k][2], t, REUSE[k], 0.4, CX[k] + 160, 1332, 200 + k * 250, 760, -60);
      cacheF[k].style.visibility = t > SAVE[k] + 0.6 ? 'visible' : 'hidden'; cacheF[k].style.transform = `scale(${t > SAVE[k] + 0.6 ? bump(t, SAVE[k] + 0.6, 0.3, 0.2) : 0})`;
      if (second && t > REUSE[k] && t < REUSE[k] + 0.5) cacheF[k].style.boxShadow = `0 0 0 5px ${PUR}`; else cacheF[k].style.boxShadow = 'none';
      const sx = skipX[k]; const so = t > 27.3 + k * 0.12; sx.style.visibility = so ? 'visible' : 'hidden'; sx.style.left = (SRVX[k] + 230) + 'px'; sx.style.top = '290px'; sx.style.transform = `scale(${clamp(sp(t, 27.3 + k * 0.12))})`; });
    pop(cacheTag, t, 21.5, 23.5, `scale(${bump(t, 21.5, 0.4, 0.15)})`);
    let st = ''; STEP.forEach(([ts, s]) => { if (t >= ts) st = s; });
    const lastStep = Math.max(...STEP.map(([ts]) => t >= ts ? ts : -9));
    stepB.innerHTML = st ? `<span style="display:inline-flex;align-items:center;height:64px;padding:0 24px;border-radius:32px;background:${INK};color:#fff;font-size:27px;font-weight:800;white-space:nowrap;transform:scale(${1 + 0.08 * Math.sin(Math.PI * clamp((t - lastStep) / 0.3))})">${st}</span>` : '';
    stepB.style.top = '1128px'; }
  // ---- S3 chart
  show(s3a, t, 29.55); show(s3b, t, 30.3);
  { pop(chart, t, 29.45); [[29.74, 0], [30.85, 1]].forEach(([ts, i]) => { const a = inout(clamp((t - ts) / 0.6)), bb = inout(clamp((t - ts - 0.35) / 0.4));
      const W1 = 520 * a, W2 = (i ? 520 * 0.4 / 2.8 : 520 * 0.1 / 2.4) * bb; b1[i].style.width = W1 + 'px'; b2[i].style.width = Math.max(W2, bb > 0 ? 30 : 0) + 'px';
      v1[i].style.left = (215 + W1) + 'px'; v2[i].style.left = (215 + Math.max(W2, 30)) + 'px'; v1[i].style.opacity = a; v2[i].style.opacity = bb; }); }
  // ---- S4 gauge
  show(s4a, t, 32.3); show(s4b, t, 34.5);
  { pop(gauge, t, 32.15); const g = clamp(sp(t, 32.8) * 0.85 + 0.0); const v = Math.min(1, g) * 0.92; gArc.style.strokeDashoffset = 1 - v; gNdl.style.transform = `rotate(${-130 + 260 * v + 2 * Math.sin(t * 9) * (t > 33.4 ? 1 : 0)}deg)`;
    gV.innerHTML = t > 34.68 ? `<span class="pur">Smooth</span> browsing ✨` : `${Math.round(v * 100)}% faster feel`; }
  // ---- S5
  show(s5a, t, 36.4); show(s5b, t, 37.96);
  { pop(tiny5, t, 36.6, 1e9, `scale(${bump(t, 36.98, 0.4, 0.15)})`); pop(arr5, t, 37.9); pop(ring5, t, 38.0);
    const n = inout(clamp((t - 38.2) / 1.0)); r5sc.style.strokeDashoffset = 1 - n * 0.98; r5n.textContent = Math.round(n * 98); }
  // ---- S6 follow
  show(s6a, t, 40.0); show(s6b, t, 42.5);
  { pop(prof, t, 39.85); const f = t > 40.5; fb6.innerHTML = f ? `${check(42, GRN)} Following` : '＋ Follow'; fb6.style.background = f ? '#E8F6EE' : PUR; fb6.style.color = f ? GRN : '#fff'; fb6.style.transform = `scale(${press(t, 40.42)})`;
    eps6.forEach((e, k) => pop(e, t, 41.2 + k * 0.16, 1e9, k === 3 ? `scale(${bump(t, 41.9, 0.4, 0.12)})` : '')); }
  // ---- S7 end
  pop(endL, t, 44.0, 1e9, `rotate(${(1 - clamp(sp(t, 44.0))) * -12}deg)`); show(e1, t, 44.2); show(e2, t, 44.45); show(e3, t, 44.7);
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p) * 50}% 0 ${(1 - p) * 50}%)`; }
};
window.DURATION = 45.8;
window.seek(0);
</script>
</body>
</html>
