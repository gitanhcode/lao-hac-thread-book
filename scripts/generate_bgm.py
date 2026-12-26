"""
Generate a warm, royalty-free acoustic / felt-piano + gentle pad background score
matched to the emotional progression and exact scene timings of Lão Hạc.
Pure Python standard library (zero external licensing or dependencies).
"""

import json
import math
import random
import struct
import wave
from pathlib import Path

SR = 44100
ROOT = Path("/home/antigravity/lao-hac-video")
TIMINGS_PATH = ROOT / "src" / "data" / "timings.json"
OUT_BGM = ROOT / "public" / "bgm.wav"


def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def add_felt_note(buf_l, buf_r, start_s: float, midi: int, dur_s: float, vel: float = 0.25, pan: float = 0.0):
    freq = midi_to_hz(midi)
    n0 = int(start_s * SR)
    total = int((dur_s + 2.2) * SR)
    n_len = len(buf_l)
    if n0 >= n_len:
        return
    n_end = min(n0 + total, n_len)
    gl = math.sqrt(0.5 * (1.0 - pan))
    gr = math.sqrt(0.5 * (1.0 + pan))
    attack_s = 0.018
    tau = max(dur_s * 0.85, 0.7)
    for i in range(n0, n_end):
        t = (i - n0) / SR
        if t < attack_s:
            env = (t / attack_s) ** 0.7
        else:
            env = math.exp(-(t - attack_s) / tau)
        # Soft felt piano timbre: warm fundamental + gentle 2nd & subtle 3rd harmonic
        w1 = math.sin(2.0 * math.pi * freq * t)
        w2 = 0.24 * math.sin(2.0 * math.pi * freq * 2.0 * t) * math.exp(-t * 1.4)
        w3 = 0.06 * math.sin(2.0 * math.pi * freq * 3.0 * t) * math.exp(-t * 2.8)
        # Subtle wood/felt warmth slight pitch detune shimmer
        ws = 0.08 * math.sin(2.0 * math.pi * (freq * 1.0018) * t) * math.exp(-t * 0.8)
        val = (w1 + w2 + w3 + ws) * env * vel
        buf_l[i] += val * gl
        buf_r[i] += val * gr


def add_pad_chord(buf_l, buf_r, start_s: float, midis: list[int], dur_s: float, vel: float = 0.04):
    n0 = int(start_s * SR)
    fade_in = min(1.8, dur_s * 0.35)
    fade_out = min(2.4, dur_s * 0.45)
    n_end = min(int((start_s + dur_s) * SR), len(buf_l))
    if n0 >= len(buf_l):
        return
    freqs = [midi_to_hz(m) for m in midis]
    for i in range(n0, n_end):
        t = (i - n0) / SR
        if t < fade_in:
            env = 0.5 * (1.0 - math.cos(math.pi * t / fade_in))
        elif t > dur_s - fade_out:
            rem = max(0.0, dur_s - t)
            env = 0.5 * (1.0 - math.cos(math.pi * rem / fade_out))
        else:
            env = 1.0
        l_sum = 0.0
        r_sum = 0.0
        for idx, f in enumerate(freqs):
            det = 0.0022 if idx % 2 == 0 else -0.0022
            s1 = math.sin(2.0 * math.pi * f * t)
            s2 = 0.35 * math.sin(2.0 * math.pi * f * (1.0 + det) * t)
            if idx % 2 == 0:
                l_sum += s1 * 0.65 + s2 * 0.35
                r_sum += s1 * 0.35 + s2 * 0.65
            else:
                l_sum += s1 * 0.35 + s2 * 0.65
                r_sum += s1 * 0.65 + s2 * 0.35
        scale = (env * vel) / max(len(freqs), 1)
        buf_l[i] += l_sum * scale
        buf_r[i] += r_sum * scale


def add_page_rustle(buf_l, buf_r, start_s: float, dur_s: float = 0.32, vol: float = 0.025):
    """Subtle handmade paper page-turn whisper right at scene transitions."""
    rng = random.Random(int(start_s * 100))
    n0 = int(start_s * SR)
    n1 = min(int((start_s + dur_s) * SR), len(buf_l))
    prev = 0.0
    for i in range(n0, n1):
        t = (i - n0) / SR
        u = t / dur_s
        env = math.sin(math.pi * u) ** 1.6
        # Band-limited soft noise
        white = rng.uniform(-1.0, 1.0)
        lp = 0.88 * prev + 0.12 * white
        bp = white * 0.15 + lp * 0.85
        prev = lp
        s = bp * env * vol
        pan = -0.35 + 0.7 * u
        buf_l[i] += s * (1.0 - pan) * 0.6
        buf_r[i] += s * (1.0 + pan) * 0.6


def apply_simple_reverb(buf_l, buf_r):
    # Subtle multi-tap stereo echo simulating a quiet wooden room
    taps = [(0.11, 0.22), (0.23, 0.16), (0.37, 0.11), (0.53, 0.07)]
    out_l = buf_l[:]
    out_r = buf_r[:]
    n = len(buf_l)
    for delay_s, gain in taps:
        d = int(delay_s * SR)
        for i in range(d, n):
            out_l[i] += buf_r[i - d] * gain
            out_r[i] += buf_l[i - d] * gain
    return out_l, out_r


def main():
    timings = json.loads(TIMINGS_PATH.read_text(encoding="utf-8"))
    total_s = timings["totalDurationS"] + 0.5
    n_samples = int(total_s * SR)
    buf_l = [0.0] * n_samples
    buf_r = [0.0] * n_samples

    scenes = timings["scenes"]
    s_autumn_end = scenes[2]["endMs"] / 1000.0
    s_tragedy_end = scenes[5]["endMs"] / 1000.0

    # Gentle progressions (MIDI notes)
    # Autumn (nostalgic warm A minor / F / C / G)
    autumn_chords = [
        ([57, 64, 69, 72], [69, 72, 76, 72]),  # Am
        ([53, 60, 65, 69], [65, 69, 72, 69]),  # Fmaj
        ([48, 60, 64, 67], [64, 67, 72, 67]),  # C
        ([55, 59, 62, 67], [62, 67, 71, 67]),  # G
    ]
    # Tragedy (somber sparse Dm / Am / F / E7sus4->E)
    tragedy_chords = [
        ([50, 57, 62, 65], [62, 65, 69]),  # Dm
        ([57, 60, 64, 69], [64, 69, 72]),  # Am
        ([53, 57, 60, 65], [60, 65, 69]),  # F
        ([52, 56, 59, 64], [59, 64, 68]),  # E
    ]
    # Night ending (tender wide Am9 / Fmaj7 / C / Am9)
    night_chords = [
        ([57, 64, 67, 71, 72], [71, 72, 76]),  # Am9
        ([53, 60, 64, 69], [64, 69, 72]),      # Fmaj7
        ([57, 64, 69, 71], [72, 76, 71, 69]),  # Amadd9 resolve
    ]

    # Build autumn music
    t = 0.2
    idx = 0
    while t < s_autumn_end:
        chord, arp = autumn_chords[idx % len(autumn_chords)]
        seg = min(4.2, s_autumn_end - t + 1.0)
        add_pad_chord(buf_l, buf_r, t, chord, seg, vel=0.095)
        add_felt_note(buf_l, buf_r, t, chord[0] - 12, 3.8, vel=0.12, pan=-0.2)
        step = 0.85
        for k, note in enumerate(arp):
            nt = t + k * step + (0.04 if k % 2 == 1 else 0.0)
            if nt < s_autumn_end:
                add_felt_note(buf_l, buf_r, nt, note, 2.3, vel=0.14 if k == 0 else 0.10, pan=-0.3 + 0.2 * k)
        # delicate high melody note every other bar
        if idx % 2 == 1 and t + 2.2 < s_autumn_end:
            add_felt_note(buf_l, buf_r, t + 2.1, arp[2] + 12, 2.4, vel=0.055, pan=0.35)
        t += 4.0
        idx += 1

    # Build tragedy music
    t = s_autumn_end
    idx = 0
    while t < s_tragedy_end:
        chord, arp = tragedy_chords[idx % len(tragedy_chords)]
        seg = min(4.8, s_tragedy_end - t + 1.4)
        add_pad_chord(buf_l, buf_r, t, chord, seg, vel=0.105)
        add_felt_note(buf_l, buf_r, t, chord[0] - 12, 4.4, vel=0.13, pan=-0.1)
        for k, note in enumerate(arp):
            nt = t + k * 1.15
            if nt < s_tragedy_end:
                add_felt_note(buf_l, buf_r, nt, note, 2.8, vel=0.105 if k == 0 else 0.085, pan=-0.25 + 0.25 * k)
        t += 4.6
        idx += 1

    # Build night ending music
    t = s_tragedy_end
    idx = 0
    while t < total_s - 0.8:
        chord, arp = night_chords[min(idx, len(night_chords) - 1)]
        seg = min(4.5, total_s - t)
        add_pad_chord(buf_l, buf_r, t, chord, seg, vel=0.095)
        add_felt_note(buf_l, buf_r, t, chord[0] - 12, 4.2, vel=0.11, pan=0.0)
        for k, note in enumerate(arp):
            nt = t + k * 0.95
            if nt < total_s - 1.2:
                add_felt_note(buf_l, buf_r, nt, note, 3.0, vel=0.095, pan=-0.3 + 0.22 * k)
        t += 4.2
        idx += 1

    # Subtle page turn rustles at transitions between scenes 2..7
    for sc in scenes[1:]:
        add_page_rustle(buf_l, buf_r, max(0.0, sc["startMs"] / 1000.0 - 0.08), dur_s=0.34, vol=0.032)

    # Apply subtle room reverb
    out_l, out_r = apply_simple_reverb(buf_l, buf_r)

    # Master fade-in (1.0s) and fade-out (2.2s) + gentle normalization
    peak = max(max(abs(x) for x in out_l), max(abs(x) for x in out_r), 1e-6)
    target_peak = 0.55
    scale = target_peak / peak
    fade_in_n = int(1.0 * SR)
    fade_out_n = int(2.2 * SR)

    with wave.open(str(OUT_BGM), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for i in range(n_samples):
            env = 1.0
            if i < fade_in_n:
                env = i / fade_in_n
            elif i > n_samples - fade_out_n:
                env = (n_samples - i) / fade_out_n
            l = max(-0.98, min(0.98, out_l[i] * scale * env))
            r = max(-0.98, min(0.98, out_r[i] * scale * env))
            frames.extend(struct.pack("<hh", int(l * 32767), int(r * 32767)))
        wf.writeframes(bytes(frames))

    print(f"Wrote {OUT_BGM} ({total_s:.2f}s, peak={peak:.3f})")


if __name__ == "__main__":
    main()
