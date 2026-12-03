  // ---------- HL business website score: uplifting acoustic-pop — plucked-guitar arps, claps, glockenspiel, warm bass ----------
  const { MID, SOL, OUT, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 104, S16 = B / 4, BAR = 4 * B;
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 0.7; lpf.connect(mus); lpf.frequency.setValueAtTime(2600, 0); lpf.frequency.linearRampToValueAtTime(5200, SOL);
  function pluck(t, m, v) { // Karplus-Strong-ish: short noise burst through a tuned feedback delay
    const d = ctx.createDelay(), fb = ctx.createGain(), f = ctx.createBiquadFilter(), g = ctx.createGain(); d.delayTime.value = 1 / hz(m); fb.gain.value = 0.965; f.type = 'lowpass'; f.frequency.value = 3200;
    const s = ctx.createBufferSource(); s.buffer = noise; const eg = ctx.createGain(); eg.gain.setValueAtTime(v, t); eg.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
    s.connect(eg).connect(d); d.connect(f).connect(fb).connect(d); d.connect(g); g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1); g.connect(pan(lpf, ((m % 5) - 2) * 0.2)); s.start(t, rnd()); s.stop(t + 0.02); }
  function glock(t, m, v) { [1, 2.76, 5.4].forEach((r, k) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m) * r; env(g, t, 0.001, v / (k + 1), 0.7 / (k + 1)); o.connect(g).connect(pan(mus, 0.3)); o.start(t); o.stop(t + 0.8); }); }
  function bass(t, m, len, v = 0.16) { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 500; env(g, t, 0.01, v, len); o.connect(f).connect(g).connect(mus); o.start(t); o.stop(t + len + 0.05); }
  function kick(t, v = 0.5) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.1); env(g, t, 0.002, v, 0.22); o.connect(g).connect(master); o.start(t); o.stop(t + 0.26); }
  const clap = (t, v = 0.12) => { for (let k = 0; k < 4; k++) nz(t + k * 0.009, 0.05 + (k === 3 ? 0.08 : 0), 1700, 'bandpass', v, master, 1.2, (k - 1.5) * 0.2); };
  const shaker = (t, v) => nz(t, 0.04, 6500, 'highpass', v, master, 1, -0.3);
  // C – G – Am – F
  const PRG = [[36, [60, 64, 67, 72]], [43, [59, 62, 67, 71]], [45, [60, 64, 69, 72]], [41, [60, 65, 69, 72]]];
  const ARP = [0, 2, 1, 3, 2, 1, 0, 2];
  const MEL = [79, 76, 77, 79, 81, 79, 76, 74];
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = PRG[k % 4];
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16; if (tt >= b - 0.02) break;
        if (o.arp && s % 2 === 0) pluck(tt, ch[ARP[s / 2]], o.arp);
        if (o.bass && (s === 0 || s === 8 || s === 14)) bass(tt, r - 12, S16 * (s === 14 ? 2 : 6), o.bass);
        if (o.drums) { if (s === 0 || s === 8) kick(tt); if (s === 4 || s === 12) clap(tt); shaker(tt, s % 2 ? 0.012 : 0.022); }
        if (o.glock && s % 4 === 0) glock(tt, MEL[(s / 4 + k * 4) % 8], o.glock);
      }
    }
  }
  section(0, MID, { arp: 0.08, bass: 0.12 });                                  // searching… gentle
  section(MID, SOL, { arp: 0.08, bass: 0.13, drums: true });                  // social page
  section(SOL, OUT, { arp: 0.09, bass: 0.15, drums: true, glock: 0.03 });     // the website — lift
  section(OUT, END, { arp: 0.1, bass: 0.16, drums: true, glock: 0.035 });
  PRG[0][1].forEach((m, k) => pluck(END + k * 0.05, m, 0.1)); glock(END, 84, 0.05); bass(END, 24, 1.8, 0.18);

