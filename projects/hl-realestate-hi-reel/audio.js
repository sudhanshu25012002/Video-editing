// HL real estate (Hinglish): Bollywood-lounge score + SFX. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { MID: 8.4, SOL: 24.1, OUT: 36.1, END: 43.2 };
const CUTS = [8.4, 13.6, 24.1, 36.1, 43.2];
const SFX = [
  ...CUTS.map(t => ['whoosh', t - 0.05, 0]),
  ['pop', 0.3, 0], ...[1.6, 2.1, 2.6, 3.1, 3.6, 4.4, 5.0, 5.6, 6.2].map((t, k) => ['msg', t, k % 2 ? 0.3 : -0.3]), ['hmm', 7.0, 0],
  ['pop', 8.45, 0], ...[0, 1, 2, 3, 4, 5, 6].map(k => ['pop', 9.0 + k * 0.18, (k % 3 - 1) * 0.5]), ['swish', 11.7, 0], ['success', 12.1, 0], ['sparkle', 12.2, 0],
  ['pop', 13.65, 0], ['tick', 14.8, -0.3], ['tick', 15.0, -0.3], ['swish', 16.2, 0.3], ['click', 16.9, 0], ['click', 17.5, 0], ['coin', 18.4, 0.3],
  ...Array.from({ length: 10 }, (_, k) => ['click', 19.6 + k * 0.08, 0.2]), ...Array.from({ length: 8 }, (_, k) => ['click', 20.1 + k * 0.08, 0.2]), ['tap', 20.88, 0], ['success', 21.2, 0],
  ['bell', 24.3, 0], ...[29.98, 31.3, 32.5, 34.4].map((t, k) => ['swish', t - 0.1, (k % 2 - 0.5) * 0.6]), ...[29.98, 31.3, 32.5, 34.4].map(t => ['pop', t + 0.15, 0]),
  ['pop', 36.25, 0], ['error', 38.6, 0], ['crunch', 39.5, 0], ['whoosh', 39.6, 0], ['rise', 40.0, 0], ['shimmer', 40.3, 0], ...[0, 1, 2, 3].map(k => ['pop', 41.4 + k * 0.18, (k - 1.5) * 0.4]),
  ['whoosh', 43.3, 0], ['bell', 43.7, 0], ['shimmer', 44.0, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(48.4, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
