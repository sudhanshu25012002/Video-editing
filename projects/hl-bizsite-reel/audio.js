// HL business website: acoustic-pop score + SFX. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { MID: 7.1, SOL: 14.3, OUT: 31.4, END: 36.6 };
const CUTS = [7.1, 14.3, 23.6, 31.4, 36.5];
const SFX = [
  ...CUTS.map(t => ['whoosh', t - 0.02, 0]),
  ['pop', 0.2, 0], ...Array.from({ length: 10 }, (_, k) => ['click', 0.6 + k * 0.14, 0.2]), ['pop', 2.6, -0.2], ['pop', 2.85, 0.2],   // search typing, results
  ['error', 3.94, 0.3], ['stamp', 4.4, 0], ['swish', 5.6, 0.4],
  ['pop', 7.25, 0], ...[0, 1, 2, 3, 4].map(k => ['msg', 11.2 + k * 0.22, (k % 2 - 0.5) * 0.7]), ['hmm', 12.3, 0], ['tick', 12.9, 0],
  ['pop', 14.35, 0], ['swish', 16.4, 0.2], ['ding', 16.6, 0, 84], ['swish', 18.0, 0.2], ['ding', 18.2, 0, 86], ['swish', 19.5, 0.2], ['ding', 19.74, 0, 88], ['swish', 22.4, 0.2], ['ding', 22.7, 0, 91],
  ['bell', 24.1, 0], ['pop', 28.1, -0.3], ['pop', 28.95, 0], ['pop', 30.3, 0.3], ['rise', 30.7, 0.2],
  ['pop', 32.0, 0], ['pop', 33.5, -0.4], ['pop', 34.3, 0], ['pop', 35.6, 0.4], ['counter', 35.7, 0.2, 12, 0.8], ['success', 36.5, 0],
  ['bell', 36.65, 0], ['shimmer', 36.8, 0], ['pop', 39.4, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(41.0, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
