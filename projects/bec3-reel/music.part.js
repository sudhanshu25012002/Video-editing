  // ---------- Ep3 score: warm "fintech house" — EP stabs, shuffled hats, soft clap; tense break for the failure ----------
  const { TITLE, LAB, FAIL, TLINE, FOLLOW, END } = P;
  mus.gain.value = 1.0;
  const B = 60 / 118, S16 = B / 4, BAR = 4 * B;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2; lp.connect(mus);
  lp.frequency.setValueAtTime(900, 0); lp.frequency.linearRampToValueAtTime(2600, TITLE + 1); lp.frequency.setValueAtTime(3200, LAB);
  lp.frequency.setValueAtTime(3200, FAIL); lp.frequency.linearRampToValueAtTime(700, FAIL + 1.2); lp.frequency.setValueAtTime(900, TLINE); lp.frequency.linearRampToValueAtTime(3400, TLINE + 3);
  function ep(t, m, len, v) { // FM electric-piano note
    const c = ctx.createOscillator(), md = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain(); c.type = 'sine'; c.frequency.value = hz(m); md.frequency.value = hz(m) * 2;
    mg.gain.setValueAtTime(hz(m) * 1.6, t); mg.gain.exponentialRampToValueAtTime(hz(m) * 0.1, t + 0.4); md.connect(mg).connect(c.frequency);
    env(g, t, 0.004, v, len); c.connect(g).connect(pan(lp, ((m % 5) - 2) * 0.15)); c.start(t); md.start(t); c.stop(t + len + 0.05); md.stop(t + len + 0.05); }
  function sub(t, m, len, v = 0.22) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.015); g.gain.setValueAtTime(v, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(mus); o.start(t); o.stop(t + len + 0.02); }
  function kick(t, v = 0.65) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.1); env(g, t, 0.002, v, 0.26); o.connect(g).connect(master); o.start(t); o.stop(t + 0.3); }
  const hat = (t, v, open) => nz(t, open ? 0.12 : 0.03, 8500, 'highpass', v, master, 1, 0.2);
  const clap = (t, v = 0.11) => { for (let k = 0; k < 3; k++) nz(t + k * 0.011, 0.05 + (k === 2 ? 0.08 : 0), 1500, 'bandpass', v, master, 1.2, -0.1); };
  function pad(t, notes, len, v) { notes.forEach((m, k) => { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.detune.value = (k - 1) * 8; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = 900;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.5); g.gain.setValueAtTime(v, t + len - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + len + 0.2); o.connect(f).connect(g).connect(pan(mus, (k - 1) * 0.45)); o.start(t); o.stop(t + len + 0.25); }); }
  // A minor: Am9 – Fmaj7 – C – G6
  const PRG = [[45, [60, 64, 67, 71]], [41, [60, 64, 65, 69]], [48, [60, 64, 67, 72]], [43, [59, 62, 64, 67]]];
  const STAB = [0, 3, 6, 10, 12];       // syncopated stab positions (16ths)
  function section(a, b, o) {
    for (let k = 0; a + k * BAR < b - 0.05; k++) {
      const t0 = a + k * BAR, [r, ch] = PRG[k % 4];
      if (o.pad) pad(t0, ch.slice(0, 3), Math.min(BAR, b - t0), o.pad);
      for (let s = 0; s < 16; s++) { const sw = s % 2 ? S16 * 0.16 : 0, tt = t0 + s * S16 + sw; if (tt >= b - 0.02) break;
        if (o.ep && STAB.includes(s)) ch.forEach((m, i) => ep(tt + i * 0.006, m, s === 0 ? 0.5 : 0.22, o.ep));
        if (o.sub && (s === 0 || s === 7 || s === 10)) sub(tt, r - 12, S16 * (s === 0 ? 5 : 3));
        if (o.drums) { if (s % 4 === 0) kick(tt); if (s === 4 || s === 12) clap(tt); hat(tt, s % 4 === 2 ? 0.035 : 0.014, s % 8 === 6); }
        if (o.tick && s % 4 === 0) nz(tt, 0.02, 4200, 'bandpass', 0.05, master, 6, 0.3);
      }
    }
  }
  section(0, TITLE, { ep: 0.018, sub: true, pad: 0.004 });
  kick(TITLE + 1.2, 1.0); nz(TITLE + 1.2, 1.2, 180, 'lowpass', 0.25, master, 0.7);            // hit on the series title
  section(TITLE + 1.2, LAB, { ep: 0.02, sub: true, pad: 0.005 });
  section(LAB, FAIL, { ep: 0.02, sub: true, drums: true });                                    // the explanation: steady groove
  // tension: drums out, low drone + clock ticks while the update is stuck
  section(FAIL, TLINE, { tick: true, pad: 0.006 });
  { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = hz(33); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 220;
    g.gain.setValueAtTime(0.0001, FAIL); g.gain.linearRampToValueAtTime(0.06, FAIL + 1.5); g.gain.linearRampToValueAtTime(0.0001, TLINE + 0.3); o.connect(f).connect(g).connect(mus); o.start(FAIL); o.stop(TLINE + 0.4); }
  section(TLINE, FOLLOW, { ep: 0.02, sub: true, pad: 0.005, drums: true });                    // resolve
  section(FOLLOW, END, { ep: 0.022, sub: true, drums: true, pad: 0.004 });
  pad(END, [57, 60, 64, 71], DUR - END, 0.008); sub(END, 33, 1.8); kick(END, 0.9);

