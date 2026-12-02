// Behind Every Click Ep4: nu-disco score + SFX tied to the voiceover. [type, time, stereo pan, ...extra]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const P = { TITLE: 7.2, LAB: 11.7, CHART: 29.4, FOLLOW: 39.8, END: 43.9 };
const CUTS = [7.2, 11.7, 29.4, 32.1, 36.2, 39.8, 43.9];
const SFX = [
  ...CUTS.map(t => ['glitch', t - 0.18, 0]),
  ['whoosh', 0.05, -0.3], ['whoosh', 0.15, 0.3], ['tick', 1.2, -0.3], ['tick', 2.0, -0.3], ['tick', 2.8, -0.3], ['success', 3.4, -0.3],   // slow 1st load
  ['zap', 4.3, 0.3], ['success', 4.75, 0.3], ['pop', 4.8, 0.4], ['pop', 6.3, 0], ['hmm', 6.45, 0],                                     // fast 2nd load, ⚡, ?
  ['tap', 8.95, 0.3], ['pop', 9.5, 0], ['bell', 10.7, 0],                                                                              // title
  ['whoosh', 11.7, 0], ...[12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8, 12.9].map(t => ['click', t, 0.2]),                              // url typing
  ['pop', 16.04, -0.2], ['whoosh', 16.04, 0], ['pop', 17.02, 0], ['whoosh', 17.02, 0], ['pop', 18.0, 0.2], ['whoosh', 18.0, 0], ['success', 18.7, 0],   // downloads
  ['paper', 19.9, -0.2], ['paper', 20.24, 0], ['paper', 20.58, 0.2], ['pop', 21.5, 0.4], ['ding', 21.6, 0.4, 88],                  // saved to cache, CACHE tag
  ['tap', 23.06, 0.4], ['swish', 23.1, 0],                                                                                             // reload
  ['zap', 25.6, 0], ['sparkle', 26.1, 0], ['success', 26.4, 0],                                                                        // reuse ⚡
  ['tick', 27.3, 0.3], ['tick', 27.42, 0.3], ['tick', 27.54, 0.3],                                                                     // downloads skipped
  ['rise', 29.6, 0], ['pop', 29.74, -0.2], ['pop', 30.2, 0.2], ['pop', 30.85, -0.2], ['pop', 31.3, 0.2],                             // chart bars
  ['whoosh', 32.2, 0], ['rise', 32.8, 0], ['shimmer', 34.7, 0],                                                                       // gauge
  ['pop', 36.6, -0.3], ['pop', 37.9, 0], ['counter', 38.2, 0.2, 16, 1.0], ['success', 39.2, 0.2],                                    // small → big, score
  ['tap', 40.42, 0], ['success', 40.55, 0], ['pop', 41.2, -0.3], ['pop', 41.36, -0.1], ['pop', 41.52, 0.1], ['pop', 41.68, 0.3], ['shimmer', 41.9, 0],
  ['bell', 44.1, 0],
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'audio.html'));
  const b64 = await p.evaluate(([P, S]) => window.renderScore(45.8, P, S), [P, SFX]);
  fs.mkdirSync(path.join(__dirname, 'build-v'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, 'build-v', 'music.wav'), Buffer.from(b64, 'base64'));
  await b.close(); console.log('music.wav written');
})();
