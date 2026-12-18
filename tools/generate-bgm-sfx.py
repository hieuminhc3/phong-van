"""
Tổng hợp bản phối nhạc nền ngũ cung võ hiệp 4 tâm trạng (audio/bgm_master.wav)
và hiệu ứng âm thanh đúng mốc hành động/chuyển cảnh (audio/sfx_master.wav)
khớp chính xác 1252.3755s (48kHz, 16-bit stereo) theo kich-ban/timeline.json.
100% âm thanh tự tổng hợp (không lo bản quyền YouTube).
"""
import json
import math
import os
import wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000

with open(os.path.join(ROOT, "kich-ban", "timeline.json"), encoding="utf-8") as f:
    tl = json.load(f)

total_sec = float(tl["total_duration_sec"])
N = int(round(total_sec * SR))

# Map each scene ID to one of 4 mood palettes (warm, mystic, action, somber)
MOOD_MAP = {
    "S01": "mystic", "S02": "mystic", "S03": "warm", "S04": "warm", "S05": "warm",
    "S06": "warm", "S07": "action", "S08": "mystic", "S09": "warm",
    "S10": "action", "S11": "action", "S12": "warm", "S13": "warm", "S14": "warm", "S15": "warm",
    "S16": "somber", "S17": "somber", "S18": "warm", "S19": "action", "S20": "somber", "S21": "warm", "S22": "somber",
    "S23": "mystic", "S24": "mystic", "S25": "action", "S26": "somber", "S27": "somber", "S28": "action", "S29": "somber", "S30": "somber",
    "S31": "warm", "S32": "mystic", "S33": "action", "S34": "action", "S35": "warm", "S36": "somber",
    "S37": "somber", "S38": "action", "S39": "somber", "S40": "somber", "S41": "warm",
    "S42": "warm", "S43": "mystic", "S44": "somber",
    "S45": "warm", "S46": "warm", "S47": "warm",
}

# Pentatonic scales (Hz) for wuxia guzheng pluck + soft warm drone pad
SCALES = {
    "warm":   ([293.66, 329.63, 392.00, 440.00, 523.25, 587.33], 146.83, 0.72),  # D major/pentatonic warm
    "mystic": ([220.00, 261.63, 293.66, 329.63, 392.00, 440.00], 110.00, 0.90),  # A minor pentatonic
    "action": ([246.94, 293.66, 329.63, 369.99, 440.00, 493.88], 123.47, 0.42),  # B minor intense
    "somber": ([196.00, 220.00, 261.63, 293.66, 329.63, 392.00],  98.00, 1.05),  # G low reflective
}

def write_wav_stereo(path, left, right):
    left = np.clip(left, -0.98, 0.98)
    right = np.clip(right, -0.98, 0.98)
    interleaved = np.empty(left.size * 2, dtype=np.int16)
    interleaved[0::2] = (left * 32767.0).astype(np.int16)
    interleaved[1::2] = (right * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())
    print(f"Wrote {path} ({left.size / SR:.2f}s)")


def synth_pluck(freq, dur_s, amp=0.14):
    n = int(dur_s * SR)
    t = np.arange(n, dtype=np.float32) / SR
    env = np.exp(-t * 3.8) * np.minimum(1.0, t / 0.008)
    sig = (
        0.65 * np.sin(2 * np.pi * freq * t)
        + 0.25 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 6.5)
        + 0.10 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-t * 9.0)
    )
    return sig * env * amp


def synth_impact(dur_s=0.45, f0=115.0, f1=34.0, amp=0.55):
    n = int(dur_s * SR)
    t = np.arange(n, dtype=np.float32) / SR
    freqs = f0 * (f1 / f0) ** (t / dur_s)
    phase = 2 * np.pi * np.cumsum(freqs) / SR
    env = np.exp(-t * 8.5) * np.minimum(1.0, t / 0.004)
    rng = np.random.default_rng(1337)
    noise = rng.normal(0, 0.12, n).astype(np.float32) * np.exp(-t * 18.0)
    return (np.sin(phase) * env + noise) * amp


def synth_whoosh(dur_s=0.28, amp=0.20):
    n = int(dur_s * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(909)
    raw = rng.normal(0, 1.0, n).astype(np.float32)
    # Simple moving-average lowpass for soft paper/wind whoosh
    kernel = np.ones(48, dtype=np.float32) / 48.0
    smooth = np.convolve(raw, kernel, mode="same")
    env = np.sin(np.pi * t / dur_s) ** 1.6
    return smooth * env * amp


# 1. Build BGM master (4-mood pentatonic pad + gentle guzheng melody + dramatic silence drops)
bgm_l = np.zeros(N, dtype=np.float32)
bgm_r = np.zeros(N, dtype=np.float32)

# Pre-bake short pluck cache per mood
rng = np.random.default_rng(2026)

for scene in tl["scenes"]:
    sid = scene["id"]
    mood = MOOD_MAP.get(sid, "warm")
    notes, drone_f, step_s = SCALES[mood]
    i0 = int(round(scene["start_sec"] * SR))
    i1 = min(N, int(round(scene["end_sec"] * SR)))
    seg_len = i1 - i0
    if seg_len <= 0:
        continue

    t = np.arange(seg_len, dtype=np.float32) / SR
    # Soft warm drone pad with fade in/out
    fade = np.ones(seg_len, dtype=np.float32)
    f_n = min(int(0.8 * SR), seg_len // 3)
    if f_n > 0:
        fade[:f_n] = np.linspace(0, 1, f_n)
        fade[-f_n:] = np.linspace(1, 0, f_n)

    pad = (
        0.09 * np.sin(2 * np.pi * drone_f * t)
        + 0.05 * np.sin(2 * np.pi * (drone_f * 1.5) * t)
        + 0.025 * np.sin(2 * np.pi * (drone_f * 2.0) * t)
    ) * fade

    seg_l = pad.copy()
    seg_r = pad.copy()

    # Gentle guzheng plucks
    cur = 0.25
    pat_idx = 0
    pattern = [0, 2, 3, 5, 3, 2, 1, 4]
    while cur < (seg_len / SR) - 0.6:
        nf = notes[pattern[pat_idx % len(pattern)]]
        pl = synth_pluck(nf, min(1.3, step_s * 1.7), amp=0.12 if mood != "action" else 0.15)
        pos = int(cur * SR)
        end = min(seg_len, pos + pl.size)
        pan = 0.38 if (pat_idx % 2 == 0) else 0.62
        seg_l[pos:end] += pl[:end - pos] * (1.0 - pan * 0.35)
        seg_r[pos:end] += pl[:end - pos] * (0.65 + pan * 0.35)
        # Soft pulse drum on action scenes
        if mood == "action" and (pat_idx % 2 == 0):
            dr = synth_impact(0.22, 96.0, 42.0, amp=0.18)
            dend = min(seg_len, pos + dr.size)
            seg_l[pos:dend] += dr[:dend - pos]
            seg_r[pos:dend] += dr[:dend - pos]
        cur += step_s * (1.0 if (pat_idx % 4 != 3) else 1.5)
        pat_idx += 1

    # Hard dramatic silence cut for Hook punchline S02 (last 3.5s) and S19 ("Hung Ba thua")
    if sid == "S02":
        cut = int(12.6 * SR)
        if cut < seg_len:
            seg_l[cut:] *= 0.0
            seg_r[cut:] *= 0.0

    bgm_l[i0:i1] += seg_l
    bgm_r[i0:i1] += seg_r

write_wav_stereo(os.path.join(ROOT, "audio", "bgm_master.wav"), bgm_l, bgm_r)

# 2. Build SFX master (impacts at exact shakeAt offsets + subtle transition whoosh between acts)
sfx_l = np.zeros(N, dtype=np.float32)
sfx_r = np.zeros(N, dtype=np.float32)

SHAKE_EVENTS = {
    "S02": [12.9],
    "S04": [9.75],
    "S07": [10.8],
    "S10": [9.45],
    "S11": [3.8, 4.3],
    "S17": [12.95],
    "S19": [11.3, 21.7],
    "S22": [5.15],
    "S24": [12.3],
    "S25": [10.4, 11.5],
    "S28": [3.3, 9.1],
    "S29": [12.5],
    "S33": [7.2, 10.5],
    "S34": [2.3, 10.2],
    "S38": [9.3, 14.8],
    "S40": [14.8],
    "S41": [4.2],
    "S43": [27.8],
}

scene_map = {s["id"]: s for s in tl["scenes"]}
imp = synth_impact(0.42, 128.0, 36.0, amp=0.52)
whoosh = synth_whoosh(0.28, amp=0.22)

for sid, offsets in SHAKE_EVENTS.items():
    st = scene_map[sid]["start_sec"]
    for off in offsets:
        pos = int(round((st + off) * SR))
        end = min(N, pos + imp.size)
        if 0 <= pos < N:
            sfx_l[pos:end] += imp[:end - pos]
            sfx_r[pos:end] += imp[:end - pos]

# Soft act transition whoosh at start of Acts 1..8
for act in tl["acts"]:
    if act["id"] == 0:
        continue
    pos = max(0, int(round((act["start_sec"] - 0.1) * SR)))
    end = min(N, pos + whoosh.size)
    sfx_l[pos:end] += whoosh[:end - pos]
    sfx_r[pos:end] += whoosh[:end - pos]

write_wav_stereo(os.path.join(ROOT, "audio", "sfx_master.wav"), sfx_l, sfx_r)
