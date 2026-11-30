"""Original sound design for the HeliosLabs ball reel (no samples from the reference).
- 0.00-2.10 s: room tone + ball roll on marble (gets louder as it approaches) + soft start tick
- hits on each word cut (2.10, 2.95, 3.80, 4.65, 5.50): bright percussive 'clack + shimmer'
- 5.50-7.60 s: last hit rings out, then quiet room tone so the loop back to the ball is seamless
"""
import numpy as np, wave
SR = 44100; T = 7.6; N = int(SR * T); rng = np.random.default_rng(3)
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

# ball roll: band-limited noise with rotation flutter, swelling as it nears the camera
t = np.arange(int(2.1 * SR)) / SR
s = 0.9 * t + 0.5 * (2 * ((6.05) - 0.9 * 2.1) / 2.1 ** 2) * t ** 2      # same kinematics as hook.html
rev = s / (2 * np.pi * 0.2)                                              # ball revolutions
flutter = 0.75 + 0.25 * np.sin(2 * np.pi * rev)
roll = bp(rng.standard_normal(len(t)), 120, 2600) * flutter
roll += bp(rng.standard_normal(len(t)), 40, 160) * 0.8                   # low rumble through the slab
gain = (0.25 + 0.75 * (t / 2.1) ** 1.6) * 0.09
fade = np.minimum(1, t / 0.05)
out[:len(t)] += roll * gain * fade
# the push: tiny knock at t=0.02
k = np.arange(int(0.08 * SR)) / SR
out[int(0.02 * SR):int(0.02 * SR) + len(k)] += np.sin(2 * np.pi * 900 * k) * np.exp(-k * 90) * 0.12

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

for at in [2.10, 2.95, 3.80, 4.65, 5.50]:
    hit(at)

out = out / np.max(np.abs(out)) * 0.89
pcm = (np.column_stack([out, out]) * 32767).astype(np.int16)
with wave.open('build/audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok', T)
