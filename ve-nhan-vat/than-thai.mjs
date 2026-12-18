import { brush, color, layer } from "./but-ve.mjs";
import { blendPixel, mixRgba, smoothstep } from "../.agents/skills/chibi-character-creator/scripts/chibi-engine.mjs";

const portraits = {
  "nhiep-phong": { iris: ["#182338", "#356483", "#95e6ed"], height: 1.02, angle: -0.13, blush: 0.22 },
  "bo-kinh-van": { iris: ["#0f192e", "#2a5780", "#81d7ff"], height: 0.83, angle: -0.21, blush: 0.1 },
  "hung-ba": { iris: ["#391c20", "#9c4817", "#ffcb50"], height: 0.87, angle: -0.17, blush: 0.15 },
  "khong-tu": { iris: ["#391829", "#9f424a", "#ffae81"], height: 1.13, angle: -0.04, blush: 0.39 },
};

// Cast from the actual fringe, so the forehead shadow follows each tapered lock.
// Keep the round head and its ink perimeter on dau, independent of toc-sung.
function face(ctx, hair, style) {
  const { CHAR_W: w, headCx, headCy, D, colors } = ctx;
  const out = layer(ctx), unit = D / 1000;
  const [red, green, blue] = colors.outline;
  const center = ctx.P.faceOffsetXD * 1000;
  const skinBase = style.skin ? color(style.skin) : colors.skin;
  const skin = style.skin ? skinBase : mixRgba(skinBase, color("#ffdfb7"), 0.35);
  const light = color(style.skinLight || "#fff4df"),
    shade = color(style.skinShade || "#e69072");
  const at = (x, y) => hair[4 * (Math.round(y) * w + Math.round(x)) + 3] / 255;
  for (let y = Math.floor(headCy - D * 0.52); y < headCy + D * 0.52; y++) {
    for (let x = Math.floor(headCx - D * 0.52); x < headCx + D * 0.52; x++) {
      const u = (x - headCx) / unit,
        v = (y - headCy) / unit,
        r = Math.hypot(u, v);
      if (r > 519) continue;
      const i = 4 * (y * w + x);
      blendPixel(out, i, red, green, blue, 1 - smoothstep(516.6, 518.4, r));
      if (r > 501) continue;
      const falloff = Math.hypot(u - center, v + 45);
      let c = mixRgba(skin, light, 0.57 * (1 - smoothstep(45, 440, falloff)));
      c = mixRgba(c, shade, 0.23 * smoothstep(310, 506, r) + 0.32 * smoothstep(484, 496, Math.hypot(u - 38, v + 51)));
      let cast = 0;
      for (let n = 0; n < 9; n++) cast += at(x - (4 + n) * unit, y - (13 + 2.5 * n) * unit) / 9;
      c = mixRgba(c, shade, 0.41 * cast);
      if (v > 0 && v < 245) {
        for (const dir of [-1, 1]) {
          const q = ((u - center - dir * 202) / 114) ** 2 + ((v - 144) / 73) ** 2;
          c = mixRgba(c, [249, 100, 100, 255], style.blush * Math.exp(-q * 1.7));
        }
      }
      blendPixel(out, i, c[0], c[1], c[2], 1 - smoothstep(499, 501, r));
    }
  }
  return out;
}

// Map the iris into the lid opening. The lid crops the pupil and catchlights
// together, including for the narrowed angry and downcast sad expressions.
function irisFill(style, dir, surprise, sad) {
  const [deep, mid, glow] = style.iris.map(color);
  const pupil = color(style.pupil || "#160f1c"),
    rim = color(style.rim || "#271722"),
    sclera = color(style.sclera || "#fff3df");
  return (x, y) => {
    const u = x - dir * 5,
      v = y - (sad ? 9 : 0);
    const r = Math.hypot(u / 70, v / 77);
    if (r > 1) return mixRgba(sclera, deep, 0.24 * (1 - smoothstep(-37, 6, y)));
    const a = smoothstep(-24, 62, v);
    let c = mixRgba(deep, mid, a);
    const crescent = smoothstep(17, 63, v) * (1 - smoothstep(0.77, 0.98, r));
    c = mixRgba(c, glow, crescent);
    const size = surprise ? 0.35 : 0.53;
    c = mixRgba(c, pupil, 1 - smoothstep(size, size + 0.035, Math.hypot(u / 68, (v + 10) / 94)));
    c = mixRgba(c, rim, smoothstep(0.86, 0.96, r));
    c = mixRgba(c, [255, 254, 243, 255], 1 - smoothstep(12, 15, Math.hypot(u + dir * 24, (y + 15) * 1.03)));
    c = mixRgba(c, [255, 251, 228, 255], 1 - smoothstep(5, 7, Math.hypot(u - dir * 36, y - 27)));
    return c;
  };
}

function eyes(ctx, expr, style) {
  const out = layer(ctx),
    { slug } = ctx.cfg;
  const gentle = style.gentle ?? slug === "khong-tu",
    fierce = style.fierce ?? slug === "bo-kinh-van",
    elder = style.elder ?? slug === "hung-ba";
  const yOff = style.eyeYOffset || 0;
  const angry = expr === "gian",
    sad = expr === "buon",
    surprise = expr === "ngac-nhien";
  const laugh = expr === "vui",
    closed = expr === "nham";
  const ink = style.eyeInk || (gentle ? "#3b1925" : "#281722");
  for (const dir of [-1, 1]) {
    const x = ctx.P.faceOffsetXD * 1000 + dir * 157,
      sx = dir * (dir > 0 ? 0.9 : 1);
    if (laugh || closed) {
      const p = brush(ctx, out, x, (elder ? 14 : 36) + yOff, sx, 1);
      if (laugh) {
        p("M-96 32 C-59 -50 22 -67 80 -13 Q98 -2 116 -18 Q105 10 83 9 C22 -27 -33 -26 -96 32", ink);
        p.oval(30, 116, 72, 33, (u, v) => [
          255,
          100,
          105,
          Math.max(0, 86 * (1 - ((u - 30) / 72) ** 2 - ((v - 116) / 33) ** 2)),
        ]);
      } else {
        p("M-99 -13 Q-6 44 79 -12 Q102 -10 121 -25 C89 30 -28 62 -99 -13", ink);
      }
      if (gentle) p("M65 -4 Q97 4 119 -1 Q97 19 65 9", ink);
      continue;
    }
    const angle = angry ? -0.34 : sad ? 0.16 : surprise ? 0 : style.angle;
    const h = surprise ? 1.21 : sad ? 0.96 : angry ? 0.78 : style.height;
    const p = brush(ctx, out, x, (elder ? 5 : 30) + yOff + (sad ? 13 : 0), sx, h, dir * angle);
    const narrow = (fierce || elder || angry) && !surprise && !sad;
    const lid = narrow ? "M-101 0 C-43 -48 23 -62 91 -30" : "M-101 7 C-66 -64 34 -93 91 -23";
    const lower = surprise ? " C119 105 -94 114 -101 7" : " C112 81 -72 105 -101 7";
    p(lid + lower, irisFill(style, dir, surprise, sad));
    p(
      narrow
        ? "M-105 4 C-53 -54 23 -73 69 -65 Q101 -61 123 -72 Q96 -47 89 -15 L79 -24 C34 -47 -45 -30 -105 4"
        : !gentle
          ? "M-105 11 C-61 -80 23 -91 81 -52 Q95 -45 116 -52 Q93 -32 90 -5 Q82 -20 65 -30 C21 -72 -56 -44 -105 11"
          : "M-104 12 C-75 -68 22 -112 86 -54 Q106 -39 132 -63 Q119 -31 106 -24 L88 9 Q82 -21 65 -31 C21 -73 -58 -45 -104 12",
      ink,
    );
    if (gentle) {
      p("M57 -56 Q100 -51 115 -83 Q115 -52 91 -39 L118 -38 Q107 -23 90 -19", ink);
      p("M71 31 Q87 31 103 21 L84 39 L94 39 Q74 49 55 48", ink);
    }
    p("M-67 46 Q3 91 81 32 Q13 110 -67 46", ink);
    if (elder && !surprise) p("M51 84 Q88 67 108 37 Q98 73 51 84", "#a55843");
    if (sad) p.oval(46, 44, 18, 8, [255, 252, 238, 223]);
  }
  return out;
}

function brows(ctx, expr, style) {
  const out = layer(ctx),
    { slug } = ctx.cfg;
  const elder = style.elder ?? slug === "hung-ba",
    gentle = style.gentle ?? slug === "khong-tu",
    fierce = style.fierce ?? slug === "bo-kinh-van";
  const silver = style.silverBrows ?? elder;
  const yOff = style.browYOffset || 0;
  const neutral = style.browNeutral || (fierce ? [-94, -0.31, 7] : elder ? [-134, -0.28, 12] : gentle ? [-122, 0.01, 34] : [-104, -0.16, 21]);
  const [y, angle, bow] =
    {
      gian: [elder ? -119 : -95, -0.44, 6],
      buon: [elder ? -126 : -102, 0.27, 21],
      vui: [-100, -0.01, 41],
      "ngac-nhien": [elder ? -162 : -145, 0, 41],
      nham: [-100, -0.025, 25],
    }[expr] || neutral;
  for (const dir of [-1, 1]) {
    const p = brush(ctx, out, ctx.P.faceOffsetXD * 1000 + dir * 152, y + yOff, dir * (dir > 0 ? 0.85 : 0.93), 1, dir * angle);
    const t = style.browThick ?? (gentle ? 16 : fierce ? 37 : elder ? 48 : 29);
    const line = `M-105 7 Q-89 ${-t / 2} -62 ${-bow * 0.65 - t / 2}
      C-10 ${-bow * 1.32 - t / 2} 40 ${-bow - t / 2} 112 ${elder ? -19 : 6}
      Q40 ${-bow + 6} -64 ${-bow * 0.56 + t / 2} Q-91 ${t * 0.6} -105 7`;
    if (silver) {
      p(line, style.browColor || "#aaaaba", 16);
      p(`M-97 3 Q-43 ${-bow * 1.55 - 26} 77 -16 Q38 ${-bow + 2} -97 3`, "#fff8e7");
    } else p(line, style.browColor || (gentle ? "#653332" : fierce ? "#231826" : "#3a2121"));
  }
  return out;
}

export function portrait(ctx, hairHat, customStyle = null) {
  const base = portraits[ctx.cfg.slug] || { iris: ["#182338", "#356483", "#95e6ed"], height: 1.0, angle: -0.12, blush: 0.2 };
  const style = customStyle ? { ...base, ...customStyle } : base;
  // render-cast creates one context per actor and calls these two factories
  // after the costume renderer. Leave the shared engine and all other rigs alone.
  if (!style.skipEyes) ctx.renderDefaultEyes = (expr) => eyes(ctx, expr, style);
  if (!style.skipBrows) ctx.renderDefaultBrows = (expr) => brows(ctx, expr, style);
  return { head: face(ctx, hairHat, style), hairHat };
}
