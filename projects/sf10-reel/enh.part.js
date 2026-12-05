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
