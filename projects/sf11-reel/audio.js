// SF11: lo-fi boom-bap score + SFX tied to the voiceover. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { PROB: 10.8, LEAVE: 19.2, SOL: 22.0, CTA: 45.2, END: 46.7 };
const CUTS = [5.9, 10.8, 19.2, 22.0, 25.4, 33.8, 40.3, 45.2];
const SFX = [
  ...CUTS.map(t => ['whoosh', t - 0.05, 0]),
  ['whoosh', 0.15, 0], ['swish', 1.0, 0.4], ['error', 3.62, 0.3], ['error', 4.64, 0.3],                  // customer drifts, ? price, ✕ order
  ['tap', 8.6, 0], ['pop', 8.62, 0], ['sparkle', 8.7, 0], ['msg', 9.94, 0.3],                             // double-tap like, "I want this"
  ...[12.0, 12.92, 14.28, 15.68, 17.08].map((t, k) => ['pop', t, (k % 2 - 0.5) * 0.5]),                  // manual steps
  ...[13.0, 14.4, 15.8, 17.2, 18.4].map(t => ['tick', t, 0.3]), ['hmm', 17.8, 0],
  ['msg', 20.4, 0], ['swish', 20.7, 0.5], ['stamp', 21.2, 0],                                            // left the chat, −1
  ...[0, 1, 2, 3, 4, 5].map(k => ['pop', 22.3 + k * 0.1, (k % 3 - 1) * 0.5]), ['whoosh', 24.2, 0], ['success', 24.96, 0],   // cards → one place
  ['bell', 26.2, 0], ['shimmer', 26.35, 0], ['tap', 29.1, -0.2], ['swish', 29.2, 0.3], ['tap', 31.28, 0], ['success', 31.6, 0], ['sparkle', 31.7, 0],
  ['pop', 29.04, -0.4], ['pop', 30.08, 0.4], ['pop', 31.28, 0.4],
  ['whoosh', 34.2, 0], ['counter', 34.5, 0, 12, 0.9], ['cash', 35.46, 0], ['success', 37.64, -0.3], ['success', 38.32, 0.3], ['pop', 38.9, 0],   // ₹999, hosting, maintenance, domain
  ['pop', 40.6, -0.4], ['counter', 40.8, -0.4, 12, 1.2], ['pop', 42.6, 0], ['pop', 42.8, 0.4], ...[0, 1, 2, 3, 4].map(k => ['coin', 43.3 + k * 0.35, 0.4]),
  ...[45.45, 45.53, 45.61, 45.69, 45.77].map(t => ['click', t, 0.3]), ['tap', 45.95, 0.3], ['pop', 46.05, 0], ['success', 46.15, 0], ['bell', 46.75, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(48.6, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
