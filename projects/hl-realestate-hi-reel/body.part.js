// ===================== HeliosLabs · Real estate (Hinglish) — map-pin theme, zoom-through transitions, wave headlines =====================
const RED = '#E5484D', SAF = '#E07A1F', TERR = '#B5532E', WAG = '#25D366', MAPB = '#F2E6D3';
const SC = [0, 8.4, 13.6, 24.1, 36.1, 43.2];
const scenes = SC.map((s, k) => E(stage, { zIndex: 1 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5] = scenes;
const ramp = (t, a, d) => inout(clamp((t - a) / d));
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
function fadeUp(e, t, a, b = 1e9, dy = 60, extra = '') { const p = sp(t, a), q = clamp((t - b) / 0.3); e.style.opacity = clamp((t - a) / 0.25) * (1 - q); e.style.transform = `${extra} translateY(${(1 - p) * dy}px)`; e.style.visibility = (t < a || q >= 1) ? 'hidden' : 'visible'; }
// wave headline: each character rises with a small overshoot
function WV(p, y, size, html, color = INK) { const e = E(p, { top: y + 'px', left: '0px', width: '1080px', textAlign: 'center', fontSize: size + 'px', fontWeight: 800, letterSpacing: '-0.03em', whiteSpace: 'nowrap', color, lineHeight: 1.1, zIndex: 10 });
  e.innerHTML = html.split(/(<[^>]+>)/).map(s => s.startsWith('<') ? s : [...s].map(ch => ch === ' ' ? ' ' : `<span class="c" style="display:inline-block">${ch}</span>`).join('')).join(''); e.cs = [...e.querySelectorAll('.c')]; return e; }
function wave(e, t, a, b = 1e9, st = 0.018) { const q = clamp((t - b) / 0.25); e.style.visibility = t < a || q >= 1 ? 'hidden' : 'visible'; e.style.opacity = 1 - q;
  e.cs.forEach((c, i) => { const s = a + i * st, p = clamp(springS(t - s, 2.8, 0.5), 0, 1.25); c.style.transform = `translateY(${(1 - p) * 40}px)`; c.style.opacity = clamp((t - s) / 0.12); }); }
const pinSVG = (s, c = SAF) => `<svg width="${s}" height="${s * 1.3}" viewBox="0 0 40 52"><path d="M20 51 C20 51 3 31 3 19 A17 17 0 0 1 37 19 C37 31 20 51 20 51 Z" fill="${c}"/><circle cx="20" cy="19" r="7" fill="#fff"/></svg>`;
const HOMES = [['🏡', '3 BHK Villa', '₹1.2 Cr', '#FBE3C8'], ['🏢', '2 BHK Flat', '₹68 L', '#E3EEDF'], ['🏠', 'Independent House', '₹95 L', '#F6DCD2'], ['🏘️', 'Row House', '₹82 L', '#E8E0F4'], ['🏬', 'Shop / Office', '₹55 L', '#DCE7F3']];
const mapBG = (w, h) => `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0"><rect width="${w}" height="${h}" fill="${MAPB}"/>${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${i * h / 6 + 20} C ${w * 0.3} ${i * h / 6 - 30}, ${w * 0.6} ${i * h / 6 + 60}, ${w} ${i * h / 6 + 10}" stroke="#fff" stroke-width="${i % 3 ? 10 : 22}" fill="none"/>`).join('')}${Array.from({ length: 5 }, (_, i) => `<path d="M${i * w / 4 + 30} 0 L ${i * w / 4 - 40} ${h}" stroke="#fff" stroke-width="${i % 2 ? 10 : 18}"/>`).join('')}<path d="M${w * 0.62} 0 Q ${w * 0.8} ${h * 0.4} ${w} ${h * 0.45} L ${w} 0 Z" fill="#CFE3EE"/><circle cx="${w * 0.2}" cy="${h * 0.75}" r="${w * 0.09}" fill="#D7E8C9"/></svg>`;

// ===================== S0: WhatsApp forwarding to every customer =====================
const s0a = WV(S0, 190, 50, 'Real estate business mein hain? 🏠');
const s0b = WV(S0, 268, 50, 'Har customer ko <span style="color:#25A35A">WhatsApp</span> par photos?');
const wa0 = E(S0, { left: '170px', top: '400px', width: '740px', height: '1040px', overflow: 'hidden' }, `<div style="height:110px;background:#075E54;color:#fff;display:flex;align-items:center;gap:16px;padding:0 26px"><div style="width:66px;height:66px;border-radius:33px;background:#fff3;display:grid;place-items:center;font-size:34px">🏢</div><div><div style="font-size:30px;font-weight:800">Sharma Properties</div><div class="sub" style="font-size:22px;opacity:.85">Forwarding…</div></div></div>
  <div class="ms" style="position:absolute;left:0;top:110px;width:740px;height:930px;background:#ECE5DD"></div>`, 'card');
const ms0 = wa0.querySelector('.ms');
const FW = [1.6, 2.1, 2.6, 3.1, 3.6, 4.4, 5.0, 5.6, 6.2];
const fw0 = FW.map((ts, i) => E(ms0, { right: '22px', top: (24 + i * 230) + 'px', width: '470px', height: '210px', borderRadius: '20px 20px 4px 20px', background: '#DCF8C6', padding: '10px', boxSizing: 'border-box' }, `<div style="font-size:18px;color:${MUT};font-style:italic;font-weight:700">↪ Forwarded</div><div style="display:flex;gap:12px;margin-top:6px"><div style="width:180px;height:150px;border-radius:12px;background:${HOMES[i % 5][3]};display:grid;place-items:center;font-size:80px">${HOMES[i % 5][0]}</div><div style="font-size:24px;font-weight:800;line-height:1.35">${HOMES[i % 5][1]}<br><span style="color:${TERR}">${HOMES[i % 5][2]}</span><br><span style="font-size:20px;color:${MUT}">📍 Location details…</span></div></div>`));
const cnt0 = E(S0, { left: '640px', top: '380px', padding: '18px 26px', borderRadius: '30px', background: WAG, color: '#fff', fontSize: '30px', fontWeight: 900, zIndex: 5, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(37,211,102,0.4)' }, '');

// ===================== S1: all properties on one website (map pins → site) =====================
const s1a = WV(S1, 190, 56, 'Sochiye… 💭');
const s1b = WV(S1, 270, 50, 'saari properties <span style="color:#E07A1F">ek hi website</span> par!');
const map1 = E(S1, { left: '90px', top: '400px', width: '900px', height: '1060px', overflow: 'hidden' }, mapBG(900, 1060), 'card');
const PINS = [[180, 300], [520, 220], [720, 520], [300, 640], [600, 820], [160, 900], [800, 860]];
const pins1 = PINS.map(([x, y], k) => E(map1, { left: (x - 30) + 'px', top: (y - 78) + 'px', width: '60px', height: '78px', zIndex: 3 }, pinSVG(60, k % 2 ? TERR : SAF)));
const site1 = E(map1, { left: '150px', top: '330px', width: '600px', height: '400px', borderRadius: '30px', background: '#fff', boxShadow: '0 30px 60px rgba(28,23,38,0.3)', zIndex: 5, overflow: 'hidden' }, `<div style="height:70px;background:${TERR};color:#fff;display:flex;align-items:center;padding:0 22px;font-size:26px;font-weight:900">🏠 sharmaproperties.in</div><div style="padding:18px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${HOMES.concat([HOMES[0]]).map(h => `<div style="height:140px;border-radius:16px;background:${h[3]};display:grid;place-items:center;font-size:64px">${h[0]}</div>`).join('')}</div>`);

// ===================== S2: explore · photos · price & details · enquiry =====================
const s2a = WV(S2, 190, 48, 'Customers <span style="color:#E07A1F">explore</span>, photos dekhein,');
const s2b = WV(S2, 266, 48, 'details check karein & <span class="pur">enquire</span> 📩');
const br2 = E(S2, { left: '50px', top: '400px', width: '980px', height: '1040px', overflow: 'hidden' }, `<div style="height:64px;background:#F1EEE8;display:flex;align-items:center;gap:9px;padding-left:22px">${['#E5484D', '#E8A33D', '#1F9D55'].map(c => `<div style="width:14px;height:14px;border-radius:7px;background:${c}"></div>`).join('')}<div class="mono" style="margin-left:14px;width:760px;height:38px;border-radius:19px;background:#fff;font-size:21px;color:${MUT};display:flex;align-items:center;padding-left:18px;box-sizing:border-box">🔒 sharmaproperties.in/properties</div></div>
  <div style="height:80px;background:${TERR};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:30px;font-weight:900">🏠 SHARMA PROPERTIES<span style="margin-left:auto;font-size:22px;font-weight:700;opacity:.9">Buy · Rent · Sell</span></div>
  <div class="mp" style="position:absolute;left:0;top:144px;width:440px;height:896px;overflow:hidden">${mapBG(440, 896)}</div>
  <div class="ls" style="position:absolute;left:460px;top:160px;width:500px"></div>
  <div class="dt" style="position:absolute;left:440px;top:144px;width:540px;height:896px;background:#fff"></div>`, 'card');
const mp2 = br2.querySelector('.mp'), ls2 = br2.querySelector('.ls'), dt2 = br2.querySelector('.dt');
const mpins = [[100, 200], [300, 150], [220, 420], [340, 600], [120, 700]].map(([x, y], k) => E(mp2, { left: (x - 26) + 'px', top: (y - 68) + 'px', width: '52px', height: '68px' }, pinSVG(52, SAF)));
const rows2 = HOMES.slice(0, 4).map((h, k) => E(ls2, { left: '0px', top: (k * 215) + 'px', width: '500px', height: '195px', borderRadius: '22px', background: '#fff', boxShadow: '0 0 0 2px #E2D8C6' }, `<div style="position:absolute;left:12px;top:12px;width:170px;height:170px;border-radius:16px;background:${h[3]};display:grid;place-items:center;font-size:84px">${h[0]}</div><div style="position:absolute;left:200px;top:30px;font-size:28px;font-weight:900">${h[1]}</div><div class="rp" style="position:absolute;left:200px;top:78px;font-size:30px;font-weight:900;color:${TERR}">${h[2]}</div><div style="position:absolute;left:200px;top:126px;font-size:22px;color:${MUT};font-weight:700">📍 Nagpur</div>`));
dt2.innerHTML = `<div class="gl" style="position:relative;height:330px;overflow:hidden"><div class="gs" style="position:absolute;left:0;top:0;width:1620px;height:330px;display:flex">${['🏡', '🛋️', '🍳'].map((e, i) => `<div style="width:540px;height:330px;background:${['#FBE3C8', '#F6DCD2', '#E3EEDF'][i]};display:grid;place-items:center;font-size:170px">${e}</div>`).join('')}</div><div style="position:absolute;right:16px;bottom:14px;padding:6px 14px;border-radius:14px;background:#0008;color:#fff;font-size:20px;font-weight:800">📷 1/12</div></div>
  <div style="padding:20px 26px"><div style="font-size:36px;font-weight:900">3 BHK Villa</div><div class="dp" style="font-size:36px;font-weight:900;color:${TERR};margin-top:6px;display:inline-block">₹1.2 Cr</div></div>
  <div class="dd" style="padding:0 26px;display:grid;grid-template-columns:1fr 1fr;gap:10px">${[['🛏️', '3 Bedrooms'], ['📐', '1,600 sqft'], ['🚗', 'Parking'], ['🌳', 'Garden']].map(([e, s]) => `<div style="height:76px;border-radius:16px;background:#FBF4EA;display:flex;align-items:center;gap:10px;padding-left:16px;font-size:24px;font-weight:800">${e} ${s}</div>`).join('')}</div>
  <div class="fm" style="margin:20px 26px;border-radius:22px;box-shadow:0 0 0 2px #E2D8C6;padding:18px;box-sizing:border-box"><div style="font-size:26px;font-weight:900">📩 Enquire about this property</div>${['Name', 'Phone'].map(l => `<div class="fi" style="margin-top:12px;height:58px;border-radius:14px;background:#FBF4EA;display:flex;align-items:center;padding-left:16px;font-size:24px;color:${MUT};font-weight:700">${l}</div>`).join('')}<div class="sb" style="margin-top:14px;height:68px;border-radius:20px;background:${TERR};color:#fff;font-size:28px;font-weight:800;display:grid;place-items:center">Send enquiry</div></div>
  <div class="ok" style="position:absolute;left:40px;top:330px;width:460px;height:230px;border-radius:30px;background:#fff;box-shadow:0 30px 60px rgba(28,23,38,0.3);text-align:center"><div style="margin:28px auto 0;width:86px;height:86px;border-radius:43px;background:${GRN};color:#fff;font-size:50px;font-weight:900;display:grid;place-items:center">✓</div><div style="margin-top:12px;font-size:30px;font-weight:900">Enquiry received!</div></div>`;
const gs2 = dt2.querySelector('.gs'), dp2 = dt2.querySelector('.dp'), dd2 = dt2.querySelector('.dd'), fi2 = [...dt2.querySelectorAll('.fi')], sb2 = dt2.querySelector('.sb'), ok2 = dt2.querySelector('.ok');
const TAG2 = [[14.8, '🗺️ Explore'], [16.6, '📷 Photos'], [18.4, '💰 Price & details'], [20.3, '📩 Direct enquiry']];
const tag2 = E(S2, { left: '0px', width: '1080px', top: '1450px', display: 'flex', justifyContent: 'center', gap: '12px', zIndex: 5 }, TAG2.map(([, s]) => `<span class="tg" style="padding:12px 20px;border-radius:26px;background:#fff;box-shadow:0 0 0 2px #E2D8C6;font-size:24px;font-weight:800;white-space:nowrap">${s}</span>`).join(''));
const tgs2 = [...tag2.querySelectorAll('.tg')];

// ===================== S3: HeliosLabs builds (flip-in tiles) =====================
const lgw3 = E(S3, { left: '485px', top: '360px', width: '110px', height: '110px' }); const lg3 = logoSVG(110); lgw3.appendChild(lg3);
const s3a = WV(S3, 190, 50, 'At <span class="pur">HeliosLabs</span>, hum banate hain');
const s3b = WV(S3, 268, 44, 'real estate ke liye <span style="color:#E07A1F">professional websites</span>');
const FT = [[29.98, '🏘️', 'Property listings'], [31.3, '🔎', 'Search filters'], [32.5, '📄', 'Detailed property pages'], [34.4, '📩', 'Enquiry forms']];
const ft3 = FT.map(([ts, e, n], k) => E(S3, { left: (100 + (k % 2) * 450) + 'px', top: (520 + Math.floor(k / 2) * 450) + 'px', width: '430px', height: '410px', perspective: '1200px' }, `<div class="in" style="position:absolute;inset:0;border-radius:32px;background:#FFFDF8;box-shadow:0 24px 60px rgba(28,23,38,0.14), 0 0 0 2px #E2D8C6;transform-style:preserve-3d"><div style="position:absolute;left:0;width:430px;top:56px;text-align:center;font-size:130px">${e}</div><div style="position:absolute;left:20px;width:390px;top:250px;text-align:center;font-size:38px;font-weight:900;line-height:1.15">${n}</div><div style="position:absolute;left:187px;top:350px;width:56px;height:8px;border-radius:4px;background:${SAF}"></div></div>`));

// ===================== S4: don't limit to WhatsApp → online presence =====================
const s4a = WV(S4, 190, 48, 'Properties ko sirf <span style="color:#25A35A">WhatsApp</span> tak');
const s4b = WV(S4, 266, 48, '<span style="color:#E5484D">limited</span> mat rakhiye ✋');
const box4 = E(S4, { left: '340px', top: '520px', width: '400px', height: '400px', borderRadius: '40px', border: `8px solid ${INK}`, boxSizing: 'border-box', zIndex: 3 }, `<div class="wa" style="position:absolute;left:100px;top:100px;width:184px;height:184px;border-radius:50px;background:${WAG};display:grid;place-items:center;font-size:110px;color:#fff">✆</div>`);
const bars4 = [0, 1, 2, 3].map(k => E(box4, { left: (60 + k * 80) + 'px', top: '-8px', width: '14px', height: '400px', background: INK, borderRadius: '7px' }));
const s4c = WV(S4, 1000, 50, 'Unhe dijiye ek <span style="color:#E07A1F">professional online presence</span>');
const globe4 = E(S4, { left: '190px', top: '480px', width: '700px', height: '480px', zIndex: 2, overflow: 'hidden' }, `<div style="height:80px;background:${TERR};color:#fff;display:flex;align-items:center;padding:0 26px;font-size:30px;font-weight:900">🏠 sharmaproperties.in</div><div style="padding:22px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px">${HOMES.concat([HOMES[1]]).map(h => `<div style="height:160px;border-radius:18px;background:${h[3]};display:grid;place-items:center;font-size:72px">${h[0]}</div>`).join('')}</div>`, 'card');
const rays4 = Array.from({ length: 12 }, (_, k) => E(S4, { left: '540px', top: '720px', width: '6px', height: '0px', background: SAF, borderRadius: '3px', transformOrigin: '50% 0%', zIndex: 1 }));
const reach4 = ['📱 Mobile', '🔎 Google', '🌍 Anywhere', '🕐 24/7'].map((s, k) => E(S4, { left: (110 + k * 225) + 'px', top: '1150px', padding: '14px 18px', borderRadius: '24px', background: '#fff', boxShadow: '0 12px 28px rgba(28,23,38,0.14)', fontSize: '26px', fontWeight: 800, zIndex: 4, whiteSpace: 'nowrap' }, s));

// ===================== S5: CTA =====================
E(S5, { left: '190px', top: '330px', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(224,122,31,0.2), rgba(224,122,31,0) 65%)' });
const pinBig = E(S5, { left: '450px', top: '360px', width: '180px', height: '234px', zIndex: 2 }, pinSVG(180, SAF));
const endL = E(S5, { left: '405px', top: '600px', width: '270px', height: '270px', zIndex: 3 }, logoImg(270));
const s5a = WV(S5, 930, 58, 'Build your <span style="color:#E07A1F">real estate website</span>');
const s5b = WV(S5, 1020, 58, 'with <span class="pur">HeliosLabs</span> 🏡');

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
window.seek = function (t) {
  // zoom-through: outgoing scene zooms up & fades (0.5 s) while the incoming one settles from 0.9 → 1
  let prevK = -1, p = 0; SC.slice(1).forEach((c, i) => { if (t >= c && t < c + 0.5) { prevK = i; p = inout(clamp((t - c) / 0.5)); } });
  scenes.forEach((S, k) => { const s = SC[k], next = k + 1 < SC.length ? SC[k + 1] : 1e9; const cur = t >= s && t < next; const on = cur || k === prevK; S.style.display = on ? 'block' : 'none';
    if (k === prevK) { S.style.zIndex = 150; S.style.transform = `scale(${1 + p * 0.6})`; S.style.opacity = 1 - p; S.style.filter = `blur(${p * 10}px)`; }
    else if (cur) { const q = clamp((t - s) / 0.5); S.style.zIndex = 1 + k; S.style.transform = `scale(${s > 0 ? 0.9 + 0.1 * inout(q) : 1})`; S.style.opacity = 1; S.style.filter = 'none'; } });
  // ---- S0
  wave(s0a, t, 0.1); wave(s0b, t, 2.2);
  { fadeUp(wa0, t, 0.3, 1e9, 500); const n = FW.filter(f => t > f).length; ms0.style.transform = `translateY(${-Math.max(0, (24 + n * 230) - 900)}px)`; ms0.style.transition = 'none';
    fw0.forEach((f, i) => pop(f, t, FW[i], 1e9, `translateX(${(1 - clamp(sp(t, FW[i]))) * 120}px)`)); cnt0.textContent = `📤 Sent to ${Math.round(n * 3.2)} customers`; pop(cnt0, t, 1.6, 1e9, `scale(${bump(t, FW[Math.max(0, n - 1)], 0.3, 0.1)})`); }
  // ---- S1
  wave(s1a, t, 8.6); wave(s1b, t, 9.6);
  { pop(map1, t, 8.45); pins1.forEach((pn, k) => { const ts = 9.0 + k * 0.18; const d = clamp(springS(t - ts, 2.6, 0.45), 0, 1.3); const g = ramp(t, 11.7, 0.6); const [x, y] = PINS[k];
      pn.style.visibility = t < ts ? 'hidden' : 'visible'; pn.style.left = (lerp(x, 450, g) - 30) + 'px'; pn.style.top = (lerp(y - 78 - (1 - clamp(d)) * 300, 520, g)) + 'px'; pn.style.opacity = 1 - g; });
    pop(site1, t, 12.1, 1e9, `scale(${bump(t, 12.1, 0.4, 0.06)})`); }
  // ---- S2
  wave(s2a, t, 13.8); wave(s2b, t, 18.3);
  { pop(br2, t, 13.65); mpins.forEach((m, k) => { m.style.transform = `translateY(${t > 14.8 ? -Math.max(0, Math.sin((t - 14.8 - k * 0.15) * 6)) * 18 : 0}px) scale(${clamp(sp(t, 14.0 + k * 0.1))})`; });
    rows2.forEach((r, k) => { fadeUp(r, t, 14.2 + k * 0.15, 1e9, 40); r.style.boxShadow = k === 0 && t > 15.8 && t < 16.4 ? `0 0 0 5px ${SAF}` : '0 0 0 2px #E2D8C6'; });
    const d = ramp(t, 16.2, 0.45); dt2.style.transform = `translateX(${(1 - d) * 560}px)`; dt2.style.visibility = t > 16.15 ? 'visible' : 'hidden';
    const gi = t < 16.9 ? 0 : t < 17.5 ? ramp(t, 16.9, 0.35) : 1 + ramp(t, 17.5, 0.35); gs2.style.transform = `translateX(${-gi * 540}px)`;
    dp2.style.transform = `scale(${t > 18.4 ? bump(t, 18.4, 0.4, 0.25) : 1})`; dp2.style.background = t > 18.4 && t < 19.4 ? '#FFF1D6' : 'transparent'; dd2.style.boxShadow = 'none';
    fi2.forEach((f, k) => { const s = ['Rahul Verma', '98xxx xxx21'][k]; const n = Math.floor(clamp((t - 19.6 - k * 0.5) / 0.4) * s.length); f.textContent = n > 0 ? s.slice(0, n) : ['Name', 'Phone'][k]; f.style.color = n > 0 ? INK : MUT; });
    sb2.style.transform = `scale(${press(t, 20.88)})`; sb2.style.background = t > 20.88 ? INK : TERR; pop(ok2, t, 21.2);
    tgs2.forEach((g, k) => { const on = t > TAG2[k][0]; g.style.background = on ? INK : '#fff'; g.style.color = on ? '#fff' : MUT; g.style.transform = `scale(${on ? bump(t, TAG2[k][0], 0.35, 0.12) : 1})`; }); }
  // ---- S3
  animLogo(lg3, t, 24.3); wave(s3a, t, 24.3); wave(s3b, t, 26.4);
  { ft3.forEach((f, k) => { const p2 = clamp(springS(t - FT[k][0] + 0.1, 1.8, 0.6), 0, 1.15); const inn = f.querySelector('.in'); f.style.visibility = t < FT[k][0] - 0.1 ? 'hidden' : 'visible'; inn.style.transform = `rotateY(${(1 - p2) * 90}deg)`; }); }
  // ---- S4
  wave(s4a, t, 36.3, 39.9); wave(s4b, t, 37.5, 39.9); wave(s4c, t, 40.2);
  { const br = ramp(t, 39.5, 0.5); pop(box4, t, 36.25, 1e9, `rotate(${br * 8}deg)`); box4.style.opacity = 1 - br; box4.style.visibility = br >= 1 ? 'hidden' : box4.style.visibility;
    bars4.forEach((b, k) => { b.style.transform = `translate(${br * (k - 1.5) * 160}px, ${br * 300}px) rotate(${br * (k - 1.5) * 40}deg)`; });
    box4.querySelector('.wa').style.transform = `translateX(${t < 39.5 ? Math.sin(t * 25) * 6 * clamp((t - 38.0) / 0.4) : 0}px)`;
    pop(globe4, t, 40.0); rays4.forEach((r, k) => { const u = clamp((t - 40.1) / 0.8); r.style.height = (Math.sin(u * Math.PI) * 420) + 'px'; r.style.transform = `rotate(${k * 30}deg)`; r.style.opacity = Math.sin(u * Math.PI); });
    reach4.forEach((r, k) => pop(r, t, 41.4 + k * 0.18)); }
  // ---- S5
  { const d = clamp(springS(t - 43.3, 2.4, 0.45), 0, 1.25); pinBig.style.transform = `translateY(${(1 - d) * -500}px)`; pinBig.style.visibility = t < 43.3 ? 'hidden' : 'visible';
    pop(endL, t, 43.7, 1e9, `rotate(${(1 - clamp(sp(t, 43.7))) * -12}deg)`); wave(s5a, t, 44.0); wave(s5b, t, 45.3); }
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p2 = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p2) * 50}% 0 ${(1 - p2) * 50}%)`; }
};
window.DURATION = 48.4;
window.seek(0);
</script>
</body>
</html>
