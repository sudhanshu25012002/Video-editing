// ===================== HeliosLabs · Business websites — split-panel transitions + typewriter headlines =====================
const RED = '#E5484D', TEAL = '#0E7C7B', SAND = '#E9DCC8';
const SC = [0, 7.1, 14.3, 23.6, 31.4, 36.5];
const scenes = SC.map((s, k) => E(stage, { zIndex: 1 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5] = scenes;
const ramp = (t, a, d) => inout(clamp((t - a) / d));
function fadeUp(e, t, a, b = 1e9, dy = 60, extra = '') { const p = sp(t, a), q = clamp((t - b) / 0.3); e.style.opacity = clamp((t - a) / 0.25) * (1 - q); e.style.transform = `${extra} translateY(${(1 - p) * dy}px)`; e.style.visibility = (t < a || q >= 1) ? 'hidden' : 'visible'; }
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
// split-panel: a copy-free trick — the outgoing scene is shown as two clipped halves sliding apart
const halves = [E(stage, { inset: '0px', zIndex: 200, pointerEvents: 'none' }), E(stage, { inset: '0px', zIndex: 200, pointerEvents: 'none' })];
// typewriter headline
function TW(p, y, size, html, color = INK) { const e = E(p, { top: y + 'px', fontSize: size + 'px', color, left: '0px', width: '1080px', textAlign: 'center', fontWeight: 800, letterSpacing: '-0.035em', whiteSpace: 'nowrap', lineHeight: 1.1 }); e.src = html; e.plain = html.replace(/<[^>]+>/g, ''); return e; }
function type(e, t, a, b = 1e9, cps = 32) { const q = clamp((t - b) / 0.25); e.style.visibility = t < a || q >= 1 ? 'hidden' : 'visible'; e.style.opacity = 1 - q; if (t < a) return;
  const n = Math.floor((t - a) * cps); let idx = 0; let out = ''; const parts = e.src.split(/(<[^>]+>)/);
  for (const s of parts) { if (s.startsWith('<')) { out += s; continue; } for (const ch of s) { if (idx < n) out += ch; idx++; } }
  const done = n >= e.plain.length; out += `<span style="display:inline-block;width:0.08em;height:0.9em;margin-left:0.06em;vertical-align:-0.08em;background:${PUR};opacity:${done ? (Math.sin(t * 9) > 0 ? 1 : 0) : 1}"></span>`; e.innerHTML = out; }
const star = n => '★★★★★'.slice(0, n);

// ===================== S0: searching… no website =====================
const s0a = TW(S0, 200, 56, 'Customers are <span class="pur">searching for you</span>');
const s0b = TW(S0, 285, 56, 'but find <span style="color:#E5484D">no website</span> 😕');
const srch = E(S0, { left: '90px', top: '420px', width: '900px', height: '1040px' }, `
  <div style="position:absolute;left:30px;top:30px;width:840px;height:96px;border-radius:48px;box-shadow:0 0 0 3px ${LIN};display:flex;align-items:center;padding:0 34px;gap:16px;font-size:34px;box-sizing:border-box">🔍 <span class="q" style="font-weight:600"></span></div>
  <div class="rs" style="position:absolute;left:30px;top:160px;width:840px"></div>`, 'card');
const srQ = srch.querySelector('.q'), srR = srch.querySelector('.rs');
const res0 = [E(srR, { left: '0px', top: '0px', width: '840px', height: '360px', borderRadius: '26px', background: '#F7F3EC' }, `<div style="position:absolute;left:30px;top:26px;font-size:40px;font-weight:900">Aarav Interiors</div><div style="position:absolute;left:30px;top:84px;font-size:26px;color:${MUT}">Interior design studio · Pune · ★ 4.8</div>
    ${['📞 Call', '📍 Directions', '🌐 Website'].map((s, i) => `<div class="b${i}" style="position:absolute;left:${30 + i * 270}px;top:150px;width:250px;height:80px;border-radius:40px;box-shadow:0 0 0 3px ${LIN};font-size:28px;font-weight:800;display:grid;place-items:center">${s}</div>`).join('')}
    <div class="nw" style="position:absolute;left:30px;top:260px;padding:14px 24px;border-radius:20px;background:#FDE8E8;color:${RED};font-size:28px;font-weight:900">✕ No website found</div>`),
  E(srR, { left: '0px', top: '400px', width: '840px', height: '300px', borderRadius: '26px', background: '#F7F3EC', opacity: 0.55 }, `<div style="position:absolute;left:30px;top:26px;font-size:36px;font-weight:900">Other studio nearby</div><div style="position:absolute;left:30px;top:80px;font-size:26px;color:${GRN};font-weight:700">otherstudio.in · Portfolio · Reviews · Book a visit</div><div style="position:absolute;left:30px;top:150px;display:flex;gap:12px">${['🛋️', '🪴', '🛏️', '🪑'].map(e => `<div style="width:110px;height:110px;border-radius:20px;background:${SAND};font-size:56px;display:grid;place-items:center">${e}</div>`).join('')}</div>`)];
const wbtn0 = res0[0].querySelector('.b2'), nw0 = res0[0].querySelector('.nw');
const away0 = E(S0, { left: '640px', top: '1260px', padding: '18px 28px', borderRadius: '34px', background: INK, color: '#fff', fontSize: '30px', fontWeight: 800, zIndex: 5, whiteSpace: 'nowrap' }, '👋 Customer goes elsewhere');

// ===================== S1: social page isn't enough =====================
const s1a = TW(S1, 200, 54, 'Your social page <span class="pur">introduces</span> you…');
const s1b = TW(S1, 285, 54, 'but customers need <span class="pur">more</span> to trust 🤔');
const soc = E(S1, { left: '230px', top: '440px', width: '620px', height: '760px' }, `
  <div style="position:absolute;left:30px;top:30px;width:120px;height:120px;border-radius:60px;background:${TEAL};color:#fff;font-size:52px;font-weight:900;display:grid;place-items:center">A</div>
  <div style="position:absolute;left:176px;top:40px;font-size:32px;font-weight:800">aarav.interiors</div><div style="position:absolute;left:176px;top:88px;font-size:24px;color:${MUT}">Interior design studio ✨</div>
  <div style="position:absolute;left:30px;top:190px;width:560px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${['🛋️', '🪴', '🛏️', '🪑', '🖼️', '💡'].map((e, i) => `<div style="height:180px;border-radius:12px;background:${[SAND, '#DCEBDF', '#E7DDF7', '#F8E1E4', '#DDE4F1', '#FDE2C8'][i]};font-size:80px;display:grid;place-items:center">${e}</div>`).join('')}</div>`, 'card');
const QQ = [['💰 Pricing?', 60, 520], ['🖼️ Past projects?', 690, 470], ['⭐ Reviews?', 40, 1000], ['📍 Where are you?', 720, 960], ['📞 How to contact?', 360, 1240]];
const qq1 = QQ.map(([s, x, y]) => E(S1, { left: x + 'px', top: y + 'px', padding: '16px 24px', borderRadius: '28px 28px 28px 8px', background: '#fff', boxShadow: '0 14px 30px rgba(28,23,38,0.16)', fontSize: '30px', fontWeight: 800, zIndex: 4, whiteSpace: 'nowrap' }, s));
const trust1 = E(S1, { left: '240px', top: '1350px', width: '600px', zIndex: 4 }, `<div style="display:flex;justify-content:space-between;font-size:28px;font-weight:800"><span>🤝 Trust</span><span class="tv"></span></div><div style="margin-top:12px;height:26px;border-radius:13px;background:#EEE6D8"><div class="tb" style="height:26px;border-radius:13px;background:${RED}"></div></div>`);
const tv1 = trust1.querySelector('.tv'), tb1 = trust1.querySelector('.tb');

// ===================== S2: the business website =====================
const s2a = TW(S2, 200, 54, 'A <span class="pur">professional business website</span>');
const web = E(S2, { left: '90px', top: '320px', width: '900px', height: '1100px', overflow: 'hidden' }, `
  <div style="position:absolute;left:0;top:0;width:900px;height:66px;background:#F1EEE8;display:flex;align-items:center;gap:9px;padding-left:22px;box-sizing:border-box;z-index:3">${[RED, AMB, GRN].map(c => `<div style="width:15px;height:15px;border-radius:8px;background:${c}"></div>`).join('')}<div class="mono" style="margin-left:14px;width:700px;height:40px;border-radius:20px;background:#fff;font-size:22px;color:${MUT};display:flex;align-items:center;padding-left:18px;box-sizing:border-box">🔒 aaravinteriors.in</div></div>
  <div class="pg" style="position:absolute;left:0;top:66px;width:900px">
    <div style="height:90px;background:${TEAL};color:#fff;display:flex;align-items:center;padding:0 30px;font-size:32px;font-weight:900;letter-spacing:.06em">AARAV INTERIORS<span style="margin-left:auto;font-size:22px;font-weight:700;letter-spacing:0;opacity:.85">Services · Work · Reviews · Contact</span></div>
    <div class="sec s0" style="height:330px;background:linear-gradient(120deg,${SAND},#F6EFE4);position:relative"><div style="position:absolute;left:40px;top:50px;font-size:52px;font-weight:900;line-height:1.05">Spaces designed<br>around you.</div><div style="position:absolute;left:40px;top:200px;padding:16px 30px;border-radius:30px;background:${TEAL};color:#fff;font-size:26px;font-weight:800">Book a consultation</div><div style="position:absolute;right:60px;top:40px;font-size:200px">🛋️</div></div>
    <div class="sec s1" style="padding:34px 40px"><div style="font-size:36px;font-weight:900">Our services</div><div style="margin-top:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[['🏠', 'Home interiors'], ['🏢', 'Office design'], ['🛠️', 'Renovation']].map(([e, n]) => `<div style="height:170px;border-radius:22px;background:#F7F3EC;text-align:center;padding-top:26px;box-sizing:border-box"><div style="font-size:66px">${e}</div><div style="font-size:24px;font-weight:800;margin-top:10px">${n}</div></div>`).join('')}</div></div>
    <div class="sec s2" style="padding:20px 40px"><div style="font-size:36px;font-weight:900">Our work</div><div style="margin-top:20px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${['🛋️', '🛏️', '🪴', '🍽️', '🛁', '💡', '🪑', '🖼️'].map((e, i) => `<div style="height:150px;border-radius:16px;background:${[SAND, '#E7DDF7', '#DCEBDF', '#FDE2C8', '#DDE4F1', '#F8E1E4', SAND, '#DCEBDF'][i]};font-size:70px;display:grid;place-items:center">${e}</div>`).join('')}</div></div>
    <div class="sec s3" style="padding:30px 40px"><div style="font-size:36px;font-weight:900">What clients say</div><div style="margin-top:18px;display:flex;gap:16px">${[['Riya M.', 'Loved every detail of our new home!'], ['Kunal S.', 'On time, on budget, beautiful work.']].map(([n, q]) => `<div style="flex:1;height:190px;border-radius:22px;background:#F7F3EC;padding:22px;box-sizing:border-box"><div style="color:${AMB};font-size:30px">${star(5)}</div><div style="font-size:24px;font-weight:700;margin-top:8px;line-height:1.35">“${q}”</div><div style="font-size:22px;color:${MUT};margin-top:8px;font-weight:700">— ${n}</div></div>`).join('')}</div></div>
    <div class="sec s4" style="padding:30px 40px"><div style="font-size:36px;font-weight:900">Get in touch</div><div style="margin-top:18px;display:flex;gap:16px">${['📞 Call us', '💬 WhatsApp', '📧 Enquire'].map((s, i) => `<div style="flex:1;height:96px;border-radius:26px;background:${i === 2 ? TEAL : '#F7F3EC'};color:${i === 2 ? '#fff' : INK};font-size:28px;font-weight:800;display:grid;place-items:center">${s}</div>`).join('')}</div></div>
  </div>`, 'card');
const wPg = web.querySelector('.pg'), wSec = [...web.querySelectorAll('.sec')];
const LAB2 = [[16.6, '✓ Showcase services'], [18.2, '✓ Display your work'], [19.74, '✓ Testimonials'], [22.7, '✓ Easy to contact']];
const lab2 = LAB2.map(([ts, s]) => E(S2, { left: '0px', width: '1080px', top: '1436px', display: 'flex', justifyContent: 'center', zIndex: 5 }, `<span style="padding:12px 26px;border-radius:30px;background:${INK};color:#fff;font-size:28px;font-weight:800">${s}</span>`));
const SCROLL = [[16.4, 0], [18.0, 420], [19.5, 680], [22.4, 1000]];

// ===================== S3: designed around brand · services · goals =====================
const lgw3 = E(S3, { left: '485px', top: '330px', width: '110px', height: '110px' }); const lg3 = logoSVG(110); lgw3.appendChild(lg3);
const s3a = TW(S3, 190, 54, 'At <span class="pur">HeliosLabs</span> we build websites');
const s3b = TW(S3, 264, 44, 'designed around…', MUT);
const PIL = [[28.26, '🎨', 'Your brand', 'colours · logo · tone', '#EFE7FD'], [29.1, '🧰', 'Your services', 'clear, easy to scan', '#E3F6EA'], [30.46, '🎯', 'Your goals', 'more enquiries & leads', '#FFF1D6']];
const pil3 = PIL.map(([ts, e, n, d, bg], k) => E(S3, { left: '120px', top: (470 + k * 330) + 'px', width: '840px', height: '290px' }, `<div style="position:absolute;left:34px;top:50px;width:190px;height:190px;border-radius:50px;background:${bg};font-size:110px;display:grid;place-items:center">${e}</div><div style="position:absolute;left:270px;top:80px;font-size:56px;font-weight:900">${n}</div><div style="position:absolute;left:270px;top:160px;font-size:32px;color:${MUT};font-weight:600">${d}</div>`, 'card'));
const sw3 = E(pil3[0], { left: '620px', top: '100px', display: 'flex', gap: '10px' }, [TEAL, SAND, INK, AMB].map(c => `<div style="width:42px;height:90px;border-radius:12px;background:${c}"></div>`).join(''));
const gl3 = E(pil3[2], { left: '650px', top: '60px', width: '180px', height: '170px' }, `<svg width="180" height="170"><polyline class="gp" points="10,150 50,120 85,128 128,70 170,20" fill="none" stroke="${GRN}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`);
const glP = gl3.querySelector('.gp');

// ===================== S4: find · understand · trust =====================
const s4a = TW(S4, 200, 54, 'Easier to <span class="pur">find</span>, <span class="pur">understand</span>');
const s4b = TW(S4, 285, 54, '& <span class="pur">trust</span> you 🤝');
const FUT = [[33.5, '🔎', 'Find you'], [34.3, '💡', 'Understand you'], [35.6, '🤝', 'Trust you']];
const fut4 = FUT.map(([ts, e, n], k) => E(S4, { left: (80 + k * 320) + 'px', top: '480px', width: '280px', height: '330px' }, `<div style="position:absolute;left:55px;top:40px;width:170px;height:170px;border-radius:85px;background:#EFE7FD;font-size:90px;display:grid;place-items:center">${e}</div><div style="position:absolute;left:0;width:280px;top:240px;text-align:center;font-size:34px;font-weight:900">${n}</div>`, 'card'));
const trust4 = E(S4, { left: '140px', top: '900px', width: '800px', height: '320px' }, `<div style="position:absolute;left:40px;top:40px;font-size:36px;font-weight:900">🤝 Customer trust</div><div class="tv" style="position:absolute;right:40px;top:34px;font-size:56px;font-weight:900;color:${GRN}"></div>
  <div style="position:absolute;left:40px;top:150px;width:720px;height:40px;border-radius:20px;background:#EEE6D8"><div class="tb" style="height:40px;border-radius:20px;background:linear-gradient(90deg,${AMB},${GRN})"></div></div><div style="position:absolute;left:40px;top:220px;font-size:26px;font-weight:700;color:${MUT}">with a professional website</div>`, 'card');
const tv4 = trust4.querySelector('.tv'), tb4 = trust4.querySelector('.tb');

// ===================== S5: CTA =====================
E(S5, { left: '190px', top: '330px', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(90,23,230,0.18), rgba(90,23,230,0) 65%)' });
const endL = E(S5, { left: '390px', top: '450px', width: '300px', height: '300px' }, logoImg(300));
const s5a = TW(S5, 820, 62, 'Build your <span class="pur">business website</span>');
const s5b = TW(S5, 910, 62, 'with HeliosLabs ✨');
const cta5 = E(S5, { left: '290px', top: '1050px', width: '500px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '34px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3 }, 'Websites · Apps · Software');

const SUBS = [
  [0.0, 6.9, 'Imagine a potential customer searching for your business, but finding no proper website to learn about your services.'],
  [7.1, 14.1, 'Your social media page might introduce your business, but customers often need more information before trusting you.'],
  [14.3, 19.3, 'A professional business website helps you showcase your services, display your work,'],
  [19.3, 23.6, 'share customer testimonials and make it easy for people to contact you.'],
  [23.6, 31.3, 'At HeliosLabs, we build professional websites designed around your brand, your services and your business goals.'],
  [31.5, 36.4, 'Make it easier for customers to find you, understand you and trust you.'],
  [36.5, 41.0, 'Build your business website with HeliosLabs.'],
];
const subBox = document.querySelector('#sub span');
window.seek = function (t) {
  // split-panel: during 0.5 s after a cut, the previous scene stays visible as two halves sliding apart (top up, bottom down)
  let prevK = -1, p = 0; SC.slice(1).forEach((c, i) => { if (t >= c && t < c + 0.5) { prevK = i; p = inout(clamp((t - c) / 0.5)); } });
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; const on = (t >= s && t < next) || k === prevK; S.style.display = on ? 'block' : 'none'; S.style.zIndex = k === prevK ? 150 : 1 + k;
    S.style.clipPath = 'none'; S.style.transform = 'none'; });
  halves.forEach(h => h.style.display = 'none');
  if (prevK >= 0) { const S = scenes[prevK]; S.style.clipPath = `polygon(0 0, 100% 0, 100% ${50 - p * 50}%, 0 ${50 - p * 50}%, 0 ${50 + p * 50}%, 100% ${50 + p * 50}%, 100% 100%, 0 100%)`; }
  // ---- S0
  type(s0a, t, 0.1); type(s0b, t, 3.5);
  { pop(srch, t, 0.2); const q = 'aarav interiors pune'; srQ.textContent = q.slice(0, Math.floor(clamp((t - 0.6) / 1.4) * q.length)); srQ.style.color = INK;
    res0.forEach((r, k) => fadeUp(r, t, 2.6 + k * 0.25, 1e9, 60));
    wbtn0.style.opacity = t > 3.94 ? 0.35 : 1; wbtn0.style.textDecoration = t > 3.94 ? 'line-through' : 'none'; pop(nw0, t, 4.4, 1e9, `scale(${bump(t, 4.4, 0.35, 0.1)})`); pop(away0, t, 5.6); }
  // ---- S1
  type(s1a, t, 7.3); type(s1b, t, 10.7);
  { pop(soc, t, 7.25); qq1.forEach((q, k) => pop(q, t, 11.2 + k * 0.22, 1e9, `rotate(${Math.sin(t * 2 + k) * 3}deg) translateY(${Math.sin(t * 2.2 + k) * 8}px)`));
    tv1.textContent = '35%'; tb1.style.width = (35 * ramp(t, 12.9, 0.6)) + '%'; trust1.style.opacity = clamp((t - 12.9) / 0.3); }
  // ---- S2
  type(s2a, t, 14.5);
  { pop(web, t, 14.35); let y = 0; SCROLL.forEach(([ts, v], i) => { if (t > ts) { const prev = i ? SCROLL[i - 1][1] : 0; y = lerp(prev, v, ramp(t, ts, 0.6)); } }); wPg.style.transform = `translateY(${-y}px)`;
    wSec.forEach((s, k) => s.style.boxShadow = 'none');
    let cur = -1; LAB2.forEach(([ts], k) => { if (t > ts) cur = k; }); lab2.forEach((l, k) => { l.style.visibility = k === cur ? 'visible' : 'hidden'; l.style.transform = `scale(${k === cur ? clamp(sp(t, LAB2[k][0])) : 0})`; }); }
  // ---- S3
  animLogo(lg3, t, 24.1); type(s3a, t, 24.2); type(s3b, t, 27.4);
  { pil3.forEach((c, k) => fadeUp(c, t, PIL[k][0] - 0.15, 1e9, 120)); sw3.style.opacity = ramp(t, 28.6, 0.4); glP.style.strokeDashoffset = 1 - ramp(t, 30.7, 0.7); }
  // ---- S4
  type(s4a, t, 31.6); type(s4b, t, 35.2);
  { fut4.forEach((c, k) => pop(c, t, FUT[k][0], 1e9, `translateY(${Math.sin(t * 2 + k) * 6}px)`)); pop(trust4, t, 32.0); const v = 35 + 60 * ramp(t, 35.7, 0.8); tv4.textContent = Math.round(v) + '%'; tb4.style.width = v + '%'; }
  // ---- S5
  pop(endL, t, 36.65, 1e9, `rotate(${(1 - clamp(sp(t, 36.65))) * -12}deg)`); type(s5a, t, 36.8); type(s5b, t, 37.9); pop(cta5, t, 39.4);
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p2 = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p2) * 50}% 0 ${(1 - p2) * 50}%)`; }
};
window.DURATION = 41.0;
window.seek(0);
</script>
</body>
</html>
