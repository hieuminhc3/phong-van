"""
Tổng hợp bản phối nhạc nền ngũ cung võ hiệp 4 tâm trạng (audio/bgm_edit.wav)
và hiệu ứng âm thanh đúng mốc hành động/chuyển cảnh (audio/sfx_edit.wav)
khớp chính xác với bản dựng (48kHz, 16-bit stereo) theo kich-ban/ban-dung/timeline.json.
100% âm thanh tự tổng hợp (không lo bản quyền YouTube).
"""
import json
import math
import os
import wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000

with open(os.path.join(ROOT, "kich-ban","ban-dung", "timeline.json"), encoding="utf-8") as f:
    tl = json.load(f)

total_sec = float(tl["total_duration_sec"])
N = int(round(total_sec * SR))

# Map each scene ID to one of 4 mood palettes (warm, mystic, action, somber)
MOOD_MAP = {
    "S01": "mystic", "S02": "mystic", "S03": "warm", "S04": "warm", "S05": "warm",
    "S06": "warm", "S07": "action", "S08": "mystic", "S09": "warm",
    "S10": "action", "S11": "action", "S12": "warm", "S13": "warm", "S14": "warm", "S15": "warm",
    "S16": "somber", "S17": "somber", "S18": "somber", "S19": "action", "S20": "somber", "S21": "warm", "S22": "somber",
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

    if sid in {"S17","S22","S29","S30","S44"}: step_s *= 2.6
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

    # Fade under pauses and the cliff fall. Ramp both edges to prevent clicks.
    for first,last in {"S02":[(12.6,18)],"S17":[(18,19.58)],"S19":[(23.64,24.82)],
                       "S22":[(5.62,6.65),(11.1,12.4)],"S29":[(17.8,21.36)],
                       "S40":[(16.85,18.55)],"S44":[(25.21,26.78)]}.get(sid,[]):
        fade *= np.interp(t,[first-.25,first,last,last+.4],[1,0,0,1])
    bgm_l[i0:i1] = seg_l*fade
    bgm_r[i0:i1] = seg_r*fade

write_wav_stereo(os.path.join(ROOT,"audio","bgm_edit.wav"),bgm_l,bgm_r)
del bgm_l,bgm_r
sfx_l=np.zeros(N,dtype=np.float32)
sfx_r=np.zeros_like(sfx_l)
def sound(sec,sig,pan=0):
    pos=round(sec*SR)
    sfx_l[pos:pos+len(sig)]+=sig*(1-pan)
    sfx_r[pos:pos+len(sig)]+=sig*(1+pan)

import re
from pathlib import Path
for scene in tl["scenes"]:
    sid=scene["id"]
    offset=scene["start_sec"]
    html=(Path(ROOT)/"video"/"compositions"/(sid+".html")).read_text(encoding="utf8")
    sp=json.loads(re.search(r'const spec = (.+);',html)[1])
    assert abs(sp["duration"]-scene["duration_sec"])<.002
    for at in sp["shakeAt"]:
        sound(offset+at,synth_impact(.48,105 if sid in ("S17","S22") else 143,38,.23 if sid in ("S17","S22","S40") else .31))
    quiet=sid in ("S17","S22","S40")
    for k,fx in enumerate(sp["film"]):
        start=offset+fx["t"]
        dur=fx["end"]-fx["t"]
        pan=.29*(fx["x"]/960-1)
        kind=fx["kind"]
        if "contact" in fx:
            # Follow the projectile across the stereo field, thinning the sound on tragic beats.
            if k and "contact" in sp["film"][k-1] and abs(sp["film"][k-1]["contact"]-fx["contact"])<.05: continue
            sweep=synth_whoosh(dur,.15 if quiet else .27)
            u=np.arange(sweep.size)/sweep.size
            if kind in ("arc","ray"):
                sec=u*dur
                sweep+=.019*np.sin(2*np.pi*(1030*sec-340*sec*u))*np.sin(np.pi*u)**3
            sound(start,sweep,np.linspace(pan,.34*(fx["tx"]/960-1),sweep.size))
        elif kind=="burst" and not quiet:
            if all(abs(fx["t"]-s)>.1 for s in sp["shakeAt"]):
                sound(start,synth_impact(.39,107,47,.127),pan)
            if fx["c"] in ("gold","ice","wind"):
                sec=np.arange(round(.56*SR))/SR
                chime=sum(np.sin(2*np.pi*f*sec) for f in (919,1381,1891))
                sound(start,.028*chime*np.minimum(1,sec/.009)*np.exp(-sec*9)*np.minimum(1,(.56-sec)/.06),pan)
        elif kind in ("vortex","rift","swords","seal","freeze"):
            sec=np.arange(int(dur*SR))/SR
            pitch={"vortex":81,"rift":59,"swords":297,"seal":119,"freeze":467}[kind]
            charge=np.sin(2*np.pi*pitch*(sec+.091*sec**2/dur))
            sound(start,.022*charge*np.sin(np.pi*sec/dur)**2+synth_whoosh(dur,.105),pan)
    if sp.get("outgoing") in ("wind","storm","blood","ink") and sid!="S47":
        sound(offset+sp["duration"]-.173,synth_whoosh(.4,.124))
    if sid in ("S29","S44"):
        sound(offset+(16.16 if sid=="S29" else 23.48),synth_whoosh(4.2,.18))
    if sid=="S43":
        for at in (25.8,27.65,28.71,29.22,29.55,29.73):
            sound(offset+at,synth_pluck(710,.13,.054))
    if sid=="S02":sound(offset+12.88,synth_impact(.41,102,41,.23))
for a in tl["acts"][1:]:
    sound(a["start_sec"]-.1,synth_whoosh(.29,.18))
write_wav_stereo(os.path.join(ROOT,"audio","sfx_edit.wav"),sfx_l,sfx_r)
