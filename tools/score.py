# Original synthwave bed for the CARAVAGGIO trailer: Am - F - C - G at 96 bpm, saw pads, arpeggio, bass, drums.
# Usage: python3 score.py out.wav seconds
import sys
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
dur = float(sys.argv[2]) if len(sys.argv) > 2 else 80
out = sys.argv[1] if len(sys.argv) > 1 else 'score.wav'
bpm = 96; beat = 60 / bpm; bar = beat * 4
n = int(SR * dur); t = np.arange(n) / SR
mix = np.zeros((n, 2))

def note(m): return 440 * 2 ** ((m - 69) / 12)
def saw(f, tt, det=0.0):
    ph = (f * (1 + det)) * tt
    return 2 * (ph - np.floor(ph + 0.5))
def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, btype='low', fs=SR, output='sos'), x)
def env(length, a=0.01, r=0.2):
    e = np.ones(length); ai = int(a * SR); ri = min(int(r * SR), length)
    if ai: e[:ai] = np.linspace(0, 1, ai)
    e[-ri:] *= np.linspace(1, 0, ri)
    return e
def add(sig, start, gain=1.0, pan=0.0):
    i = int(start * SR); j = min(n, i + len(sig))
    if i >= n: return
    s = sig[:j - i] * gain
    mix[i:j, 0] += s * (1 - pan) * 0.5 * 2 ** 0.5 / 1.0
    mix[i:j, 1] += s * (1 + pan) * 0.5 * 2 ** 0.5 / 1.0

chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
roots = [45, 41, 36, 43]
nbars = int(dur / bar) + 1
intro_bars, outro_from = 2, nbars - 2
for b in range(nbars):
    c = chords[b % 4]; st = b * bar; L = int(bar * SR) + int(0.4 * SR); tt = np.arange(L) / SR
    # pad: detuned saws, slow filter swell
    pad = sum(saw(note(m), tt, d) for m in c for d in (-0.004, 0.004)) / 6
    pad = lp(pad, 1400 + 600 * np.sin(b * 0.7)) * env(L, 0.35, 0.5)
    add(pad, st, 0.32)
    if b >= intro_bars:
        # bass: eighth notes on the root
        for k in range(8):
            Lb = int(beat / 2 * SR); tb = np.arange(Lb) / SR
            bs = lp(saw(note(roots[b % 4]), tb) + 0.5 * np.sin(2 * np.pi * note(roots[b % 4] - 12) * tb), 500) * env(Lb, 0.004, 0.08)
            add(bs, st + k * beat / 2, 0.42)
        # arpeggio: sixteenth notes up and down the chord, ping-pong
        arp = c + [c[0] + 12, c[1] + 12]; seq = arp + arp[-2:0:-1]
        for k in range(16):
            La = int(beat / 4 * SR * 0.9); ta = np.arange(La) / SR
            a = lp(saw(note(seq[k % len(seq)] + 12), ta), 3200) * env(La, 0.002, 0.09)
            add(a, st + k * beat / 4, 0.12, pan=0.5 if k % 2 else -0.5)
        # drums: kick on beats, snare on 2 and 4, hats on eighths
        if b < outro_from + 1:
            for k in range(4):
                Lk = int(0.35 * SR); tk = np.arange(Lk) / SR
                kick = np.sin(2 * np.pi * (45 + 90 * np.exp(-tk * 30)) * tk) * np.exp(-tk * 9)
                add(kick, st + k * beat, 0.8)
                if k in (1, 3):
                    Ls = int(0.25 * SR); ts = np.arange(Ls) / SR
                    sn = (np.random.randn(Ls) * 0.6 + np.sin(2 * np.pi * 190 * ts) * 0.4) * np.exp(-ts * 18)
                    add(lp(sn, 6000), st + k * beat, 0.35)
            for k in range(8):
                Lh = int(0.05 * SR); hat = np.random.randn(Lh) * np.exp(-np.arange(Lh) / SR * 80)
                hat = hat - lp(hat, 7000)
                add(hat, st + k * beat / 2, 0.12, pan=0.3)
# simple stereo echo, master fade, normalise
d = int(beat * 0.75 * SR)
mix[d:, 0] += mix[:-d, 1] * 0.25; mix[d:, 1] += mix[:-d, 0] * 0.25
fade = np.ones(n); fi = int(1.5 * SR); fo = int(3.5 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mix *= fade[:, None]
mix = np.tanh(mix * 1.2); mix /= np.max(np.abs(mix)) + 1e-9; mix *= 0.85
import wave
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype('<i2').tobytes())
print('wrote', out, round(dur, 1), 's')
