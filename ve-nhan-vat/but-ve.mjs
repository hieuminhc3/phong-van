// Bút Bézier cho lớp RGBA của chibi-engine. Gốc ở tâm đầu, 1000 đơn vị = D.
// Mỗi nét là một hình kín (M/L/Q/C tuyệt đối), có thể dùng màu theo vị trí.
import {
  blendPixel,
  createRgba,
  drawCapsuleStroke,
  hexToRgba,
  mixRgba,
} from "../.agents/skills/chibi-character-creator/scripts/chibi-engine.mjs";

export const layer = (ctx) => createRgba(ctx.CHAR_W, ctx.CHAR_H);
export const color = (c) => (typeof c === "string" ? hexToRgba(c) : c);
export function gradient(top, bottom, y0, y1) {
  const a = color(top),
    b = color(bottom);
  return (_, y) => mixRgba(a, b, (y - y0) / (y1 - y0));
}

// Subdivide by control polygon length, keeping sharp end points exact.
function flatten(path) {
  const tokens = path.match(/[MLQC]|-?\d*\.?\d+/g);
  const points = [];
  for (let i = 0; i < tokens.length;) {
    const cmd = tokens[i++];
    const next = () => [Number(tokens[i++]), Number(tokens[i++])];
    if (cmd === "M" || cmd === "L") {
      points.push(next());
      continue;
    }
    if (cmd !== "Q" && cmd !== "C") throw Error("Invalid curve: " + path);
    const [x, y] = points.at(-1),
      [a, b] = next();
    const [c, d] = cmd === "Q" ? [a, b] : next();
    const [u, v] = next();
    const steps = Math.max(
      6,
      Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(a - c, b - d) + Math.hypot(u - c, v - d)) / 8),
    );
    for (let n = 1; n <= steps; n++) {
      const t = n / steps,
        s = 1 - t;
      const at = (p, q, r, z) =>
        cmd === "Q"
          ? s * s * p + 2 * s * t * q + t * t * z
          : s * s * s * p + 3 * s * s * t * q + 3 * s * t * t * r + t * t * t * z;
      points.push([at(x, a, c, u), at(y, b, d, v)]);
    }
  }
  return points;
}

export function brush(ctx, rgba, ox = 0, oy = 0, sx = 1, sy = 1, angle = 0, lift = null) {
  const { CHAR_W: w, CHAR_H: h, headCx, headCy, D, colOutline } = ctx;
  const unit = D / 1000,
    cx = headCx + ox * unit,
    cy = headCy + oy * unit;
  const cos = Math.cos(angle),
    sin = Math.sin(angle);
  function paint(path, fill, width = 0, ink = colOutline) {
    const points = flatten(path).map(([x, y]) => [
      cx + unit * (x * sx * cos - y * sy * sin),
      cy + unit * (x * sx * sin + y * sy * cos - (lift ? lift(x, y) : 0)),
    ]);
    const rows = new Map();
    // Four vertical samples and analytic horizontal coverage per internal pixel.
    for (let i = 0; i < points.length; ++i) {
      let [ax, ay] = points[i],
        [bx, by] = points[(i + 1) % points.length];
      if (ay > by) [ax, ay, bx, by] = [bx, by, ax, ay];
      if (width) drawCapsuleStroke(rgba, w, h, ax, ay, bx, by, width * unit * Math.abs(sx), color(ink));
      for (let j = Math.max(0, Math.ceil(4 * ay + 1.5)); j < Math.min(h * 4, 4 * by + 1.5); ++j) {
        const y = j >> 2;
        if (!rows.has(y)) rows.set(y, [[], [], [], []]);
        rows.get(y)[j % 4].push(ax + 0.5 + ((bx - ax) * ((j - 1.5) / 4 - ay)) / (by - ay));
      }
    }
    const coverage = new Float32Array(w);
    const flat = typeof fill === "function" ? null : color(fill);
    for (const [y, samples] of rows) {
      let start = w,
        end = 0;
      for (const cuts of samples) {
        cuts.sort((a, b) => a - b);
        for (let j = 0; j < cuts.length; j += 2) {
          const l = Math.max(0, cuts[j]),
            r = Math.min(w, cuts[j + 1]);
          start = Math.min(start, Math.floor(l));
          end = Math.max(end, Math.ceil(r));
          for (let x = Math.floor(l); x < r; x++) coverage[x] += (Math.min(x + 1, r) - Math.max(x, l)) / 4;
        }
      }
      for (let x = start; x < end; x++) {
        if (!coverage[x]) continue;
        const dx = (x - cx) / unit,
          dy = (y - cy) / unit;
        const c = flat || fill((dx * cos + dy * sin) / sx, (dy * cos - dx * sin) / sy);
        blendPixel(rgba, 4 * (y * w + x), c[0], c[1], c[2], (coverage[x] * c[3]) / 255);
        coverage[x] = 0;
      }
    }
  }
  paint.oval = (x, y, a, b, fill, width, ink) => {
    const u = a * 0.552285,
      v = b * 0.552285;
    paint(
      `M${x - a} ${y} C${x - a} ${y - v} ${x - u} ${y - b} ${x} ${y - b}
      C${x + u} ${y - b} ${x + a} ${y - v} ${x + a} ${y}
      C${x + a} ${y + v} ${x + u} ${y + b} ${x} ${y + b}
      C${x - u} ${y + b} ${x - a} ${y + v} ${x - a} ${y}`,
      fill,
      width,
      ink,
    );
  };
  return paint;
}
