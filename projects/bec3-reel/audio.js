// Behind Every Click Ep3: fintech-house score + SFX tied to the voiceover. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { TITLE: 6.7, LAB: 11.4, FAIL: 28.5, TLINE: 34.0, FOLLOW: 42.6, END: 46.5 };
const CUTS = [6.7, 11.4, 34.0, 39.2, 42.6, 46.5];
const SFX = [
  ...CUTS.map(t => ['glitch', t - 0.18, 0]),
  ['whoosh', 0.05, 0], ['notif', 0.45, 0.2], ['debit', 0.85, 0.35],                                   // phone, bank SMS, −₹1,499
  ['pop', 3.38, -0.2], ['pop', 5.76, 0.3], ['hmm', 5.9, 0],                                            // pending, "?"
  ['tap', 8.5, 0.3], ['pop', 9.0, 0], ['bell', 10.3, 0],                                               // click, EPISODE 3, logo
  ['whoosh', 11.45, 0], ['tap', 12.26, 0.3], ['zap', 12.5, 0],                                         // lab in, Pay, request → gateway
  ['beep', 14.06, -0.2], ['beep', 14.54, -0.2], ['beep', 15.08, -0.2], ['success', 15.42, 0.3], ['coin', 15.55, 0.3],
  ['hmm', 18.54, 0.1], ...[19.2, 19.9, 20.6, 21.3, 22.0].map(t => ['tick', t, 0.2]),                  // website waiting
  ['hook', 23.0, 0], ['pop', 24.56, 0.3],                                                              // webhook flies, WEBHOOK tag
  ['success', 28.12, 0.2], ['shimmer', 28.2, 0.2],                                                     // Paid ✓
  ['whoosh', 29.1, 0], ['error', 30.04, 0.3], ['stall', 30.6, 0, 1.0], ['error', 31.64, 0], ['crunch', 31.66, 0],   // fail path
  ...[32.6, 33.1, 33.6].map(t => ['tick', t, 0.3]),
  ['whoosh', 34.05, 0], ['pop', 34.55, -0.3], ['pop', 36.3, 0.3], ['swish', 37.8, 0.4], ['pop', 38.1, 0], ['ding', 38.4, 0, 84],   // timeline
  ['pop', 39.6, 0], ['pop', 40.05, 0], ['pop', 40.5, 0], ['success', 40.95, 0], ['rise', 40.6, 0],   // recap chain
  ['tap', 43.12, 0], ['success', 43.25, 0], ['pop', 44.3, -0.3], ['pop', 44.48, 0], ['pop', 44.66, 0.3], ['shimmer', 44.9, 0],   // follow, episodes
  ['bell', 46.7, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(48.4, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
