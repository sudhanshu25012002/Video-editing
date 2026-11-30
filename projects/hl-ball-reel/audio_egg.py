"""Original sound design for the HeliosLabs ball reel (no samples from the reference).
- 0.00-2.10 s: room tone + ball roll on marble (gets louder as it approaches) + soft start tick
- hits on each word cut (2.10, 2.95, 3.80, 4.65, 5.50): bright percussive 'clack + shimmer'
- 5.50-7.60 s: last hit rings out, then quiet room tone so the loop back to the ball is seamless
"""
import numpy as np, wave
SR = 44100; HOOK = 130 / 60; T = HOOK + 5.5; N = int(SR * T); rng = np.random.default_rng(3)
out = np.zeros(N)

def lp(x, a):  # one-pole low-pass
    y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y

def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(x))

# room tone (very quiet, whole clip) — identical at start and end for clean looping
room = bp(rng.standard_normal(N), 60, 900) * 0.006
out += room

# original egg clip audio for the hook (levelled), short fades at both ends
w = wave.open('build/egg.wav'); egg = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
egg = egg[:int(HOOK * SR)]; egg = egg / (np.sqrt((egg ** 2).mean()) + 1e-9) * 0.03
fd = int(0.03 * SR); egg[:fd] *= np.linspace(0, 1, fd); egg[-fd:] *= np.linspace(1, 0, fd)
out[:len(egg)] += egg

# word-cut hit: crisp transient + bright metallic shimmer decaying ~0.6 s
def hit(at, amp=1.0):
    n = int(0.75 * SR); k = np.arange(n) / SR
    clack = bp(rng.standard_normal(n), 1800, 6500) * np.exp(-k * 55) * 0.55
    body = np.sin(2 * np.pi * 180 * k) * np.exp(-k * 28) * 0.35            # small thump for weight
    sh = sum(np.sin(2 * np.pi * f * k + rng.uniform(0, 6)) * w for f, w in [(2310, .30), (2715, .26), (3460, .14), (5180, .08)])
    shimmer = sh * np.exp(-k * 7.5) * 0.32
    air = bp(rng.standard_normal(n), 2000, 4200) * np.exp(-k * 9) * 0.10
    x = (clack + body + shimmer + air) * amp
    a = int(at * SR); out[a:a + n] += x[:N - a]

for at in [HOOK + k * 0.85 for k in range(5)]:
    hit(at)

out = out / np.max(np.abs(out)) * 0.89
pcm = (np.column_stack([out, out]) * 32767).astype(np.int16)
with wave.open('build/audio_egg.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', T)
