  // ---------- SF10 score: desi-pop — tabla-style bols, santoor plucks, 808 bass; moody problem, bright solution ----------
  const { HOOK, PROB, SOL, BRAND, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 96, S16 = B / 4, BAR = 4 * B;
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 1.5; lpf.connect(mus);
  lpf.frequency.setValueAtTime(3500, 0); lpf.frequency.setValueAtTime(3500, PROB); lpf.frequency.linearRampToValueAtTime(1300, PROB + 2); lpf.frequency.setValueAtTime(1300, SOL); lpf.frequency.linearRampToValueAtTime(5000, SOL + 3);
  function santoor(t, m, v) { [0, 0.012].forEach((d, k) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = k ? 'sine' : 'triangle'; o.frequency.value = hz(m) * (k ? 2.003 : 1); env(g, t + d, 0.002, v * (k ? 0.4 : 1), 0.45); o.connect(g).connect(pan(lpf, ((m % 7) - 3) * 0.12)); o.start(t + d); o.stop(t + d + 0.5); }); }
  function dayan(t, v = 0.09) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(470, t + 0.15); env(g, t, 0.001, v, 0.18); o.connect(g).connect(pan(master, 0.2)); o.start(t); o.stop(t + 0.22); nz(t, 0.02, 3200, 'bandpass', v * 0.6, master, 4, 0.2); }
  function bayan(t, v = 0.22) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.linearRampToValueAtTime(130, t + 0.12); o.frequency.exponentialRampToValueAtTime(80, t + 0.4); env(g, t, 0.003, v, 0.45); o.connect(g).connect(master); o.start(t); o.stop(t + 0.5); }
  function b808(t, m, len, v = 0.2) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(hz(m) * 1.5, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.05); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.setValueAtTime(v, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(mus); o.start(t); o.stop(t + len + 0.02); }
  const snap = (t, v = 0.09) => nz(t, 0.06, 2600, 'bandpass', v, master, 1.4, -0.15);
  const shk = (t, v) => nz(t, 0.03, 7000, 'highpass', v, master, 1, 0.3);
  function pad(t, notes, len, v) { notes.forEach((m, k) => { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.detune.value = (k - 1) * 9; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 800;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.6); g.gain.setValueAtTime(v, t + len - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + len + 0.2); o.connect(f).connect(g).connect(pan(mus, (k - 1) * 0.4)); o.start(t); o.stop(t + len + 0.25); }); }
  // D minor-ish (Bhairavi feel) for the problem, D major lift for the solution
  const MIN = [[38, [62, 65, 69]], [34, [62, 65, 70]], [36, [60, 64, 67]], [33, [61, 64, 69]]];
  const MAJ = [[38, [62, 66, 69]], [43, [62, 67, 71]], [45, [61, 64, 69]], [38, [62, 66, 69]]];
  const RIFF_MIN = [74, 77, 76, 74, 72, 74, 69, 70], RIFF_MAJ = [74, 78, 81, 78, 76, 74, 76, 78];
  // keherwa-style bols per bar (16ths): bayan = B, dayan = d
  const BOL = { 0: 'B', 3: 'd', 6: 'B', 8: 'd', 10: 'B', 12: 'd', 14: 'd' };
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = o.prg[k % 4];
      if (o.pad) pad(t0, ch, Math.min(BAR, b - t0), o.pad);
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16 + (s % 2 ? S16 * 0.12 : 0); if (tt >= b - 0.02) break;
        if (o.tabla && BOL[s]) { BOL[s] === 'B' ? bayan(tt, o.tabla * 2.2) : dayan(tt, o.tabla); }
        if (o.snap && (s === 4 || s === 12)) snap(tt);
        if (o.shk) shk(tt, s % 4 === 2 ? 0.03 : 0.012);
        if (o.bass && (s === 0 || s === 6 || s === 10)) b808(tt, r - 12, S16 * (s === 0 ? 5 : 3), o.bass);
        if (o.riff && s % 2 === 0) santoor(tt, o.rf[(s / 2 + k * 2) % 8], o.riff);
      }
    }
  }
  section(0, PROB, { prg: MAJ, tabla: 0.08, shk: true, bass: 0.18, riff: 0.035, rf: RIFF_MAJ, pad: 0.004 });          // brand on Instagram: light & happy
  section(PROB, SOL, { prg: MIN, tabla: 0.06, bass: 0.16, riff: 0.026, rf: RIFF_MIN, pad: 0.006 });                     // DM struggle: moody
  bayan(SOL, 0.4); nz(SOL, 1.2, 300, 'lowpass', 0.2, master, 0.7);                                                       // "Ab imagine karo" lift
  section(SOL, BRAND, { prg: MAJ, tabla: 0.08, snap: true, shk: true, bass: 0.2, riff: 0.035, rf: RIFF_MAJ, pad: 0.004 });
  section(BRAND, END, { prg: MAJ, tabla: 0.09, snap: true, shk: true, bass: 0.22, riff: 0.04, rf: RIFF_MAJ, pad: 0.006 });
  pad(END, [62, 66, 69, 74], DUR - END, 0.008); b808(END, 26, 1.8, 0.25); bayan(END, 0.4);

