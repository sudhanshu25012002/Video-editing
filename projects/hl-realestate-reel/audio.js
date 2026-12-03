// HL real estate: cinematic-corporate score + SFX. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { MID: 8.6, SOL: 21.3, OUT: 36.0, END: 39.9 };
const CUTS = [8.6, 12.6, 21.3, 29.9, 36.0];
const SFX = [
  ...CUTS.map(t => ['swish', t, -0.4]),
  ...[0.9, 1.3, 1.7, 2.1, 2.5, 2.9, 3.3, 3.7, 4.1].map((t, k) => ['msg', t, (k % 3 - 1) * 0.5]), ...[4.6, 4.85, 5.1].map((t, k) => ['pop', t, (k - 1) * 0.5]), ['stamp', 6.4, 0],
  ['pop', 8.65, 0], ...[0, 1, 2, 3, 4, 5].map(k => ['pop', 9.0 + k * 0.1, (k % 3 - 1) * 0.5]), ['whoosh', 10.9, 0], ['success', 11.8, 0],
  ['whoosh', 12.7, 0], ...[13.84, 15.52, 16.74, 17.6, 19.38].map((t, k) => ['pop', t, k % 2 ? 0.4 : -0.4]), ['coin', 15.6, 0.3], ['swish', 16.3, 0.3], ['click', 16.9, 0], ['click', 17.3, 0], ['tap', 19.38, 0], ['success', 19.7, 0],
  ['bell', 21.6, 0], ...[25.08, 26.18, 27.36, 29.22].map((t, k) => ['pop', t, (k % 2 - 0.5) * 0.6]), ['tick', 26.5, 0.3],
  ['whoosh', 30.2, 0], ['pop', 33.0, 0], ...[33.4, 33.75, 34.1].map(t => ['ding', t, 0.3, 88]),
  ['pop', 36.2, 0], ['sparkle', 38.4, 0.3], ['bell', 39.9, 0], ['shimmer', 40.1, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(44.6, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
