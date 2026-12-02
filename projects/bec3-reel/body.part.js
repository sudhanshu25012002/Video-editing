// ===================== Behind Every Click · Episode 3 — payment pending / webhooks =====================
const RED = '#E5484D', MINT = '#7CE0A3';
const SC = [0, 6.7, 11.4, 34.0, 39.2, 42.6, 46.5];
const scenes = SC.map((s, k) => E(stage, { zIndex: 1 + k }, '', 'scene'));
const [S0, S1, S2, S3, S4, S5, S6] = scenes;
const tdot = E(stage, {}, '', 'touch'), trip = E(stage, {}, '', 'ripple');
// touch path [time, x, y]; taps; visible windows
const TP = [[11.5, 760, 1300], [12.1, 750, 600], [12.26, 750, 600], [42.7, 540, 1400], [43.0, 540, 1035], [43.12, 540, 1035]];
const TAPS = [12.26, 43.12];
const TON = [[11.45, 13.0], [42.65, 43.9]];
const glitch = document.getElementById('glitch');
const gbars = Array.from({ length: 12 }, () => E(glitch, {}));
const pill = (txt, bg, fg, extra = '') => `<span style="display:inline-flex;align-items:center;gap:10px;padding:10px 22px;border-radius:30px;background:${bg};color:${fg};font-weight:800;${extra}">${txt}</span>`;
const PENDING = (fs = 30) => pill('⏳ Payment Pending', '#FFF1D6', '#A86200', `font-size:${fs}px`);
const PAID = (fs = 30) => pill('✓ Paid', '#E3F6EA', GRN, `font-size:${fs}px`);
const sicons = (c = INK) => `<svg width="96" height="26" viewBox="0 0 96 26"><rect x="0" y="16" width="6" height="8" rx="2" fill="${c}"/><rect x="9" y="11" width="6" height="13" rx="2" fill="${c}"/><rect x="18" y="6" width="6" height="18" rx="2" fill="${c}"/><rect x="27" y="1" width="6" height="23" rx="2" fill="${c}"/>
  <path d="M50 6c4.6 0 8.6 1.8 11.6 4.6l2.1-2.1C60 4.9 55.3 3 50 3s-10 1.9-13.7 5.5l2.1 2.1C41.4 7.8 45.4 6 50 6z" fill="${c}"/><path d="M50 12.3c2.8 0 5.4 1.1 7.3 2.9l2.1-2.1C56.9 10.7 53.6 9.3 50 9.3s-6.9 1.4-9.4 3.8l2.1 2.1c1.9-1.8 4.5-2.9 7.3-2.9z" fill="${c}"/><path d="M50 18.4c1 0 2 .4 2.8 1L50 22.4l-2.8-3c.8-.6 1.8-1 2.8-1z" fill="${c}"/>
  <rect x="68.5" y="5.5" width="23" height="14" rx="4" fill="none" stroke="${c}" stroke-opacity=".4"/><rect x="70.5" y="7.5" width="19" height="10" rx="2.5" fill="${c}"/><path d="M93 10v5c.9-.4 1.5-1.3 1.5-2.5S93.9 10.4 93 10z" fill="${c}" fill-opacity=".45"/></svg>`;

// ===================== S0: hook — money deducted, order pending =====================
const h0a = T(S0, 'c', 170, 62, '<span style="color:' + RED + '">Money gone.</span> Order pending?');
const h0b = T(S0, 'c', 170, 66, 'Ever wondered <span class="pur">why?</span>');
const ph = E(S0, { left: '190px', top: '290px', width: '700px', height: '1170px', borderRadius: '70px', background: WHT, overflow: 'hidden', boxShadow: '0 50px 90px -30px rgba(28,23,38,0.45), 0 0 0 2px #E2D8C6' }, `
  <div style="position:absolute;left:58px;top:30px;font-size:32px;font-weight:700">9:41</div>
  <div style="position:absolute;left:265px;top:20px;width:170px;height:50px;border-radius:25px;background:#000"></div>
  <div style="position:absolute;right:44px;top:34px">${sicons()}</div>
  <div style="position:absolute;left:0;top:96px;width:700px;height:110px;background:${PUR};display:flex;align-items:center;padding:0 36px;box-sizing:border-box;color:#fff;font-size:40px;font-weight:800">myshop<span style="margin-left:auto;font-size:30px;font-weight:700;opacity:.85">My Orders</span></div>
  <div style="position:absolute;left:36px;top:240px;font-size:46px;font-weight:800;letter-spacing:-0.02em">Order #HL2048</div>
  <div style="position:absolute;left:36px;top:304px;font-size:26px;color:${MUT}">Placed today · 9:40 AM</div>
  <div style="position:absolute;left:36px;top:370px;width:628px;height:190px;border-radius:28px;background:#F6F2EA">
    <div style="position:absolute;left:24px;top:25px;width:140px;height:140px;border-radius:22px;background:#E7DDF7;font-size:84px;display:flex;align-items:center;justify-content:center">🎧</div>
    <div style="position:absolute;left:190px;top:42px;font-size:34px;font-weight:800">Wireless Headphones</div>
    <div style="position:absolute;left:190px;top:96px;font-size:28px;color:${MUT}">Qty 1 · <b style="color:${INK}">₹1,499</b></div></div>
  ${[['Payment', 'UPI · ₹1,499', 600], ['Paid via', 'myshop checkout', 676]].map(([a, b, y]) => `<div style="position:absolute;left:36px;top:${y}px;width:628px;display:flex;font-size:30px"><span style="color:${MUT}">${a}</span><b style="margin-left:auto">${b}</b></div>`).join('')}
  <div style="position:absolute;left:36px;top:756px;width:628px;height:2px;background:${LIN}"></div>
  <div style="position:absolute;left:36px;top:800px;font-size:32px;color:${MUT}">Order status</div>
  <div class="st" style="position:absolute;left:36px;top:850px"></div>
  <div style="position:absolute;left:36px;top:990px;width:628px;height:100px;border-radius:26px;background:#EDE8E0;color:#A39C90;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center">Track order</div>
  <div style="position:absolute;left:283px;bottom:16px;width:134px;height:6px;border-radius:3px;background:#000"></div>
  <div class="nt" style="position:absolute;left:20px;top:22px;width:660px;height:150px;border-radius:40px;background:rgba(242,240,236,0.97);box-shadow:0 18px 40px rgba(28,23,38,0.25)">
    <div style="position:absolute;left:24px;top:30px;width:90px;height:90px;border-radius:22px;background:#0F4C81;color:#fff;font-size:50px;display:flex;align-items:center;justify-content:center">🏦</div>
    <div style="position:absolute;left:134px;top:24px;font-size:26px;font-weight:800;color:${INK}">BANK <span style="font-weight:600;color:${MUT};margin-left:250px">now</span></div>
    <div style="position:absolute;left:134px;top:62px;font-size:28px;font-weight:700;color:${INK}">₹1,499 debited from A/c XX4821</div>
    <div style="position:absolute;left:134px;top:100px;font-size:24px;color:${MUT}">To MYSHOP via UPI</div></div>`);
const phSt = ph.querySelector('.st'), phNt = ph.querySelector('.nt');
const deb0 = E(S0, { left: '720px', top: '520px', padding: '18px 30px', borderRadius: '24px', background: RED, color: '#fff', fontSize: '50px', fontWeight: 900, zIndex: 6, boxShadow: '0 20px 40px rgba(229,72,77,0.45)' }, '−₹1,499');
const ring0 = E(S0, { left: '226px', top: '1140px', width: '420px', height: '84px', borderRadius: '42px', zIndex: 6 });
const q0 = E(S0, { left: '760px', top: '1050px', width: '170px', height: '170px', borderRadius: '85px', background: AMB, fontSize: '110px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 7, boxShadow: '0 20px 50px rgba(232,163,61,0.5)' }, '?');

// ===================== S1: series title =====================
const s1a = T(S1, 'c', 560, 70, 'Welcome to', { color: MUT });
const s1b = T(S1, 'c', 660, 130, 'Behind Every');
const s1c = T(S1, 'c', 810, 150, '<span class="pur">Click</span>');
const cur1 = E(S1, { left: '700px', top: '840px', width: '90px', height: '90px', zIndex: 5 }, `<svg width="90" height="90" viewBox="0 0 40 40"><path d="M4 3 L4 31 L11.5 24 L16.5 35 L21.5 33 L16.5 22.5 L27 22.5 Z" fill="${INK}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/></svg>`);
const rip1 = [0, 1, 2].map(k => E(S1, { width: '10px', height: '10px', borderRadius: '50%', boxShadow: `0 0 0 5px rgba(90,23,230,${0.6 - k * 0.15})`, zIndex: 4 }));
const ep1 = E(S1, { left: '340px', top: '1020px', width: '400px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '40px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.06em', zIndex: 4 }, 'EPISODE 3');
const by1 = E(S1, { left: '0px', width: '1080px', top: '1170px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '18px', fontSize: '40px', fontWeight: 700, color: MUT, zIndex: 4 }, `by <span class="lg" style="display:inline-block;width:76px;height:76px;position:relative"></span> <b style="color:${INK}">HeliosLabs</b>`);
const lg1 = logoSVG(76); by1.querySelector('.lg').appendChild(lg1);
const code1 = Array.from({ length: 10 }, (_, k) => E(S1, { left: ((k * 211) % 900 + 40) + 'px', fontSize: '26px', color: 'rgba(90,23,230,0.25)', zIndex: 1 }, ['POST /webhooks', '200 OK', 'status: paid', 'txn_8F2K', 'UPI ✓', '₹1,499', 'signature ✓', 'pending…', 'retry 1/3', 'payment.success'][k], 'a mono'));

// ===================== S2: the payment lab =====================
const web = E(S2, { left: '60px', top: '210px', width: '960px', height: '600px' }, `
  <div style="position:absolute;left:0;top:0;width:960px;height:70px;background:#F1EEE8;display:flex;align-items:center;gap:10px;padding-left:24px;box-sizing:border-box">${[RED, AMB, GRN].map(c => `<div style="width:16px;height:16px;border-radius:8px;background:${c}"></div>`).join('')}
    <div class="mono" style="margin-left:18px;width:760px;height:42px;border-radius:21px;background:#fff;font-size:22px;color:${MUT};display:flex;align-items:center;padding-left:20px;box-sizing:border-box">🔒 myshop.in/checkout</div></div>
  <div style="position:absolute;left:0;top:70px;width:960px;height:80px;background:${PUR};color:#fff;font-size:32px;font-weight:800;display:flex;align-items:center;padding-left:30px;box-sizing:border-box">myshop <span style="margin-left:auto;margin-right:30px;font-size:24px;opacity:.85">🌐 YOUR WEBSITE</span></div>
  <div style="position:absolute;left:30px;top:180px;width:250px;height:250px;border-radius:26px;background:#E7DDF7;font-size:140px;display:flex;align-items:center;justify-content:center">🎧</div>
  <div style="position:absolute;left:310px;top:190px;font-size:40px;font-weight:800">Wireless Headphones</div>
  <div style="position:absolute;left:310px;top:250px;font-size:34px;font-weight:800;color:${PUR}">₹1,499</div>
  <div class="pay" style="position:absolute;left:310px;top:320px;width:440px;height:100px;border-radius:28px;background:${PUR};color:#fff;font-size:36px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:12px">Pay ₹1,499</div>
  <div style="position:absolute;left:30px;top:462px;width:900px;height:2px;background:${LIN}"></div>
  <div class="oid" style="position:absolute;left:30px;top:500px;font-size:32px;font-weight:800">Order #HL2048</div>
  <div class="ost" style="position:absolute;right:30px;top:486px"></div>`, 'card');
const wPay = web.querySelector('.pay'), wOid = web.querySelector('.oid'), wOst = web.querySelector('.ost');
const gw = E(S2, { left: '90px', top: '1010px', width: '900px', height: '470px', background: INK, color: '#fff' }, `
  <div style="position:absolute;left:30px;top:24px;font-size:30px;font-weight:800;letter-spacing:.02em">🔒 PAYMENT GATEWAY</div><div class="led" style="position:absolute;right:30px;top:32px;width:20px;height:20px;border-radius:10px;background:${MINT}"></div>
  ${[['💳', 'Verify payment details', 'UPI · XX4821'], ['🏦', 'Bank approval', 'authorised'], ['💸', 'Debit ₹1,499', 'money moved']].map(([e, a, b], k) => `<div class="stp" style="position:absolute;left:30px;top:${90 + k * 112}px;width:540px;height:96px;border-radius:18px;background:rgba(255,255,255,0.06)">
     <div style="position:absolute;left:18px;top:24px;font-size:40px;line-height:1">${e}</div><div style="position:absolute;left:82px;top:16px;font-size:28px;font-weight:800">${a}</div><div class="mono" style="position:absolute;left:82px;top:56px;font-size:20px;color:rgba(255,255,255,0.6)">${b}</div>
     <div class="ok" style="position:absolute;right:16px;top:24px;width:48px;height:48px;border-radius:24px;background:${MINT};color:${INK};font-size:28px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div></div>`).join('')}
  <div style="position:absolute;left:600px;top:90px;width:270px;height:320px;border-radius:22px;background:rgba(255,255,255,0.06)">
    <svg class="spin" style="position:absolute;left:55px;top:40px" width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="64" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="14"/><circle class="arc" cx="80" cy="80" r="64" fill="none" stroke="${MINT}" stroke-width="14" stroke-linecap="round" stroke-dasharray="120 400"/></svg>
    <div class="res" style="position:absolute;left:55px;top:40px;width:160px;height:160px;border-radius:80px;background:${MINT};color:${INK};font-size:90px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</div>
    <div class="rt" style="position:absolute;left:0;width:270px;top:226px;text-align:center;font-size:30px;font-weight:800"></div>
    <div class="mono rs" style="position:absolute;left:0;width:270px;top:270px;text-align:center;font-size:20px;color:rgba(255,255,255,0.6)"></div></div>`, 'card');
const gSt = [...gw.querySelectorAll('.stp')], gOk = [...gw.querySelectorAll('.ok')], gArc = gw.querySelector('.arc'), gSpin = gw.querySelector('.spin'), gRes = gw.querySelector('.res'), gRt = gw.querySelector('.rt'), gRs = gw.querySelector('.rs'), gLed = gw.querySelector('.led');
const wire = E(S2, { left: '534px', top: '810px', width: '12px', height: '200px', borderRadius: '6px', zIndex: 0 });
const wbad = E(S2, { left: '490px', top: '810px', width: '100px', height: '200px', zIndex: 1 }, `<svg width="100" height="200" viewBox="0 0 100 200"><path d="M50 0 L50 40 L20 60 L80 90 L20 120 L80 150 L50 170 L50 200" fill="none" stroke="${RED}" stroke-width="10" stroke-linejoin="round" stroke-dasharray="18 12"/></svg>`);
const PK = [[12.5, 13.65, 'down', '💳 ₹1,499 · pay request', PUR], [23.0, 24.55, 'up', '🪝 webhook · payment.success', GRN]];
const pks = PK.map(([a, b, dir, s, c]) => E(S2, { height: '66px', padding: '0 26px', borderRadius: '33px', background: c, color: '#fff', fontSize: '27px', fontWeight: 800, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', boxShadow: `0 0 0 6px rgba(255,253,248,0.9), 0 10px 30px ${c}66`, zIndex: 6 }, s));
const failPk = E(S2, { height: '66px', padding: '0 26px', borderRadius: '33px', background: GRN, color: '#fff', fontSize: '27px', fontWeight: 800, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', boxShadow: '0 0 0 6px rgba(255,253,248,0.9)', zIndex: 6 }, '🪝 webhook · payment.success');
const boom = E(S2, { left: '440px', top: '810px', width: '200px', height: '200px', zIndex: 7 }, `<svg width="200" height="200" viewBox="0 0 200 200">${Array.from({ length: 10 }, (_, k) => { const a = k * 36 * Math.PI / 180; return `<line x1="${100 + 30 * Math.cos(a)}" y1="${100 + 30 * Math.sin(a)}" x2="${100 + 90 * Math.cos(a)}" y2="${100 + 90 * Math.sin(a)}" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`; }).join('')}<circle cx="100" cy="100" r="34" fill="${RED}"/><path d="M86 86 L114 114 M114 86 L86 114" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg>`);
const netBad = E(S2, { left: '640px', top: '928px', height: '74px', padding: '0 26px', borderRadius: '37px', background: '#FDE8E8', color: RED, fontSize: '28px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap', zIndex: 5, boxShadow: `0 0 0 2px ${RED}` }, '📶✕ Network delay');
const hookTag = E(S2, { left: '620px', top: '848px', height: '78px', padding: '0 28px', borderRadius: '39px', background: INK, color: '#fff', fontSize: '30px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '12px', whiteSpace: 'nowrap', zIndex: 5 }, `🪝 <span>WEBHOOK</span>`);
const qWait = E(S2, { left: '450px', top: '690px', width: '96px', height: '96px', borderRadius: '48px', background: AMB, fontSize: '60px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 6 }, '?');
const dots = E(S2, { left: '565px', top: '740px', display: 'flex', gap: '10px', zIndex: 6 }, [0, 1, 2].map(() => `<div style="width:16px;height:16px;border-radius:8px;background:${AMB}"></div>`).join(''));
const dotEls = [...dots.children];
const STEP = [[11.62, '① You tap Pay'], [13.7, '② Gateway processes it'], [16.4, '③ Website needs confirmation'], [21.3, '④ Sent via a webhook 🪝'], [25.52, '⑤ Order updated → Paid ✓'], [28.5, '⚠️ But sometimes…'], [31.64, '✕ Confirmation failed'], [32.68, '⏳ Update delayed']];
const stepC = E(S2, { left: '60px', top: '850px', height: '76px', padding: '0 26px', borderRadius: '38px', background: WHT, boxShadow: `0 10px 30px rgba(28,23,38,0.12), 0 0 0 2px ${LIN}`, fontSize: '29px', fontWeight: 800, display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', zIndex: 5 }, '');
const flash2 = E(S2, { left: '60px', top: '210px', width: '960px', height: '600px', borderRadius: '28px', zIndex: 8, pointerEvents: 'none' });

// ===================== S3: timeline — not at the exact same time =====================
const s3a = T(S3, 'c', 230, 70, 'Payment & order update');
const s3b = T(S3, 'c', 325, 70, '<span class="pur">don’t always sync</span> ⏱️');
const tl = E(S3, { left: '70px', top: '500px', width: '940px', height: '720px' }, `
  <div style="position:absolute;left:40px;top:40px;font-size:26px;font-weight:800;color:${MUT};letter-spacing:.08em">TIMELINE</div>
  ${[['💳', 'Payment', 150], ['📦', 'Order status', 400]].map(([e, n, y]) => `<div style="position:absolute;left:40px;top:${y}px;font-size:34px;font-weight:800">${e} ${n}</div><div style="position:absolute;left:40px;top:${y + 80}px;width:860px;height:12px;border-radius:6px;background:#EEE6D8"></div>`).join('')}
  <div class="gap" style="position:absolute;top:120px;height:430px;border-radius:26px;background:rgba(232,163,61,0.16);box-shadow:inset 0 0 0 3px ${AMB}"></div>
  <div class="gapl" style="position:absolute;top:595px;height:70px;padding:0 24px;border-radius:35px;background:${AMB};color:${INK};font-size:30px;font-weight:900;display:flex;align-items:center;white-space:nowrap">⏳ the delay</div>
  <div class="d1" style="position:absolute;left:150px;top:236px;width:56px;height:56px;margin:-28px;border-radius:28px;background:${GRN};box-shadow:0 0 0 8px rgba(31,157,85,0.2)"></div>
  <div class="l1" style="position:absolute;left:110px;top:272px;font-size:28px;font-weight:800;color:${GRN};white-space:nowrap">Debited ✓ <span style="color:${MUT};font-weight:600">0s</span></div>
  <div class="d2" style="position:absolute;left:760px;top:486px;width:56px;height:56px;margin:-28px;border-radius:28px;background:${GRN};box-shadow:0 0 0 8px rgba(31,157,85,0.2)"></div>
  <div class="l2" style="position:absolute;left:660px;top:522px;font-size:28px;font-weight:800;color:${GRN};white-space:nowrap">Paid ✓ <span style="color:${MUT};font-weight:600">later</span></div>
  <div class="ph" style="position:absolute;top:110px;width:6px;height:460px;border-radius:3px;background:${PUR}"></div>`, 'card');
const tlGap = tl.querySelector('.gap'), tlGapL = tl.querySelector('.gapl'), tlD1 = tl.querySelector('.d1'), tlD2 = tl.querySelector('.d2'), tlL1 = tl.querySelector('.l1'), tlL2 = tl.querySelector('.l2'), tlPh = tl.querySelector('.ph');
const retry3 = E(S3, { left: '140px', top: '1270px', width: '800px', height: '100px', borderRadius: '50px', background: INK, color: '#fff', fontSize: '31px', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', zIndex: 4 }, '↻ Systems retry — the status catches up');

// ===================== S4: recap chain =====================
const s4a = T(S4, 'c', 240, 66, 'That’s what happens behind');
const s4b = T(S4, 'c', 330, 66, 'a <span class="pur">simple online payment.</span>');
const CH = [['📱', 'You pay', PUR], ['🔒', 'Gateway', INK], ['🪝', 'Webhook', AMB], ['✅', 'Order: Paid', GRN]];
const chain4 = CH.map(([e, n, c], k) => E(S4, { left: '310px', top: (520 + k * 220) + 'px', width: '460px', height: '170px', zIndex: 3 }, `<div style="position:absolute;left:24px;top:25px;width:120px;height:120px;border-radius:30px;background:${c};font-size:66px;display:flex;align-items:center;justify-content:center">${e}</div><div style="position:absolute;left:172px;top:58px;font-size:40px;font-weight:800">${n}</div>`, 'card'));
const arr4 = [0, 1, 2].map(k => E(S4, { left: '520px', top: (690 + k * 220) + 'px', width: '40px', height: '50px', zIndex: 2 }, `<svg width="40" height="50" viewBox="0 0 40 50"><path d="M20 0 V38 M6 26 L20 42 L34 26" fill="none" stroke="${PUR}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`));

// ===================== S5: follow =====================
const s5a = T(S5, 'c', 250, 62, 'Follow for more episodes of');
const s5b = T(S5, 'c', 340, 84, 'Behind Every <span class="pur">Click</span>');
const prof = E(S5, { left: '140px', top: '530px', width: '800px', height: '720px' }, `<div style="position:absolute;left:300px;top:50px;width:200px;height:200px">${logoImg(200)}</div>
  <div style="position:absolute;left:0;width:800px;top:280px;text-align:center;font-size:44px;font-weight:800">HeliosLabs</div><div style="position:absolute;left:0;width:800px;top:340px;text-align:center;font-size:26px;font-weight:600;color:${MUT}">Tech, explained simply</div>
  <div class="fb" style="position:absolute;left:200px;top:410px;width:400px;height:96px;border-radius:26px;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:12px"></div>
  ${[['EP 1', 'Sessions ✓'], ['EP 2', 'Add to Cart ✓'], ['EP 3', 'Payments ✓']].map(([s, d], i) => `<div class="eps" style="position:absolute;left:${60 + i * 240}px;top:550px;width:200px;height:120px;border-radius:20px;background:${i < 2 ? '#EFE7FD' : PUR};color:${i < 2 ? PUR : '#fff'};font-size:28px;font-weight:800;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px${i === 2 ? ';box-shadow:0 0 0 6px rgba(90,23,230,0.25)' : ''}">${s}<span style="font-size:20px">${d}</span></div>`).join('')}`, 'card');
const fb5 = prof.querySelector('.fb'), eps5 = [...prof.querySelectorAll('.eps')];

// ===================== S6: end =====================
const endL = E(S6, { left: '370px', top: '420px', width: '340px', height: '340px' }, logoImg(340));
const e1 = T(S6, 'c', 820, 110, 'HeliosLabs');
const e2 = T(S6, 'c', 960, 46, 'Behind Every Click · <span class="pur">Episode 3</span>', { w: 700 });
const e3 = T(S6, 'c', 1040, 38, 'Follow for Episode 4 →', { w: 600, color: MUT });

const SUBS = [
  [0.0, 4.5, 'Your money got deducted, but your order still says “Payment Pending”.'],
  [4.5, 6.8, 'Ever wondered why this happens?'],
  [6.8, 11.4, 'Welcome to Behind Every Click, Episode 3 by HeliosLabs.'],
  [11.5, 16.2, 'When you make an online payment, the payment gateway processes the transaction.'],
  [16.2, 21.1, 'But your website also needs to receive confirmation that the payment was successful.'],
  [21.1, 25.3, 'It usually receives this confirmation through something called a webhook.'],
  [25.3, 28.5, 'The website then updates your order status to “Paid”.'],
  [28.5, 33.9, 'But sometimes, network delays or failed communication can delay that update.'],
  [33.9, 39.1, 'So the payment and the order confirmation don’t always happen at the exact same time.'],
  [39.1, 42.5, 'That’s what happens behind a simple online payment.'],
  [42.5, 46.6, 'Follow HeliosLabs for more episodes of Behind Every Click.'],
];
const subBox = document.querySelector('#sub span');

let measured = false;
const hsh = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
const bump = (t, t0, d = 0.4, a = 0.25) => 1 + a * Math.sin(Math.PI * clamp((t - t0) / d));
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
  document.getElementById('ep').style.opacity = clamp((t - 9.0) / 0.4);
  // ---- S0 hook
  show(h0a, t, 1.7, 4.55); show(h0b, t, 4.75);
  { const p = clamp(sp(t, 0.05)); ph.style.transform = `translateY(${(1 - p) * 1100}px)`;
    const n = clamp(sp(t, 0.45)); phNt.style.transform = `translateY(${(1 - n) * -220}px)`; phNt.style.visibility = t > 0.45 ? 'visible' : 'hidden';
    pop(deb0, t, 0.85, 1e9, `rotate(-8deg) scale(${bump(t, 0.85, 0.35, 0.15)})`);
    const pend = t > 3.38; phSt.innerHTML = pend ? PENDING(34) : pill('● Processing…', '#EEE9E1', MUT, 'font-size:34px');
    phSt.style.transform = `scale(${pend ? bump(t, 3.38, 0.4, 0.2) : 1})`; phSt.style.transformOrigin = 'left center';
    const r = pend ? (t - 3.38) % 1.0 : -1; ring0.style.visibility = r >= 0 ? 'visible' : 'hidden'; ring0.style.boxShadow = `0 0 0 ${4 + r * 26}px rgba(232,163,61,${0.55 * (1 - r)})`;
    pop(q0, t, 5.76, 1e9, `rotate(${10 * Math.sin(t * 5)}deg)`); }
  // ---- S1 title
  show(s1a, t, 7.0); show(s1b, t, 7.66); show(s1c, t, 8.0);
  { const c = clamp(sp(t, 8.1)); cur1.style.transform = `translate(${(1 - c) * 300}px, ${(1 - c) * 300}px) scale(${press(t, 8.5)})`; cur1.style.visibility = t > 8.1 ? 'visible' : 'hidden';
    rip1.forEach((r, k) => { const u = t - (8.5 + k * 0.12), on = u > 0 && u < 0.9; const R = 10 + u * 300; r.style.visibility = on ? 'visible' : 'hidden'; r.style.left = (720 - R) + 'px'; r.style.top = (860 - R) + 'px'; r.style.width = (2 * R) + 'px'; r.style.height = (2 * R) + 'px'; r.style.opacity = 1 - u / 0.9; });
    pop(ep1, t, 9.0); const b = clamp(sp(t, 10.1)); by1.style.opacity = b; by1.style.transform = `translateY(${(1 - b) * 30}px)`; animLogo(lg1, t, 10.2);
    code1.forEach((c, k) => { c.style.top = (1500 - ((t * (30 + k * 6) + k * 170) % 1400)) + 'px'; }); }
  // ---- S2 lab
  { const p = clamp(sp(t, 11.4)); web.style.transform = `translateY(${(1 - p) * -900}px)`; const q = clamp(sp(t, 11.6)); gw.style.transform = `translateY(${(1 - q) * 900}px)`;
    const failMode = t > 29.1;
    wPay.style.transform = `scale(${press(t, 12.26)})`;
    wPay.innerHTML = t > 15.42 && !failMode ? `${check(40, GRN)} Payment done` : t > 12.3 && t < 15.42 ? 'Processing…' : failMode && t > 29.4 ? `${check(40, GRN)} Payment done` : 'Pay ₹1,499';
    wPay.style.background = (t > 15.42) ? INK : PUR;
    wOid.textContent = failMode ? 'Order #HL2049' : 'Order #HL2048';
    const paid = t > 28.12 && !failMode;
    let stHTML = t < 12.3 ? pill('● Awaiting payment', '#EEE9E1', MUT, 'font-size:28px') : paid ? PAID(30) : PENDING(28);
    if (failMode && t > 32.4) { const sec = Math.floor((t - 32.4) * 4) + 1; stHTML = pill(`⏳ Pending · 00:${String(sec).padStart(2, '0')}`, '#FFF1D6', '#A86200', 'font-size:28px'); }
    wOst.innerHTML = stHTML; wOst.style.transform = `scale(${paid ? bump(t, 28.12, 0.45, 0.25) : failMode ? bump(t, 29.1, 0.4, 0.15) : 1})`;
    const fl = paid ? clamp(1 - (t - 28.12) / 0.6) : 0; flash2.style.boxShadow = fl > 0 ? `inset 0 0 0 ${8 * fl}px ${GRN}, 0 0 ${60 * fl}px rgba(31,157,85,${0.5 * fl})` : 'none';
    // gateway processing
    const gTimes = failMode ? [29.2, 29.3, 29.4] : [14.06, 14.54, 15.08];
    gTimes.forEach((ts, k) => { const on = t > ts; gSt[k].style.background = on ? 'rgba(124,224,163,0.14)' : 'rgba(255,255,255,0.06)'; gSt[k].style.boxShadow = t > ts && t < ts + 0.7 ? `inset 0 0 0 3px ${MINT}` : 'none'; gOk[k].style.transform = `scale(${clamp(sp(t, ts + 0.12))})`; });
    const succ = failMode ? t > 29.45 : t > 15.42; const proc = !succ && t > 13.7;
    gSpin.style.visibility = proc ? 'visible' : 'hidden'; gArc.style.transform = `rotate(${t * 540}deg)`; gArc.style.transformOrigin = '80px 80px';
    gRes.style.transform = `scale(${succ ? clamp(sp(t, failMode ? 29.45 : 15.42)) : 0})`; gRt.textContent = succ ? 'SUCCESS' : proc ? 'Processing…' : 'Idle'; gRt.style.color = succ ? MINT : '#fff';
    gRs.textContent = succ ? 'txn_8F2K · ₹1,499' : ''; gLed.style.opacity = 0.5 + 0.5 * Math.sin(t * (proc ? 30 : 4));
    // wire + packets
    const bad = t > 30.04 && t < 34; wire.style.background = bad ? 'transparent' : `repeating-linear-gradient(180deg, rgba(90,23,230,0.35) 0 14px, transparent 14px 26px)`; wire.style.backgroundPosition = `0 ${(t * 120) % 26}px`;
    wbad.style.visibility = bad ? 'visible' : 'hidden'; wbad.style.transform = `translateX(${bad ? Math.sin(t * 40) * 3 : 0}px)`;
    pks.forEach((k, i) => { const [a, b, dir] = PK[i], u = clamp((t - a) / (b - a)), on = t > a - 0.1 && t < b + 0.25 && !failMode; k.style.visibility = on ? 'visible' : 'hidden';
      const y = dir === 'down' ? lerp(780, 1010, inout(u)) : lerp(1010, 780, inout(u)); k.style.left = (540 - k.offsetWidth / 2) + 'px'; k.style.top = (y - 33) + 'px'; k.style.transform = `scale(${clamp(sp(t, a - 0.1)) * (1 - clamp((t - b) / 0.25))})`; });
    { const a = 30.0, on = t > a - 0.1 && t < 31.75; failPk.style.visibility = on ? 'visible' : 'hidden'; const u = inout(clamp((t - a) / 0.7)); let y = lerp(1010, 905, u);
      const jit = t > 30.6 ? Math.sin(t * 55) * 10 : 0; failPk.style.left = (540 - failPk.offsetWidth / 2 + jit) + 'px'; failPk.style.top = (y - 33) + 'px';
      failPk.style.background = t > 31.0 ? RED : GRN; failPk.style.opacity = t > 31.0 ? 0.75 + 0.25 * Math.sin(t * 30) : 1; failPk.style.transform = `scale(${clamp(sp(t, a - 0.1))})`; }
    { const u = t - 31.64, on = u > 0 && u < 1.2; boom.style.visibility = on ? 'visible' : 'hidden'; boom.style.transform = `scale(${clamp(sp(t, 31.64)) * (1 - clamp((u - 0.9) / 0.3))})`; }
    pop(netBad, t, 30.04, 34.5);
    pop(hookTag, t, 24.56, 28.4, `scale(${bump(t, 24.56, 0.4, 0.15)})`);
    pop(qWait, t, 18.54, 23.0, `rotate(${8 * Math.sin(t * 5)}deg)`);
    const dw = t > 18.7 && t < 23.0; dots.style.visibility = dw ? 'visible' : 'hidden'; dotEls.forEach((d, k) => d.style.transform = `translateY(${-10 * Math.max(0, Math.sin(t * 7 - k * 0.8))}px)`);
    let st = ''; STEP.forEach(([ts, s]) => { if (t >= ts) st = s; }); stepC.textContent = st; stepC.style.visibility = st && !(t > 29.95 && t < 31.64) ? 'visible' : 'hidden';
    const lastStep = Math.max(...STEP.map(([ts]) => t >= ts ? ts : -9)); stepC.style.transform = `scale(${1 + 0.08 * Math.sin(Math.PI * clamp((t - lastStep) / 0.3))})`;
    stepC.style.background = t > 28.5 ? '#FDE8E8' : WHT; stepC.style.color = t > 28.5 ? RED : INK; }
  // ---- S3 timeline
  show(s3a, t, 34.1); show(s3b, t, 36.6);
  { pop(tl, t, 34.05); const hx = lerp(40, 900, inout(clamp((t - 34.3) / 3.3))); tlPh.style.left = hx + 'px'; tlPh.style.visibility = t > 34.3 && t < 38.2 ? 'visible' : 'hidden';
    pop(tlD1, t, 34.55); pop(tlL1, t, 34.66); pop(tlD2, t, 36.3); pop(tlL2, t, 36.4);
    const g = inout(clamp((t - 37.8) / 0.5)); tlGap.style.left = '150px'; tlGap.style.width = (g * 610) + 'px'; tlGap.style.visibility = g > 0 ? 'visible' : 'hidden';
    pop(tlGapL, t, 38.1); tlGapL.style.left = '340px'; pop(retry3, t, 38.4); }
  // ---- S4 recap
  show(s4a, t, 39.35); show(s4b, t, 40.6);
  { chain4.forEach((c, k) => pop(c, t, 39.6 + k * 0.45, 1e9, `scale(${bump(t, 39.6 + k * 0.45, 0.35, 0.1)})`)); arr4.forEach((a, k) => { const p = clamp(sp(t, 39.85 + k * 0.45)); a.style.opacity = p; a.style.transform = `translateY(${(1 - p) * -20}px)`; }); }
  // ---- S5 follow
  show(s5a, t, 42.8); show(s5b, t, 45.3);
  { pop(prof, t, 42.65); const f = t > 43.2; fb5.innerHTML = f ? `${check(42, GRN)} Following` : '＋ Follow'; fb5.style.background = f ? '#E8F6EE' : PUR; fb5.style.color = f ? GRN : '#fff'; fb5.style.transform = `scale(${press(t, 43.12)})`;
    eps5.forEach((e, k) => pop(e, t, 44.3 + k * 0.18, 1e9, k === 2 ? `scale(${bump(t, 44.9, 0.4, 0.12)})` : '')); }
  // ---- S6 end
  pop(endL, t, 46.6, 1e9, `rotate(${(1 - clamp(sp(t, 46.6))) * -12}deg)`); show(e1, t, 46.8); show(e2, t, 47.05); show(e3, t, 47.3);
  const sub = SUBS.find(([a, b]) => t >= a && t < b);
  subBox.parentElement.style.visibility = sub ? 'visible' : 'hidden';
  if (sub) { subBox.textContent = sub[2]; const p = clamp(sp(t, sub[0])); subBox.style.clipPath = `inset(0 ${(1 - p) * 50}% 0 ${(1 - p) * 50}%)`; }
};
window.DURATION = 48.4;
window.seek(0);
</script>
</body>
</html>
