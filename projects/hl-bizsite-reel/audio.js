// HL business website: acoustic-pop score + SFX. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { MID: 7.1, SOL: 14.3, OUT: 31.4, END: 36.6 };
const CUTS = [7.1, 14.3, 23.6, 31.4, 36.5];
const SFX = [
  ...[7.1, 14.3, 23.6, 31.5, 36.6].map(t => ['whoosh', t - 0.38, 0]), ...[7.1, 14.3, 23.6, 31.5, 36.6].map(t => ['swish', t - 0.1, 0.3]),
  ['pop', 0.1, 0], ...Array.from({ length: 14 }, (_, k) => ['click', 0.5 + k * 0.11, 0.2]), ['whoosh', 1.85, -0.3], ...[0, 1, 2].map(k => ['pop', 2.2 + k * 0.22, 0]),
  ['glitch', 3.94, 0.3], ['error', 3.98, 0.3], ['glitch', 4.3, 0.3], ['pop', 4.7, 0.4], ['swish', 5.0, 0.4], ['ding', 6.2, 0.4, 86],
  ['pop', 7.25, 0], ...Array.from({ length: 9 }, (_, k) => ['tick', 7.6 + k * 0.08, 0]), ...[0, 1, 2, 3, 4, 5].map(k => ['pop', 11.0 + k * 0.2, (k % 2 - 0.5) * 0.8]), ['hmm', 12.4, 0], ['rise', 12.6, 0], ['error', 13.5, 0],
  ['whoosh', 14.3, 0], ...[14.6, 14.9, 15.2, 15.5, 15.8, 16.1].map((t, k) => ['swish', t, (k % 2 - 0.5) * 0.6]), ...[14.85, 15.15, 15.45, 15.75, 16.05, 16.35].map(t => ['pop', t, 0]), ['success', 16.4, 0],
  ['tap', 17.0, 0], ['swish', 16.4, 0.2], ['tap', 18.2, 0.2], ...Array.from({ length: 8 }, (_, k) => ['tick', 18.3 + k * 0.1, 0.3]), ['tap', 19.5, -0.2], ...Array.from({ length: 10 }, (_, k) => ['ding', 19.6 + k * 0.08, (k % 2 - 0.5) * 0.5, 88 + (k % 5)]),
  ['tap', 22.9, 0.3], ['pop', 22.7, -0.3], ['pop', 22.85, 0], ['pop', 23.0, 0.3],
  ['bell', 24.0, 0], ['pop', 25.6, 0], ...[0, 1, 2, 3, 4].map(k => ['swish', 27.5 + k * 0.12, (k - 2) * 0.3]), ['sparkle', 28.1, 0], ...[0, 1, 2].map(k => ['pop', 29.1 + k * 0.15, (k - 1) * 0.4]), ['rise', 30.46, 0.3], ['counter', 30.5, 0.3, 12, 0.8], ['success', 31.2, 0.3],
  ['pop', 27.6, -0.4], ['pop', 29.1, 0], ['pop', 30.46, 0.4],
  ['whoosh', 33.5, -0.3], ['swish', 33.6, 0], ['bell', 34.3, 0], ['shimmer', 34.4, 0], ['whoosh', 35.6, 0.3], ['counter', 35.8, 0, 12, 0.7], ['success', 36.5, 0],
  ['rise', 36.6, 0], ['bell', 36.75, 0], ['shimmer', 37.0, 0], ...[0, 1, 2, 3, 4, 5].map(k => ['pop', 37.0 + k * 0.08, (k - 2.5) * 0.3]), ['pop', 39.3, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(41.0, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
