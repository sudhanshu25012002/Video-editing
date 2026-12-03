  // ---------- HL real estate (Hinglish) score: Bollywood-lounge — sitar-like plucks w/ meend, dholak groove, tanpura drone ----------
  const { MID, SOL, OUT, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 92, S16 = B / 4, BAR = 4 * B;
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 0.8; lpf.connect(mus); lpf.frequency.setValueAtTime(2600, 0); lpf.frequency.linearRampToValueAtTime(5200, SOL);
  function sitar(t, m, v, bend = 0) { const o = ctx.createOscillator(), g = ctx.createGain(), bp = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(hz(m - bend), t); if (bend) o.frequency.linearRampToValueAtTime(hz(m), t + 0.12);
    bp.type = 'bandpass'; bp.frequency.value = hz(m) * 3; bp.Q.value = 2.5; env(g, t, 0.003, v, 0.7); o.connect(bp).connect(g).connect(pan(lpf, 0.15)); o.start(t); o.stop(t + 0.75); }
  function tanpura(t, len, v) { [50, 57, 62, 50].forEach((m, k) => { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = hz(m) * (1 + k * 0.0015); f.type = 'lowpass'; f.frequency.value = 900;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 1.0); g.gain.setValueAtTime(v, t + len - 0.5); g.gain.linearRampToValueAtTime(0.0001, t + len); o.connect(f).connect(g).connect(pan(mus, (k - 1.5) * 0.3)); o.start(t); o.stop(t + len + 0.05); }); }
  function dhol(t, lo, v) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(lo ? 110 : 330, t); o.frequency.exponentialRampToValueAtTime(lo ? 60 : 280, t + (lo ? 0.3 : 0.08)); env(g, t, 0.002, v, lo ? 0.35 : 0.12); o.connect(g).connect(pan(master, lo ? 0 : 0.25)); o.start(t); o.stop(t + 0.4); if (!lo) nz(t, 0.03, 2500, 'bandpass', v * 0.5, master, 3, 0.25); }
  const shk = (t, v) => nz(t, 0.03, 7000, 'highpass', v, master, 1, -0.3);
  function bass(t, m, len, v) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m); env(g, t, 0.01, v, len); o.connect(g).connect(mus); o.start(t); o.stop(t + len + 0.05); }
  // D Kafi-ish melody over D drone
  const MEL = [[74, 2], [76, 0], [77, 1], [76, 0], [74, 0], [72, 2], [69, 0], [72, 0], [74, 1], [77, 0], [79, 2], [77, 0], [76, 0], [74, 0], [72, 0], [74, 2]];
  const DHOL = { 0: 1, 3: 0, 6: 1, 8: 0, 10: 0, 11: 1, 14: 0 };
  function section(a, b, o) {
    if (o.drone) tanpura(a, b - a, o.drone);
    for (let k = 0; a + k * BAR < b - 0.05; k++) { const t0 = a + k * BAR;
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16 + (s % 2 ? S16 * 0.1 : 0); if (tt >= b - 0.02) break;
        if (o.dhol && s in DHOL) dhol(tt, DHOL[s] === 1, o.dhol * (DHOL[s] ? 1.6 : 1));
        if (o.shk) shk(tt, s % 4 === 2 ? 0.03 : 0.012);
        if (o.sitar && s % 2 === 0) { const [m, bd] = MEL[(s / 2 + k * 8) % 16]; sitar(tt, m, o.sitar, bd); }
        if (o.bass && (s === 0 || s === 10)) bass(tt, [38, 38, 41, 36][k % 4], S16 * 8, o.bass);
      } } }
  section(0, MID, { drone: 0.004, sitar: 0.03, dhol: 0.05, bass: 0.12 });
  section(MID, SOL, { drone: 0.005, sitar: 0.032, dhol: 0.07, shk: true, bass: 0.14 });
  dhol(SOL, true, 0.4); section(SOL, OUT, { drone: 0.005, sitar: 0.034, dhol: 0.08, shk: true, bass: 0.15 });
  section(OUT, END, { drone: 0.006, sitar: 0.036, dhol: 0.09, shk: true, bass: 0.16 });
  tanpura(END, DUR - END, 0.007); sitar(END, 74, 0.05, 2); dhol(END, true, 0.4);

