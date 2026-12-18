"""
Vẽ 13 nền bối cảnh 2D kiếm hiệp storybook chuẩn 2560x1440 (RGB 8-bit, không alpha)
đồng bộ nét nâu mực ấm #3A2418 và bố cục sân khấu (chân trời ~62%, 38% đáy trống phẳng)
cùng mẫu chuẩn boi-canh/thien-ha-hoi-san-dien.png.
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 2560, 1440
OUT_DIR = r"d:\Youtube\phong-van\boi-canh"
INK = (58, 36, 24)  # #3A2418 warm dark-brown ink
HORIZON = int(H * 0.62)  # 892 px


def hex_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))


def add_paper_grain(img, strength=4.5, seed=42):
    arr = np.asarray(img, dtype=np.float32)
    rng = np.random.default_rng(seed)
    # Coarse warm paper grain (upscaled 4x so it doesn't spike edge detection)
    gh, gw = H // 4, W // 4
    noise = rng.normal(0, strength, (gh, gw, 1)).astype(np.float32)
    noise_img = Image.fromarray(np.clip(noise[:, :, 0] + 128, 0, 255).astype(np.uint8)).resize((W, H), Image.BILINEAR)
    n = (np.asarray(noise_img, dtype=np.float32) - 128.0)[:, :, None]
    arr = np.clip(arr + n, 0, 255).astype(np.uint8)
    return Image.fromarray(arr, mode="RGB")


def make_sky_ground(sky_top, sky_bot, ground_far, ground_near, horizon=HORIZON):
    y = np.linspace(0, 1, H, dtype=np.float32)[:, None]
    arr = np.zeros((H, W, 3), dtype=np.float32)
    t_sky = np.clip(y[:horizon] / max(1, horizon - 1) * H / horizon, 0, 1)
    # Better explicit ramp
    s_t = np.linspace(0, 1, horizon, dtype=np.float32)[:, None, None]
    g_t = np.linspace(0, 1, H - horizon, dtype=np.float32)[:, None, None]
    st = np.array(sky_top, dtype=np.float32)[None, None, :]
    sb = np.array(sky_bot, dtype=np.float32)[None, None, :]
    gf = np.array(ground_far, dtype=np.float32)[None, None, :]
    gn = np.array(ground_near, dtype=np.float32)[None, None, :]
    arr[:horizon] = st * (1 - s_t) + sb * s_t
    arr[horizon:] = gf * (1 - g_t) + gn * g_t
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGB")


def draw_soft_clouds(draw, clouds, fill, outline=None, width=3):
    for cx, cy, s in clouds:
        pts = [
            (cx - 110*s, cy + 12*s, 70*s, 28*s),
            (cx - 45*s, cy - 18*s, 82*s, 48*s),
            (cx + 35*s, cy - 8*s, 72*s, 38*s),
            (cx + 105*s, cy + 14*s, 58*s, 24*s),
        ]
        if outline:
            for x, y, rx, ry in pts:
                draw.ellipse([x - rx - width, y - ry - width, x + rx + width, y + ry + width], fill=outline)
        for x, y, rx, ry in pts:
            draw.ellipse([x - rx, y - ry, x + rx, y + ry], fill=fill)


def draw_mountain_ridge(draw, base_y, peaks, fill, outline=None, width=4):
    poly = [(0, base_y)]
    for px, py in peaks:
        poly.append((px, py))
    poly.append((W, base_y))
    draw.polygon(poly, fill=fill)
    if outline:
        draw.line(peaks, fill=outline, width=width, joint="curve")


def draw_perspective_tiles(draw, horizon, line_col, count_h=7, count_v=11, width=2):
    # Very gentle perspective floor lines (kept subtle so ground edge ratio stays < 3%)
    cx = W // 2
    for i in range(1, count_h + 1):
        t = (i / count_h) ** 1.65
        y = int(horizon + t * (H - horizon))
        draw.line([(0, y), (W, y)], fill=line_col, width=width)
    for j in range(-count_v // 2, count_v // 2 + 1):
        x0 = cx + j * 140
        x1 = cx + j * 420
        draw.line([(x0, horizon), (x1, H)], fill=line_col, width=width)
    draw.line([(0, horizon), (W, horizon)], fill=line_col, width=width + 2)


def draw_pagoda_hall(draw, cx, base_y, scale=1.0, roof_col=(72, 118, 112), wall_col=(204, 152, 128), trim_col=(142, 66, 54), ink=INK):
    s = scale
    # Platform
    pw, ph = int(260 * s), int(26 * s)
    draw.rectangle([cx - pw, base_y - ph, cx + pw, base_y], fill=(214, 198, 170), outline=ink, width=3)
    # Lower hall body
    bw, bh = int(190 * s), int(86 * s)
    y1 = base_y - ph
    draw.rectangle([cx - bw, y1 - bh, cx + bw, y1], fill=wall_col, outline=ink, width=3)
    # Pillars
    for k in range(-3, 4):
        px = cx + int(k * 52 * s)
        draw.rectangle([px - int(6*s), y1 - bh, px + int(6*s), y1], fill=trim_col, outline=ink, width=2)
    # Lower tiered curved roof
    r1y = y1 - bh
    roof1 = [
        (cx - int(250*s), r1y + int(6*s)),
        (cx - int(195*s), r1y - int(46*s)),
        (cx + int(195*s), r1y - int(46*s)),
        (cx + int(250*s), r1y + int(6*s)),
    ]
    draw.polygon(roof1, fill=roof_col, outline=ink)
    draw.line(roof1 + [roof1[0]], fill=ink, width=4)
    # Upper hall + roof
    uw, uh = int(130 * s), int(56 * s)
    y2 = r1y - int(46 * s)
    draw.rectangle([cx - uw, y2 - uh, cx + uw, y2], fill=wall_col, outline=ink, width=3)
    r2y = y2 - uh
    roof2 = [
        (cx - int(185*s), r2y + int(8*s)),
        (cx - int(125*s), r2y - int(52*s)),
        (cx + int(125*s), r2y - int(52*s)),
        (cx + int(185*s), r2y + int(8*s)),
    ]
    draw.polygon(roof2, fill=roof_col, outline=ink)
    draw.line(roof2 + [roof2[0]], fill=ink, width=4)
    # Ridge ornament
    draw.line([(cx - int(125*s), r2y - int(52*s)), (cx + int(125*s), r2y - int(52*s))], fill=ink, width=6)


def draw_side_pine_wing(draw, side, trunk_col, needle_col, snow_col=None, ink=INK):
    # Outer 14% framing wing only!
    sgn = 1 if side == "left" else -1
    edge_x = 0 if side == "left" else W
    # Rock base at outer edge
    rock = [
        (edge_x, H),
        (edge_x, HORIZON - 40),
        (edge_x + sgn * 240, HORIZON + 80),
        (edge_x + sgn * 290, H),
    ]
    draw.polygon(rock, fill=(138, 126, 114), outline=ink)
    draw.line(rock, fill=ink, width=5)
    # Gnarled trunk
    t0 = (edge_x + sgn * 80, HORIZON + 100)
    t1 = (edge_x + sgn * 140, 260)
    t2 = (edge_x + sgn * 310, 170)
    draw.line([t0, t1, t2], fill=ink, width=42)
    draw.line([t0, t1, t2], fill=trunk_col, width=30)
    # Branch clusters
    clusters = [
        (edge_x + sgn * 150, 190, 170, 62),
        (edge_x + sgn * 290, 240, 130, 50),
        (edge_x + sgn * 110, 340, 140, 54),
        (edge_x + sgn * 230, 410, 105, 42),
    ]
    for cx, cy, rx, ry in clusters:
        draw.ellipse([cx - rx - 5, cy - ry - 5, cx + rx + 5, cy + ry + 5], fill=ink)
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=needle_col)
        if snow_col:
            draw.chord([cx - rx + 6, cy - ry + 4, cx + rx - 6, cy + ry * 0.4], 180, 360, fill=snow_col)


def draw_side_bamboo_wing(draw, side, stalk_col=(104, 142, 92), leaf_col=(124, 166, 104), ink=INK):
    sgn = 1 if side == "left" else -1
    edge_x = 0 if side == "left" else W
    xs = [edge_x + sgn * dx for dx in (55, 135, 225, 295)]
    for idx, bx in enumerate(xs):
        w = 24 - idx * 3
        lean = sgn * (idx % 2 * 18 - 8)
        draw.line([(bx, H), (bx + lean, 0)], fill=ink, width=w + 8)
        draw.line([(bx, H), (bx + lean, 0)], fill=stalk_col, width=w)
        for seg_y in range(140, H, 190):
            t = 1 - seg_y / H
            sx = bx + lean * t
            draw.line([(sx - w * 0.7, seg_y), (sx + w * 0.7, seg_y)], fill=ink, width=4)
    # Soft leafy canopies near top
    for cx, cy, rx, ry in [
        (edge_x + sgn * 120, 140, 190, 75),
        (edge_x + sgn * 260, 220, 150, 58),
        (edge_x + sgn * 140, 320, 150, 55),
    ]:
        draw.ellipse([cx - rx - 4, cy - ry - 4, cx + rx + 4, cy + ry + 4], fill=ink)
        draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=leaf_col)


def draw_side_pillar_wing(draw, side, pillar_col, roof_col, ink=INK):
    sgn = 1 if side == "left" else -1
    edge_x = 0 if side == "left" else W
    # Curved top eave
    eave = [
        (edge_x, 0),
        (edge_x + sgn * 380, 180),
        (edge_x + sgn * 350, 260),
        (edge_x, 190),
    ]
    draw.polygon(eave, fill=roof_col, outline=ink)
    draw.line(eave + [eave[0]], fill=ink, width=6)
    # Vertical pillar
    px = edge_x + sgn * 210
    draw.rectangle([min(px - 36, px + 36), 210, max(px - 36, px + 36), HORIZON + 200], fill=pillar_col, outline=ink, width=5)
    # Stone plinth at outer edge
    plinth = [
        (edge_x, HORIZON + 180),
        (edge_x + sgn * 310, HORIZON + 180),
        (edge_x + sgn * 260, HORIZON + 235),
        (edge_x, HORIZON + 235),
    ]
    draw.polygon(plinth, fill=(176, 188, 198), outline=ink)
    draw.line(plinth + [plinth[0]], fill=ink, width=4)


def save_bg(img, slug, grain=4.0, seed=1):
    out = add_paper_grain(img, strength=grain, seed=seed)
    p = os.path.join(OUT_DIR, f"{slug}.png")
    out.save(p, format="PNG")
    print(f"Wrote {p}")


# 1. thien-ha-hoi-chieu-toi.png — Moody storm-dusk variant derived directly from thien-ha-hoi-san-dien.png
base = Image.open(os.path.join(OUT_DIR, "thien-ha-hoi-san-dien.png")).convert("RGB")
arr = np.asarray(base, dtype=np.float32)
# Cool storm-dusk grading: pull toward muted slate-plum while preserving crisp ink lines
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
y_norm = np.linspace(0, 1, H, dtype=np.float32)[:, None]
sky_mask = np.clip((0.64 - y_norm) * 5.0, 0, 1)
nr = r * (0.48 - 0.08 * sky_mask) + 28 * sky_mask + 14
ng = g * (0.47 - 0.06 * sky_mask) + 32 * sky_mask + 14
nb = b * (0.58 + 0.05 * sky_mask) + 52 * sky_mask + 20
graded = np.stack([nr, ng, nb], axis=-1)
img = Image.fromarray(np.clip(graded, 0, 255).astype(np.uint8), mode="RGB")
# Add soft warm amber lantern glows in the distant center hall windows
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
for lx in (1185, 1240, 1280, 1320, 1375):
    gd.ellipse([lx - 18, 792 - 14, lx + 18, 792 + 14], fill=(248, 186, 86, 135))
glow = glow.filter(ImageFilter.GaussianBlur(10))
img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
img.save(os.path.join(OUT_DIR, "thien-ha-hoi-chieu-toi.png"), format="PNG")
print("Wrote thien-ha-hoi-chieu-toi.png (from anchor)")

# 2. dinh-nui-vo-lam.png
img = make_sky_ground(hex_rgb("#d9e6e2"), hex_rgb("#f7edd7"), hex_rgb("#e5d7ba"), hex_rgb("#dac6a2"))
d = ImageDraw.Draw(img)
draw_soft_clouds(d, [(720, 260, 1.5), (1790, 230, 1.7), (1280, 420, 1.15)], hex_rgb("#fbf6ea"), hex_rgb("#c9c2b2"), 3)
draw_mountain_ridge(d, HORIZON, [(0, 680), (420, 560), (760, 650), (1180, 510), (1560, 610), (2050, 520), (W, 640)], hex_rgb("#b9cac6"))
draw_mountain_ridge(d, HORIZON, [(0, 770), (360, 690), (880, 760), (1300, 640), (1780, 730), (2220, 670), (W, 750)], hex_rgb("#96b0ab"), hex_rgb("#687a76"), 3)
draw_pagoda_hall(d, W // 2, HORIZON - 12, scale=0.45, roof_col=hex_rgb("#5a827d"), wall_col=hex_rgb("#d9b99b"), trim_col=hex_rgb("#9c5243"))
draw_perspective_tiles(d, HORIZON, hex_rgb("#cbb794"), count_h=5, count_v=9, width=2)
draw_side_pine_wing(d, "left", hex_rgb("#7a553d"), hex_rgb("#587a5e"))
draw_side_pine_wing(d, "right", hex_rgb("#7a553d"), hex_rgb("#587a5e"))
save_bg(img, "dinh-nui-vo-lam", grain=4.0, seed=2)

# 3. tuyet-son-quyet-dau.png
img = make_sky_ground(hex_rgb("#c7dce8"), hex_rgb("#edf4f7"), hex_rgb("#e6eef2"), hex_rgb("#d6e3eb"))
d = ImageDraw.Draw(img)
draw_soft_clouds(d, [(780, 240, 1.4), (1720, 280, 1.6)], hex_rgb("#f7fbfe"), hex_rgb("#bdd0dc"), 3)
draw_mountain_ridge(d, HORIZON, [(0, 640), (500, 420), (920, 620), (1320, 380), (1760, 600), (2180, 440), (W, 630)], hex_rgb("#a8c0cf"), hex_rgb("#6e8494"), 3)
draw_mountain_ridge(d, HORIZON, [(0, 740), (420, 560), (840, 720), (1280, 510), (1740, 710), (2140, 580), (W, 730)], hex_rgb("#dce8ef"), hex_rgb("#889fae"), 3)
d.line([(0, HORIZON), (W, HORIZON)], fill=hex_rgb("#a8bcc9"), width=3)
draw_side_pine_wing(d, "left", hex_rgb("#6b5446"), hex_rgb("#4f6d69"), snow_col=hex_rgb("#f2f7fa"))
draw_side_pine_wing(d, "right", hex_rgb("#6b5446"), hex_rgb("#4f6d69"), snow_col=hex_rgb("#f2f7fa"))
save_bg(img, "tuyet-son-quyet-dau", grain=3.5, seed=3)

# 4. ho-truc-an-cu.png
img = make_sky_ground(hex_rgb("#f2d6b3"), hex_rgb("#fae9cd"), hex_rgb("#dec79e"), hex_rgb("#cfb484"))
d = ImageDraw.Draw(img)
# Soft sunset sun disc
d.ellipse([1160, 240, 1400, 480], fill=hex_rgb("#fff1cf"))
draw_mountain_ridge(d, HORIZON - 90, [(0, 670), (650, 560), (1320, 620), (1950, 540), (W, 660)], hex_rgb("#c9b99e"))
# Calm distant lotus pond band above horizon
d.rectangle([0, HORIZON - 95, W, HORIZON], fill=hex_rgb("#9ec2ba"), outline=INK, width=3)
# Humble thatched cottage in distant center
cx, cy = W // 2, HORIZON - 95
d.rectangle([cx - 115, cy - 82, cx + 115, cy], fill=hex_rgb("#d9c2a3"), outline=INK, width=3)
d.rectangle([cx - 26, cy - 58, cx + 26, cy], fill=hex_rgb("#8a6144"), outline=INK, width=3)
roof = [(cx - 160, cy - 76), (cx - 88, cy - 148), (cx + 88, cy - 148), (cx + 160, cy - 76)]
d.polygon(roof, fill=hex_rgb("#b8955e"), outline=INK)
d.line(roof + [roof[0]], fill=INK, width=4)
d.line([(0, HORIZON), (W, HORIZON)], fill=hex_rgb("#b89e74"), width=3)
draw_side_bamboo_wing(d, "left")
draw_side_bamboo_wing(d, "right")
save_bg(img, "ho-truc-an-cu", grain=4.0, seed=4)

# 5. lang-van-quat-hang-da.png
img = make_sky_ground(hex_rgb("#2c2528"), hex_rgb("#463838"), hex_rgb("#524542"), hex_rgb("#433836"))
d = ImageDraw.Draw(img)
# Distant mystic cave archway glow in center
d.ellipse([960, 440, 1600, HORIZON + 20], fill=hex_rgb("#36282a"), outline=INK, width=5)
d.ellipse([1080, 540, 1480, HORIZON + 10], fill=hex_rgb("#6e4736"))
d.ellipse([1160, 620, 1400, HORIZON], fill=hex_rgb("#9c633c"))
# Vaulted cavern framing left/right edges (outer 15%)
left_wall = [(0, 0), (540, 0), (360, 220), (310, 580), (330, H), (0, H)]
right_wall = [(W, 0), (W - 540, 0), (W - 360, 220), (W - 310, 580), (W - 330, H), (W, H)]
d.polygon(left_wall, fill=hex_rgb("#382c2c"), outline=INK)
d.polygon(right_wall, fill=hex_rgb("#382c2c"), outline=INK)
d.line(left_wall, fill=INK, width=6)
d.line(right_wall, fill=INK, width=6)
# Stalactites top ceiling
for sx, sy in [(680, 150), (920, 110), (1640, 120), (1900, 160)]:
    d.polygon([(sx - 55, 0), (sx, sy), (sx + 55, 0)], fill=hex_rgb("#382c2c"), outline=INK)
# Re-paint clean flat floor below HORIZON inside x=340..W-340
d.rectangle([330, HORIZON, W - 330, H], fill=hex_rgb("#4b3f3c"))
d.line([(330, HORIZON), (W - 330, HORIZON)], fill=INK, width=4)
save_bg(img, "lang-van-quat-hang-da", grain=4.5, seed=5)

# 6. vach-nui-bien-may.png
img = make_sky_ground(hex_rgb("#7d8996"), hex_rgb("#cfd6db"), hex_rgb("#9e9a93"), hex_rgb("#8c877f"))
d = ImageDraw.Draw(img)
# Distant misty spires
draw_mountain_ridge(d, HORIZON - 50, [(200, 740), (620, 480), (900, 710), (1320, 560), (1680, 720), (2060, 460), (2360, 740)], hex_rgb("#9aa5b0"))
# Churning cloud sea just above cliff horizon
draw_soft_clouds(d, [(540, 780, 2.2), (1050, 810, 2.5), (1580, 790, 2.4), (2060, 780, 2.1)], hex_rgb("#e9edf0"), hex_rgb("#b3bdc4"), 3)
# Clean flat cliff plateau floor below HORIZON
d.rectangle([0, HORIZON, W, H], fill=hex_rgb("#9c958b"))
d.line([(0, HORIZON), (W, HORIZON)], fill=INK, width=5)
# Windswept pine & cliff rocks strictly on outer edges
draw_side_pine_wing(d, "left", hex_rgb("#5e4b40"), hex_rgb("#4b5e58"))
draw_side_pine_wing(d, "right", hex_rgb("#5e4b40"), hex_rgb("#4b5e58"))
save_bg(img, "vach-nui-bien-may", grain=4.0, seed=6)

# 7. bo-song-ngu-dan.png
img = make_sky_ground(hex_rgb("#cfe3e8"), hex_rgb("#f5efe0"), hex_rgb("#e4d2b0"), hex_rgb("#d6be96"))
d = ImageDraw.Draw(img)
draw_soft_clouds(d, [(820, 230, 1.4), (1760, 260, 1.5)], hex_rgb("#fcfaf2"), hex_rgb("#c8d0cf"), 3)
draw_mountain_ridge(d, HORIZON - 120, [(0, 680), (540, 580), (1240, 640), (1860, 560), (W, 670)], hex_rgb("#b0c4b8"))
# Serene distant river band above horizon
d.rectangle([0, HORIZON - 125, W, HORIZON], fill=hex_rgb("#8ebec2"), outline=INK, width=3)
# Tiny distant moored wooden fishing boat
bx, by = 1480, HORIZON - 55
d.polygon([(bx - 65, by), (bx + 65, by), (bx + 45, by + 20), (bx - 45, by + 20)], fill=hex_rgb("#8a6144"), outline=INK)
d.arc([bx - 30, by - 26, bx + 30, by + 18], 180, 360, fill=INK, width=4)
# Soft willow wings on outer edges
draw_side_bamboo_wing(d, "left", stalk_col=hex_rgb("#7c6248"), leaf_col=hex_rgb("#8db580"))
draw_side_bamboo_wing(d, "right", stalk_col=hex_rgb("#7c6248"), leaf_col=hex_rgb("#8db580"))
d.line([(0, HORIZON), (W, HORIZON)], fill=hex_rgb("#b59c74"), width=3)
save_bg(img, "bo-song-ngu-dan", grain=4.0, seed=7)

# 8. thien-mon-bang-tuyet.png
img = make_sky_ground(hex_rgb("#354e6b"), hex_rgb("#7fa8c4"), hex_rgb("#c7dce8"), hex_rgb("#b0cbd9"))
d = ImageDraw.Draw(img)
# Distant glacial peaks
draw_mountain_ridge(d, HORIZON, [(0, 620), (480, 420), (960, 650), (1600, 640), (2080, 410), (W, 630)], hex_rgb("#6892b0"), hex_rgb("#486982"), 3)
# Distant ice temple gate (Thiên Môn)
draw_pagoda_hall(d, W // 2, HORIZON, scale=0.82, roof_col=hex_rgb("#5e95b8"), wall_col=hex_rgb("#dceef7"), trim_col=hex_rgb("#7ab1d1"))
draw_perspective_tiles(d, HORIZON, hex_rgb("#9ab8c9"), count_h=6, count_v=11, width=2)
draw_side_pillar_wing(d, "left", hex_rgb("#a8d3eb"), hex_rgb("#5e95b8"))
draw_side_pillar_wing(d, "right", hex_rgb("#a8d3eb"), hex_rgb("#5e95b8"))
save_bg(img, "thien-mon-bang-tuyet", grain=3.5, seed=8)

# 9. kiem-phong-nut-troi.png
img = make_sky_ground(hex_rgb("#261c36"), hex_rgb("#5e4a73"), hex_rgb("#4c4957"), hex_rgb("#3c3945"))
d = ImageDraw.Draw(img)
# Subtle glowing lavender sky streaks (for Kiếm Giới rift scene)
d.polygon([(1180, 0), (1320, 0), (1290, 560), (1240, 560)], fill=hex_rgb("#7a6296"))
draw_mountain_ridge(d, HORIZON, [(0, 720), (420, 380), (740, 740), (1050, 460), (1280, 660), (1540, 430), (1860, 740), (2180, 360), (W, 710)], hex_rgb("#383147"), INK, 4)
# Clean flat dark slate peak stage
d.rectangle([0, HORIZON, W, H], fill=hex_rgb("#474452"))
d.line([(0, HORIZON), (W, HORIZON)], fill=INK, width=5)
# Outer jagged crags
d.polygon([(0, 240), (300, 480), (260, H), (0, H)], fill=hex_rgb("#2e2938"), outline=INK)
d.polygon([(W, 240), (W - 300, 480), (W - 260, H), (W, H)], fill=hex_rgb("#2e2938"), outline=INK)
save_bg(img, "kiem-phong-nut-troi", grain=4.0, seed=9)

# 10. ho-luan-khuyen-dem.png
img = make_sky_ground(hex_rgb("#1c2b3a"), hex_rgb("#355066"), hex_rgb("#424b54"), hex_rgb("#363e47"))
d = ImageDraw.Draw(img)
# Pale full moon
d.ellipse([1150, 150, 1410, 410], fill=hex_rgb("#f5edd8"), outline=hex_rgb("#c7bfa8"), width=3)
draw_mountain_ridge(d, HORIZON - 110, [(0, 690), (620, 580), (1280, 640), (1940, 560), (W, 680)], hex_rgb("#263b4d"))
# Midnight blue lake with moon reflection band
d.rectangle([0, HORIZON - 115, W, HORIZON], fill=hex_rgb("#284359"), outline=INK, width=3)
d.ellipse([1120, HORIZON - 85, 1440, HORIZON - 35], fill=hex_rgb("#7d919e"))
d.line([(0, HORIZON), (W, HORIZON)], fill=INK, width=4)
draw_side_bamboo_wing(d, "left", stalk_col=hex_rgb("#222c36"), leaf_col=hex_rgb("#2b3e4a"))
draw_side_bamboo_wing(d, "right", stalk_col=hex_rgb("#222c36"), leaf_col=hex_rgb("#2b3e4a"))
save_bg(img, "ho-luan-khuyen-dem", grain=4.0, seed=10)

# 11. chien-truong-u-toi.png
img = make_sky_ground(hex_rgb("#3d3538"), hex_rgb("#7a5552"), hex_rgb("#5e534f"), hex_rgb("#4d4340"))
d = ImageDraw.Draw(img)
draw_mountain_ridge(d, HORIZON, [(0, 730), (520, 630), (1120, 710), (1680, 620), (2180, 700), (W, 730)], hex_rgb("#4f4142"), hex_rgb("#3a2e30"), 3)
# Tattered blank banners on outer 13% wings
for side in ("left", "right"):
    sgn = 1 if side == "left" else -1
    ex = 0 if side == "left" else W
    px = ex + sgn * 220
    d.line([(px, HORIZON + 160), (px, 240)], fill=INK, width=16)
    flag = [(px, 260), (px + sgn * 130, 310), (px + sgn * 90, 410), (px + sgn * 120, 500), (px, 470)]
    d.polygon(flag, fill=hex_rgb("#782e2e"), outline=INK)
    d.line(flag + [flag[0]], fill=INK, width=4)
d.line([(0, HORIZON), (W, HORIZON)], fill=INK, width=4)
save_bg(img, "chien-truong-u-toi", grain=4.5, seed=11)

# 12. bach-long-khe-thien-lac.png
img = make_sky_ground(hex_rgb("#f7d5b0"), hex_rgb("#fdf2db"), hex_rgb("#dfd8bc"), hex_rgb("#d4caa8"))
d = ImageDraw.Draw(img)
# Warm sunrise glow
d.ellipse([1120, 210, 1440, 530], fill=hex_rgb("#fff5db"))
draw_mountain_ridge(d, HORIZON - 70, [(0, 710), (580, 590), (1280, 650), (1920, 580), (W, 700)], hex_rgb("#c2cfb8"))
# Distant peaceful village rooftops & winding stream above horizon
d.rectangle([0, HORIZON - 75, W, HORIZON], fill=hex_rgb("#b0d1cf"), outline=INK, width=2)
for vx, vy in [(1120, HORIZON - 75), (1280, HORIZON - 75), (1430, HORIZON - 75)]:
    d.rectangle([vx - 46, vy - 44, vx + 46, vy], fill=hex_rgb("#e8d9c0"), outline=INK, width=2)
    d.polygon([(vx - 62, vy - 40), (vx, vy - 78), (vx + 62, vy - 40)], fill=hex_rgb("#8c7a6b"), outline=INK)
# Blossoming white peach tree wings on outer edges
draw_side_pine_wing(d, "left", hex_rgb("#785846"), hex_rgb("#f7e8eb"))
draw_side_pine_wing(d, "right", hex_rgb("#785846"), hex_rgb("#f7e8eb"))
d.line([(0, HORIZON), (W, HORIZON)], fill=hex_rgb("#b8b294"), width=3)
save_bg(img, "bach-long-khe-thien-lac", grain=3.5, seed=12)

# 13. tiem-truyen-van-phong.png
h_floor = int(H * 0.65)
img = make_sky_ground(hex_rgb("#f5eee0"), hex_rgb("#efe5d0"), hex_rgb("#dfc298"), hex_rgb("#d4b282"), horizon=h_floor)
d = ImageDraw.Draw(img)
# Cozy center window looking onto soft blue sky
wx0, wy0, wx1, wy1 = 940, 190, 1620, 620
d.rectangle([wx0, wy0, wx1, wy1], fill=hex_rgb("#d2e8f2"), outline=INK, width=6)
d.line([(1280, wy0), (1280, wy1)], fill=INK, width=5)
d.line([(wx0, 405), (wx1, 405)], fill=INK, width=5)
# Baseboard along back wall
d.rectangle([0, h_floor - 28, W, h_floor], fill=hex_rgb("#b88e5c"), outline=INK, width=4)
# Wooden bookshelves on outer 14% left & right wings (blank colorful spines, no text)
spine_cols = [hex_rgb("#c95a49"), hex_rgb("#4a7c9b"), hex_rgb("#e0a82e"), hex_rgb("#639470"), hex_rgb("#7c5c8a")]
for side in ("left", "right"):
    x0 = 0 if side == "left" else W - 340
    x1 = 340 if side == "left" else W
    d.rectangle([x0, 90, x1, h_floor + 140], fill=hex_rgb("#a87b4c"), outline=INK, width=5)
    for row in range(4):
        ry = 140 + row * 190
        d.rectangle([x0 + 18, ry, x1 - 18, ry + 150], fill=hex_rgb("#7a5534"), outline=INK, width=3)
        for b in range(7):
            bx = x0 + 26 + b * 42
            col = spine_cols[(row * 3 + b) % len(spine_cols)]
            d.rectangle([bx, ry + 26, bx + 36, ry + 146], fill=col, outline=INK, width=2)
# Faint wooden floor planks
for i in range(1, 6):
    y = int(h_floor + (i / 6) * (H - h_floor))
    d.line([(0, y), (W, y)], fill=hex_rgb("#c7a474"), width=2)
save_bg(img, "tiem-truyen-van-phong", grain=3.5, seed=13)
