  // ---------- HL real estate score: cinematic-corporate — piano ostinato, string pad, soft taiko pulse ----------
  const { MID, SOL, OUT, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 100, S16 = B / 4, BAR = 4 * B;
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 0.7; lpf.connect(mus); lpf.frequency.setValueAtTime(2200, 0); lpf.frequency.linearRampToValueAtTime(5000, SOL + 4);
  function piano(t, m, v) { [1, 2, 3].forEach((r, k) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m) * r; env(g, t, 0.003, v / (k * 2 + 1), 0.9 / (k + 1)); o.connect(g).connect(pan(lpf, ((m % 7) - 3) * 0.1)); o.start(t); o.stop(t + 1.0); }); }
  function strings(t, notes, len, v) { notes.forEach((m, k) => [0, 7, -7].forEach(dt => { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.detune.value = dt; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 1400;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.8); g.gain.setValueAtTime(v, t + len - 0.4); g.gain.linearRampToValueAtTime(0.0001, t + len + 0.3); o.connect(f).connect(g).connect(pan(mus, (k - 1) * 0.5)); o.start(t); o.stop(t + len + 0.35); })); }
  function taiko(t, v = 0.4) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.25); env(g, t, 0.004, v, 0.5); o.connect(g).connect(master); o.start(t); o.stop(t + 0.55); nz(t, 0.08, 400, 'lowpass', v * 0.4, master, 0.7); }
  const tick = (t, v) => nz(t, 0.015, 7000, 'highpass', v, master, 1, 0.3);
  // D – A – Bm – G (hopeful)
  const PRG = [[38, [62, 66, 69]], [45, [61, 64, 69]], [47, [62, 66, 71]], [43, [62, 67, 71]]];
  const OST = [0, 1, 2, 1, 0, 2, 1, 2];
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = PRG[k % 4];
      if (o.str) strings(t0, ch.map(m => m - 12), Math.min(BAR, b - t0), o.str);
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16; if (tt >= b - 0.02) break;
        if (o.pno && s % 2 === 0) piano(tt, ch[OST[s / 2]] + 12, o.pno);
        if (o.drm) { if (s === 0 || s === 10) taiko(tt, o.drm); if (s === 6 || s === 14) taiko(tt, o.drm * 0.5); tick(tt, s % 4 === 2 ? 0.025 : 0.01); }
        if (o.bass && s === 0) { const ob = ctx.createOscillator(), gb = ctx.createGain(); ob.type = 'sine'; ob.frequency.value = hz(r - 12); env(gb, tt, 0.02, o.bass, BAR * 0.9); ob.connect(gb).connect(mus); ob.start(tt); ob.stop(tt + BAR); }
      }
    }
  }
  section(0, MID, { pno: 0.03, str: 0.004, bass: 0.12 });
  section(MID, SOL, { pno: 0.032, str: 0.006, bass: 0.14, drm: 0.3 });
  taiko(SOL, 0.6); section(SOL, OUT, { pno: 0.034, str: 0.007, bass: 0.15, drm: 0.35 });
  section(OUT, END, { pno: 0.038, str: 0.008, bass: 0.16, drm: 0.4 });
  strings(END, [62, 66, 69, 74], DUR - END, 0.01); taiko(END, 0.6);

