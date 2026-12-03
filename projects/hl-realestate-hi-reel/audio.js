// HL real estate (Hinglish): Bollywood-lounge score + SFX. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { MID: 8.4, SOL: 24.1, OUT: 36.1, END: 43.2 };
const CUTS = [8.4, 13.6, 24.1, 36.1, 43.2];
const SFX = [
  ...CUTS.map(t => ['whoosh', t - 0.05, 0]), ...CUTS.map(t => ['rise', t - 0.4, 0]),
  ['pop', 0.15, -0.4], ['whoosh', 0.35, -0.4], ['pop', 0.5, -0.4], ...[0, 1, 2, 3].map(k => ['pop', 0.6 + k * 0.12, 0.3]),
  ...[1.5, 2.0, 2.5, 3.0, 3.5, 4.4, 4.9, 5.4, 5.9, 6.4].map((t, k) => ['swish', t, 0.3]), ...[1.5, 2.0, 2.5, 3.0, 3.5, 4.4, 4.9, 5.4, 5.9, 6.4].map((t, k) => ['msg', t + 0.55, k % 2 ? 0.4 : 0.1]),
  ...[0, 1, 2, 3].map(k => ['pop', 3.0 + k * 0.6, 0.4]), ['tick', 5.0, -0.4], ['tick', 5.5, -0.4], ['tick', 6.0, -0.4], ['hmm', 6.9, 0],
  ['whoosh', 8.5, 0], ...[0, 1, 2, 3, 4, 5, 6].map(k => ['pop', 8.75 + k * 0.17, (k % 3 - 1) * 0.5]), ...[0, 1, 2, 3, 4, 5, 6].map(k => ['ding', 10.1 + k * 0.16, (k % 3 - 1) * 0.5, 84 + k]),
  ['zap', 11.6, 0], ['whoosh', 12.0, 0], ['success', 12.5, 0], ['sparkle', 12.6, 0],
  ['whoosh', 13.6, 0], ...[0, 1, 2, 3, 4].map(k => ['pop', 14.0 + k * 0.12, -0.4]), ...[0, 1, 2, 3].map(k => ['swish', 14.3 + k * 0.15, 0.4]),
  ['tap', 16.05, 0.2], ['whoosh', 16.15, 0], ['swish', 17.1, 0.3], ['swish', 17.7, 0.3], ['counter', 18.4, 0, 12, 0.7], ['coin', 19.1, 0], ...[0, 1, 2, 3].map(k => ['pop', 18.7 + k * 0.12, -0.3]),
  ...Array.from({ length: 10 }, (_, k) => ['click', 19.7 + k * 0.04, 0.3]), ...Array.from({ length: 10 }, (_, k) => ['click', 20.2 + k * 0.04, 0.3]), ['tap', 20.88, 0.3], ['whoosh', 20.95, 0.4], ['ding', 21.7, 0.5, 91], ['success', 21.75, 0], ['sparkle', 21.8, 0],
  ['bell', 24.6, 0], ...[29.98, 31.3, 32.5, 34.4].map((t, k) => ['whoosh', t - 0.15, (k % 2 - 0.5) * 0.8]), ...[29.98, 31.3, 32.5, 34.4].map(t => ['pop', t + 0.2, 0]),
  ['pop', 36.25, 0], ['tick', 37.0, 0], ['tick', 37.6, 0], ['tick', 38.2, 0], ['error', 38.6, 0], ['crunch', 39.5, 0], ['glitch', 39.5, 0], ['rise', 39.7, 0], ['shimmer', 40.1, 0],
  ...[0, 1, 2, 3, 4].map(k => ['swish', 40.1 + k * 0.1, (k - 2) * 0.3]), ...[0, 1, 2, 3].map(k => ['pop', 41.4 + k * 0.18, (k - 1.5) * 0.4]),
  ...[0, 1, 2, 3, 4, 5].map(k => ['pop', 43.4 + k * 0.08, (k - 2.5) * 0.3]), ['whoosh', 43.35, 0], ['bell', 43.75, 0], ['shimmer', 44.0, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(48.4, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
