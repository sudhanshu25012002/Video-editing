// HL e-commerce: trap-pop score + SFX tied to the voiceover. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { PROB: 5.9, BUILD: 11.6, OUT: 28.7, END: 40.3 };
const CUTS = [5.9, 11.6, 20.2, 28.7, 34.7];
const SFX = [
  ...CUTS.map(t => ['swish', t - 0.3, 0]), ...CUTS.map(t => ['click', t - 0.05, 0]),
  ['whoosh', 0.1, 0], ...[0.7, 1.2, 1.7, 2.2, 2.7, 3.2, 3.7, 4.2].map((t, k) => ['notif', t, k % 2 ? 0.4 : -0.4]), ['pop', 0.6, -0.5], ['pop', 0.9, 0.5],
  ...[8.44, 9.52, 10.38].map(t => ['msg', t - 0.25, -0.2]), ...[8.44, 9.52, 10.38].map(t => ['error', t + 0.65, 0.4]),
  ...[12.2, 12.6, 13.0, 13.15, 13.3, 13.45, 13.6, 13.75].map((t, k) => ['tick', t, (k % 3 - 1) * 0.4]), ['success', 14.2, 0],   // blueprint fills
  ['pop', 14.88, -0.4], ['tap', 16.94, 0.2], ['swish', 17.0, 0.3], ['pop', 16.94, 0], ['tap', 18.52, 0], ['success', 18.8, 0], ['coin', 18.9, 0], ['pop', 18.52, 0.4],
  ['bell', 20.4, 0], ...[23.7, 24.86, 25.82, 27.5].map((t, k) => ['pop', t, (k % 2 - 0.5) * 0.6]), ...[23.7, 24.86, 25.82, 27.5].map(t => ['success', t + 0.3, 0]), ['shimmer', 28.2, 0],
  ['rise', 30.1, 0], ['pop', 30.1, -0.4], ['pop', 30.6, 0], ['pop', 31.1, 0.4], ['whoosh', 32.2, 0], ['sparkle', 33.2, 0],
  ['glitch', 34.9, 0], ['swish', 35.8, 0], ['success', 37.2, 0], ['bell', 38.1, 0], ['shimmer', 38.3, 0], ['pop', 40.5, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(42.4, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
