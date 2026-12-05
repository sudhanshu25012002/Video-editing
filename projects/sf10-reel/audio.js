// SF10: desi-pop score + SFX tied to the voiceover. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { HOOK: 0, PROB: 8.5, SOL: 38.3, BRAND: 54.1, END: 73.8 };
const CUTS = [8.5, 18.9, 28.7, 38.3, 49.7, 54.1, 66.0, 70.9];
const SFX = [
  ...CUTS.map(t => ['whoosh', t - 0.42, 0]), ...CUTS.map(t => ['whoosh', t + 0.08, 0]), ...CUTS.map(t => ['pop', t - 0.05, 0]),
  ['swish', 0.25, -0.5], ...[0, 1, 2, 3].map(k => ['tick', 0.8 + k * 0.12, (k - 1.5) * 0.4]),
  ...Array.from({ length: 9 }, (_, k) => ['swish', 13.3 + k * 0.55 - 0.4, -0.3]), ['error', 16.65, 0.3],
  ['slam', 27.6, 0], ...[0, 1, 2, 3, 4, 5].map(k => ['sparkle', 29.4 + k * 0.4, (k % 3 - 1) * 0.5]),
  ['whoosh', 38.5, 0.3], ['notif', 50.5, 0.4], ['notif', 51.3, 0.4], ['notif', 52.1, 0.4], ['rise', 55.6, 0], ['shimmer', 56.3, 0],
  ...[0, 1, 2, 3, 4, 5, 6].map(k => ['pop', 67.6 + k * 0.45, 0.4]), ['sparkle', 72.05, 0.3],
  ['whoosh', 1.7, 0], ['ding', 2.0, 0, 86], ['whoosh', 3.35, 0],                                          // brand tag, Instagram profile
  ...[0, 1, 2, 3, 4, 5].map(k => ['pop', 4.32 + k * 0.2, (k % 3 - 1) * 0.4]),                             // posts
  ['counter', 6.9, 0.3, 14, 1.2], ...[6.9, 7.2, 7.5].map(t => ['sparkle', t, 0.4]),                       // followers climb
  ['msg', 10.8, -0.3],                                                                                     // DM question
  ...Array.from({ length: 9 }, (_, k) => ['msg', 13.3 + k * 0.55, 0.3]), ['hmm', 16.7, 0],               // photos sent individually
  ['tick', 19.3, 0], ['tick', 19.8, 0], ['tick', 20.3, 0], ['tick', 20.8, 0],                             // waiting
  ...[0, 1, 2, 3, 4].map(k => ['pop', 21.62 + k * 0.28, (k % 2 - 0.5) * 0.6]),                           // size? spam
  ...[0, 1, 2, 3].map(k => ['msg', 24.4 + k * 0.35, k % 2 ? 0.3 : -0.3]), ['swish', 26.9, 0], ['crunch', 26.95, 0], ['stamp', 27.6, 0.3],   // vanish, LOST SALE
  ['pop', 29.3, -0.3], ['pop', 29.48, 0], ['pop', 29.66, 0.3], ['success', 29.9, 0],                     // products ✓
  ['pop', 33.4, -0.3], ['pop', 33.8, 0], ['pop', 34.2, 0.3], ['error', 36.8, 0],                         // missing experience
  ['whoosh', 38.5, 0], ['swish', 42.6, 0.2], ['tap', 45.66, -0.2], ['whoosh', 45.75, 0.3], ['tap', 46.42, 0], ['tap', 47.62, 0], ['success', 48.56, 0], ['sparkle', 48.6, 0],   // website flow
  ['pop', 42.9, -0.4], ['pop', 45.9, 0.4], ['pop', 48.2, 0.4],
  ['whoosh', 49.8, 0], ...[0, 1, 2, 3].map(k => ['tick', 50.4 + k * 0.3, 0.3]), ['coin', 52.48, 0],      // dashboard
  ['rise', 55.2, 0], ['bell', 56.15, 0], ['shimmer', 56.4, 0],                                           // Storefront reveal
  ['whoosh', 60.48, 0], ['counter', 61.4, 0, 12, 0.9], ['cash', 62.36, 0.2], ['success', 64.28, -0.3], ['success', 65.16, 0.3],   // ₹999, hosting, maintenance
  ['pop', 66.4, -0.4], ['pop', 67.2, 0.4], ...[0, 1, 2, 3].map(k => ['tick', 67.0 + k * 0.6, 0]), ['ding', 69.3, 0.3, 88], ['pop', 69.7, 0],
  ...[71.36, 71.45, 71.54, 71.63, 71.72].map(t => ['click', t, 0.3]), ['tap', 71.9, 0.3], ['pop', 72.0, 0], ['success', 72.1, 0], ['bell', 73.85, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(75.8, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
