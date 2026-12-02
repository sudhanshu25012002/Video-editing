  // ---------- Ep4 score: bright nu-disco — octave bass, chord stabs, four-on-the-floor, open hats ----------
  const { TITLE, LAB, CHART, FOLLOW, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 116, S16 = B / 4, BAR = 4 * B;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3; lp.connect(mus);
  lp.frequency.setValueAtTime(800, 0); lp.frequency.linearRampToValueAtTime(3000, TITLE + 1.2); lp.frequency.setValueAtTime(2400, LAB);
  lp.frequency.linearRampToValueAtTime(4200, CHART); lp.frequency.setValueAtTime(4200, FOLLOW);
  function stab(t, m, v) { [0, 7].forEach(dt => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.detune.value = dt; o.frequency.value = hz(m); env(g, t, 0.003, v, 0.16); o.connect(g).connect(pan(lp, ((m % 4) - 1.5) * 0.25)); o.start(t); o.stop(t + 0.2); }); }
  function bass(t, m, len, v = 0.16) { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(250, t + len);
    env(g, t, 0.004, v, len); o.connect(f).connect(g).connect(mus); o.start(t); o.stop(t + len + 0.05); }
  function kick(t, v = 0.7) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.09); env(g, t, 0.002, v, 0.24); o.connect(g).connect(master); o.start(t); o.stop(t + 0.28); }
  const hat = (t, v, open) => nz(t, open ? 0.16 : 0.025, 9000, 'highpass', v, master, 1, open ? -0.2 : 0.25);
  const snare = (t, v = 0.1) => { nz(t, 0.14, 1800, 'bandpass', v, master, 0.8, 0); const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 190; env(g, t, 0.002, 0.08, 0.1); o.connect(g).connect(master); o.start(t); o.stop(t + 0.12); };
  function bell(t, m, v) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m); env(g, t, 0.003, v, 0.5); o.connect(g).connect(pan(mus, 0.3)); o.start(t); o.stop(t + 0.55); }
  // F major disco: Fmaj7 – Em7 – Dm7 – Cmaj7 (roots F E D C)
  const PRG = [[41, [65, 69, 72, 76]], [40, [64, 67, 71, 74]], [38, [62, 65, 69, 72]], [36, [64, 67, 71, 72]]];
  const MEL = [76, 79, 81, 79, 76, 74, 72, 74];
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = PRG[k % 4];
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16; if (tt >= b - 0.02) break;
        if (o.bass && s % 2 === 0) bass(tt, r + (s % 4 === 2 ? 12 : 0), S16 * 1.6, o.bass);
        if (o.stab && (s === 2 || s === 6 || s === 10 || s === 13)) ch.forEach(m => stab(tt, m, o.stab));
        if (o.drums) { if (s % 4 === 0) kick(tt); if (s === 4 || s === 12) snare(tt); hat(tt, s % 4 === 2 ? 0.04 : 0.012, s % 4 === 2); }
        if (o.mel && s % 4 === 0) bell(tt, MEL[(k * 4 + s / 4) % 8], o.mel);
      }
    }
  }
  section(0, TITLE, { stab: 0.016, bass: 0.1, mel: 0.02 });
  kick(TITLE + 1.0, 1.0); nz(TITLE + 1.0, 1.0, 200, 'lowpass', 0.25, master, 0.7);
  section(TITLE + 1.0, LAB, { stab: 0.018, bass: 0.12 });
  section(LAB, CHART, { stab: 0.016, bass: 0.13, drums: true });
  section(CHART, FOLLOW, { stab: 0.02, bass: 0.14, drums: true, mel: 0.022 });          // the payoff: full groove + bell hook
  section(FOLLOW, END, { stab: 0.02, bass: 0.13, drums: true });
  [65, 69, 72, 76].forEach((m, k) => stab(END + k * 0.02, m, 0.03)); bass(END, 29, 1.6, 0.18); kick(END, 0.9);

