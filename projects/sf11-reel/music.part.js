  // ---------- SF11 score: chill boom-bap / lo-fi hip-hop — dusty keys, swung drums, vinyl crackle ----------
  const { PROB, LEAVE, SOL, CTA, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 88, S16 = B / 4, BAR = 4 * B;
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 0.8; lpf.connect(mus); lpf.frequency.setValueAtTime(2400, 0);
  lpf.frequency.setValueAtTime(2400, LEAVE); lpf.frequency.linearRampToValueAtTime(600, LEAVE + 0.6); lpf.frequency.setValueAtTime(900, SOL); lpf.frequency.linearRampToValueAtTime(3200, SOL + 2);
  function keys(t, m, len, v) { [0, 0.5].forEach((dt, k) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = k ? 'sine' : 'triangle'; o.frequency.value = hz(m) * (k ? 2 : 1); o.detune.value = Math.sin(t * 3) * 12;
    env(g, t, 0.01, v * (k ? 0.25 : 1), len); o.connect(g).connect(pan(lpf, ((m % 5) - 2) * 0.15)); o.start(t); o.stop(t + len + 0.05); }); }
  function kick(t, v = 0.6) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); env(g, t, 0.003, v, 0.3); o.connect(g).connect(master); o.start(t); o.stop(t + 0.35); }
  const snare = (t, v = 0.12) => { nz(t, 0.18, 1500, 'bandpass', v, master, 0.7, 0); nz(t, 0.06, 5000, 'highpass', v * 0.5, master, 1, 0); };
  const hat = (t, v) => nz(t, 0.02, 8000, 'highpass', v, master, 1, 0.25);
  function bass(t, m, len, v = 0.18) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.setValueAtTime(v, t + len * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(mus); o.start(t); o.stop(t + len + 0.02); }
  // vinyl crackle bed
  for (let t = 0; t < DUR; t += 0.03 + rnd() * 0.12) nz(t, 0.004, 3000 + rnd() * 4000, 'bandpass', 0.012 + rnd() * 0.02, master, 2, rnd() * 1.4 - 0.7);
  nz(0, DUR, 6000, 'highpass', 0.004, master, 0.5, 0);
  // Ebmaj9 – Cm9 – Abmaj7 – Bb7sus (lo-fi staples)
  const PRG = [[39, [63, 67, 70, 74]], [36, [63, 67, 70, 72]], [44, [60, 63, 67, 72]], [46, [63, 65, 68, 70]]];
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = PRG[k % 4];
      if (o.keys) ch.forEach((m, i) => keys(t0 + i * 0.03, m, BAR * 0.9, o.keys));
      if (o.keys && k % 2) ch.slice(1).forEach((m, i) => keys(t0 + 10 * S16 + i * 0.025, m + 12, S16 * 4, o.keys * 0.5));
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16 + (s % 2 ? S16 * 0.22 : 0); if (tt >= b - 0.02) break;
        if (o.drums) { if (s === 0 || s === 7 || s === 10) kick(tt); if (s === 4 || s === 12) snare(tt); hat(tt, s % 2 ? 0.012 : 0.025); }
        if (o.bass && (s === 0 || s === 7 || s === 10)) bass(tt, r - 12, S16 * (s === 0 ? 6 : 3), o.bass);
      }
    }
  }
  section(0, PROB, { keys: 0.022, bass: 0.15 });                                   // hook: keys only
  section(PROB, LEAVE, { keys: 0.02, bass: 0.15, drums: true });                     // the struggle: groove
  section(LEAVE, SOL, { keys: 0.016 });                                             // they move on: drums drop
  kick(SOL, 0.9); nz(SOL, 1.0, 250, 'lowpass', 0.2, master, 0.7);
  section(SOL, END, { keys: 0.024, bass: 0.17, drums: true });
  PRG[0][1].forEach(m => keys(END, m, 2.0, 0.025)); bass(END, 27, 1.8, 0.2);

