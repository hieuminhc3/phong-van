/**
 * Sinh 3 nền đồ họa phẳng chuẩn 2560x1440 (16:9, không alpha) cho các chế độ M1, M2, M4:
 * - boi-canh/giay-ke-o-kem.png
 * - boi-canh/co-thu-tien-tri.png
 * - boi-canh/dark-ide-coder.png
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const W = 2560;
const H = 1440;
const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../boi-canh");
fs.mkdirSync(OUT_DIR, { recursive: true });

// Minimal RGB (colorType=2, no alpha!) PNG writer so kiem-tra-nen.mjs doesn't warn about alpha
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function writeRgbPng(filePath, w, h, rgb) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB (no alpha)
  const stride = w * 3 + 1;
  const raw = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    raw[y * stride] = 0;
    rgb.copy(raw, y * stride + 1, y * w * 3, (y + 1) * w * 3);
  }
  const idat = zlib.deflateSync(raw, { level: 6 });
  const out = Buffer.concat([sig, pngChunk("IHDR", ihdr), pngChunk("IDAT", idat), pngChunk("IEND", Buffer.alloc(0))]);
  fs.writeFileSync(filePath, out);
  console.log(`Wrote ${filePath} (${w}x${h}, RGB 8-bit)`);
}

// Mix two opaque 0xRRGGBB colors. Keep the center flat and tint only the edges.
function mix(a, b, amount) {
  const t = 1 - amount;
  const r = Math.round((a >> 16) * t + (b >> 16) * amount);
  const g = Math.round(((a >> 8) & 255) * t + ((b >> 8) & 255) * amount);
  const blue = Math.round((a & 255) * t + (b & 255) * amount);
  return (r << 16) | (g << 8) | blue;
}

function render(slug, horizon, tint, strength, pixel) {
  const buf = Buffer.alloc(W * H * 3);
  const horizonY = Math.round(H * horizon);
  let i = 0;
  for (let y = 0; y < H; y++) {
    const ny = (2 * y / (H - 1) - 1) ** 2;
    for (let x = 0; x < W; x++) {
      const nx = (2 * x / (W - 1) - 1) ** 2;
      const fade = Math.max(0, (nx + ny - 0.5) / 1.5);
      const color = pixel(x, y, y - horizonY);
      const rgb = mix(color, tint, strength * fade * fade * (3 - 2 * fade));
      buf[i++] = rgb >> 16;
      buf[i++] = (rgb >> 8) & 255;
      buf[i++] = rgb & 255;
    }
  }
  writeRgbPng(path.join(OUT_DIR, `${slug}.png`), W, H, buf);
}

// Distance from a pixel center to the nearest rule, for symmetric 2 px lines.
const cell = 64;
function gridDistance(position, period = cell) {
  return Math.abs((position % period) + 0.5 - period / 2);
}

// A thin ochre molding with a light lip, a dark lower edge and a short shadow.
render("giay-ke-o-kem", 0.65, 0xbf7927, 0.19, (x, y, dy) => {
  if (dy < -10) {
    const grid = gridDistance(x) < 1 || gridDistance(y) < 1;
    return grid ? 0xdac5a3 : 0xfbf8f0;
  }
  if (dy < -8) return 0xbe8844;
  if (dy < -5) return 0xffe5ac;
  if (dy < 0) return 0xd8a65c;
  if (dy < 3) return 0x9f692e;
  return mix(0xefe7d6, 0x986127, 0.27 * Math.exp(-(dy - 3) / 10));
});

// Fold the four corners together to draw the same ink key pattern in each.
function scrollCorner(u, v) {
  const a = Math.max(u, v);
  const b = Math.min(u, v);
  if (a > 76 || b > 32) return false;
  if (a >= 72 || (a >= 44 && b >= 28)) return true;
  if (a >= 44 && a <= 48 && b >= 13) return true;
  if (a >= 44 && a <= 61 && b >= 13 && b <= 17) return true;
  return Math.abs(u - 18) + Math.abs(v - 18) <= 9;
}

render("co-thu-tien-tri", 0.64, 0x88410e, 0.52, (x, y, dy) => {
  // Both rules sit between 3% and 4% of the image dimensions.
  const u = Math.min(x, W - 1 - x) - 80;
  const v = Math.min(y, H - 1 - y) - 44;
  const inset = Math.min(u, v);
  if (inset >= 0 && inset < 5) return 0x4d2c1a;
  if (inset >= 10 && (inset < 13 || scrollCorner(u - 10, v - 10))) return 0x603719;

  // Stop the gilded divider at the inner rule.
  if (inset < 13 || dy < -8) return dy < 0 ? 0xf3e2be : 0xe3cca0;
  if (dy < -5) return 0x995524;
  if (dy < -2) return 0xffdf91;
  if (dy < 2) return 0xb87632;
  if (dy < 5) return 0x80421d;
  return mix(0xe3cca0, 0x8e4618, 0.28 * Math.exp(-(dy - 5) / 13));
});

// Tab strip, line ticks and scroll thumb occupy only the outer 80 px.
function ideGutter(x, y) {
  if (y < 80) {
    for (let i = 0; i < 3; i++) {
      if ((x - 72 - i * 28) ** 2 + (y - 49) ** 2 <= 7 ** 2) {
        return [0x51dbfc, 0x488ff3, 0x536784][i];
      }
    }
    if (x >= 176 && x < 416 && y >= 22) {
      if (y >= 76) return 0x36cafa;
      if (y >= 46 && y < 52 && x >= 204 && x < 315) return 0x456680;
      return 0x1c2b40;
    }
    return y >= 78 ? 0x34516a : 0x101522;
  }
  if (x < 80) {
    if (x >= 78) return 0x30465c;
    const tick = y - 112;
    const start = tick % 128 === 0 ? 46 : 57;
    if (tick >= 0 && tick % 32 === 0 && x >= start && x < 70) return 0x537692;
  } else {
    if (x < W - 78) return 0x30465c;
    if (x >= W - 70 && x < W - 60 && y >= 120 && y < 300) return 0x395f7d;
  }
  return 0x101522;
}

const major = 4 * cell;
render("dark-ide-coder", 0.65, 0x01040d, 0.58, (x, y, dy) => {
  const distance = Math.abs(dy);
  if (distance <= 1) return 0x89f7ff;
  if (distance <= 3) return 0x00baff;

  let color = 0x0c101a;
  if (dy < 0) {
    if (y < 80 || x < 80 || x >= W - 80) {
      color = ideGutter(x, y);
    } else {
      // Two-pixel rules with short cyan crosses every fourth intersection.
      const gx = gridDistance(x, major);
      const gy = gridDistance(y + cell / 2, major);
      if (Math.min(gx, gy) < 1) {
        color = Math.max(gx, gy) < 8 ? 0x5bbadd : 0x2b5069;
      } else {
        const grid = gridDistance(x + cell / 2) < 1 || gridDistance(y) < 1;
        color = grid ? 0x22374b : 0x121724;
      }
    }
  }
  if (distance > 90) return color;
  const glow = 0.52 * Math.exp(-distance / 8) + 0.2 * Math.exp(-distance / 26);
  return mix(color, 0x008cff, glow);
});
