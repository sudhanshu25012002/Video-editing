  // ---------- HL e-commerce score: trap-pop — half-time 808s, hi-hat rolls, bright bell lead ----------
  const { PROB, BUILD, OUT, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 140, S16 = B / 4, BAR = 4 * B;      // 140 bpm, half-time feel
  const lpf = ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.Q.value = 1; lpf.connect(mus); lpf.frequency.setValueAtTime(1800, 0); lpf.frequency.linearRampToValueAtTime(5200, BUILD);
  function bellL(t, m, v) { const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o2.type = 'sine'; o.frequency.value = hz(m); o2.frequency.value = hz(m) * 3.01; const g2 = ctx.createGain(); g2.gain.value = 0.25;
    env(g, t, 0.002, v, 0.6); o.connect(g); o2.connect(g2).connect(g); g.connect(pan(lpf, ((m % 5) - 2) * 0.2)); o.start(t); o2.start(t); o.stop(t + 0.65); o2.stop(t + 0.65); }
  function b808(t, m, len, v = 0.24) { const o = ctx.createOscillator(), g = ctx.createGain(), sh = ctx.createWaveShaper(); const c = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; c[i] = Math.tanh(x * 2.2); } sh.curve = c;
    o.type = 'sine'; o.frequency.setValueAtTime(hz(m) * 2, t); o.frequency.exponentialRampToValueAtTime(hz(m), t + 0.06); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.setValueAtTime(v, t + len * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(sh).connect(g).connect(mus); o.start(t); o.stop(t + len + 0.02); }
  function kick(t, v = 0.55) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.08); env(g, t, 0.002, v, 0.2); o.connect(g).connect(master); o.start(t); o.stop(t + 0.24); }
  const clap = (t, v = 0.13) => { for (let k = 0; k < 3; k++) nz(t + k * 0.012, 0.07 + (k === 2 ? 0.1 : 0), 1600, 'bandpass', v, master, 1.1, 0); };
  const hat = (t, v) => nz(t, 0.02, 9500, 'highpass', v, master, 1, 0.3);
  function pad(t, notes, len, v) { notes.forEach((m, k) => { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.detune.value = (k - 1) * 10; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 1000;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.4); g.gain.setValueAtTime(v, t + len - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + len + 0.2); o.connect(f).connect(g).connect(pan(mus, (k - 1) * 0.4)); o.start(t); o.stop(t + len + 0.25); }); }
  // Bbm – Gb – Db – Ab (bright minor trap-pop)
  const PRG = [[46, [65, 68, 73]], [42, [66, 70, 73]], [49, [65, 68, 73]], [44, [63, 68, 72]]];
  const LEAD = [77, 80, 82, 80, 77, 75, 73, 75];
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = PRG[k % 4];
      if (o.pad) pad(t0, ch, Math.min(BAR, b - t0), o.pad);
      for (let s = 0; s < 16; s++) { const tt = t0 + s * S16; if (tt >= b - 0.02) break;
        if (o.drums) { if (s === 0 || s === 11) kick(tt); if (s === 8) clap(tt);
          const roll = (k % 2 === 1 && s >= 12); if (roll) { for (let r2 = 0; r2 < 3; r2++) hat(tt + r2 * S16 / 3, 0.02); } else if (s % 2 === 0) hat(tt, s % 4 === 0 ? 0.03 : 0.018); }
        if (o.bass && (s === 0 || s === 11)) b808(tt, r - 12, S16 * (s === 0 ? 10 : 5), o.bass);
        if (o.lead && s % 2 === 0) bellL(tt, LEAD[(s / 2 + k * 3) % 8], o.lead);
      }
    }
  }
  section(0, PROB, { pad: 0.006, drums: true, bass: 0.2 });                     // DM chaos: driving
  section(PROB, BUILD, { pad: 0.007, lead: 0.02 });                              // questions: drums out, bells
  kick(BUILD, 0.9); nz(BUILD, 1.0, 260, 'lowpass', 0.2, master, 0.7);
  section(BUILD, OUT, { pad: 0.005, drums: true, bass: 0.22, lead: 0.022 });     // website builds: full beat
  section(OUT, END, { pad: 0.007, drums: true, bass: 0.22, lead: 0.026 });
  pad(END, [65, 68, 73, 77], DUR - END, 0.008); b808(END, 34, 1.8, 0.26);

