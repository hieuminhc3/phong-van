/**
 * Sinh 3 nền đồ họa phẳng chuẩn 2560x1440 (16:9, không alpha) cho các chế độ M1, M2, M4:
 * - boi-canh/giay-ke-o-kem.png
 * - boi-canh/co-thu-tien-tri.png
 * - boi-canh/dark-ide-coder.png
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const W = 2560;
const H = 1440;
const OUT_DIR = "d:/Youtube/phong-van/boi-canh";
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

function hash2d(x, y) {
  let n = (x * 374761393 + y * 668265263) ^ 0x5bf03635;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function clamp(v) { return v < 0 ? 0 : (v > 255 ? 255 : Math.round(v)); }

// 1. giay-ke-o-kem.png (#f7f6f1 + grid #ecebe6 + soft subtle horizon ground band)
{
  const buf = Buffer.alloc(W * H * 3);
  const horizonY = Math.round(H * 0.65);
  const step = 64;
  for (let y = 0; y < H; y++) {
    const isGround = y >= horizonY;
    const baseR = isGround ? 243 : 247;
    const baseG = isGround ? 240 : 246;
    const baseB = isGround ? 232 : 241;
    const hLine = Math.abs(y - horizonY) <= 1;
    const yGrid = (y % step === 0);
    for (let x = 0; x < W; x++) {
      const xGrid = (x % step === 0);
      let r = baseR, g = baseG, b = baseB;
      if (hLine) {
        r = 220; g = 212; b = 198;
      } else if (xGrid || yGrid) {
        r -= 10; g -= 10; b -= 10;
      }
      const grain = (hash2d(x >> 1, y >> 1) - 0.5) * 4;
      const i = (y * W + x) * 3;
      buf[i] = clamp(r + grain);
      buf[i + 1] = clamp(g + grain);
      buf[i + 2] = clamp(b + grain);
    }
  }
  writeRgbPng(path.join(OUT_DIR, "giay-ke-o-kem.png"), W, H, buf);
}

// 2. co-thu-tien-tri.png (#efe4cc warm antique parchment + subtle vignette + faint scroll border)
{
  const buf = Buffer.alloc(W * H * 3);
  const horizonY = Math.round(H * 0.64);
  for (let y = 0; y < H; y++) {
    const ny = (y / H - 0.5) * 2;
    const isGround = y >= horizonY;
    const baseR = isGround ? 232 : 239;
    const baseG = isGround ? 218 : 228;
    const baseB = isGround ? 190 : 204;
    for (let x = 0; x < W; x++) {
      const nx = (x / W - 0.5) * 2;
      const vig = Math.max(0, (nx * nx * 0.65 + ny * ny * 0.65 - 0.35)) * 22;
      const grain = (hash2d(x >> 2, y >> 2) - 0.5) * 7;
      let r = baseR - vig + grain;
      let g = baseG - vig * 1.05 + grain;
      let b = baseB - vig * 1.15 + grain;
      // Subtle frame line at 3% margin (outside action/ground area)
      const nearFrame = (x >= 72 && x <= W - 72 && y >= 48 && y <= H - 48) &&
        (Math.abs(x - 72) <= 2 || Math.abs(x - (W - 72)) <= 2 || Math.abs(y - 48) <= 2 || Math.abs(y - (H - 48)) <= 2);
      if (nearFrame) { r -= 32; g -= 34; b -= 38; }
      const i = (y * W + x) * 3;
      buf[i] = clamp(r);
      buf[i + 1] = clamp(g);
      buf[i + 2] = clamp(b);
    }
  }
  writeRgbPng(path.join(OUT_DIR, "co-thu-tien-tri.png"), W, H, buf);
}

// 3. dark-ide-coder.png (#1b1f2a dark IDE grid + subtle stage ground strip)
{
  const buf = Buffer.alloc(W * H * 3);
  const horizonY = Math.round(H * 0.65);
  const step = 64;
  for (let y = 0; y < H; y++) {
    const isGround = y >= horizonY;
    const baseR = isGround ? 22 : 27;
    const baseG = isGround ? 26 : 31;
    const baseB = isGround ? 36 : 42;
    const hLine = Math.abs(y - horizonY) <= 1;
    const yGrid = (y % step === 0);
    for (let x = 0; x < W; x++) {
      const xGrid = (x % step === 0);
      let r = baseR, g = baseG, b = baseB;
      if (hLine) {
        r = 56; g = 72; b = 104;
      } else if (xGrid || yGrid) {
        r += 9; g += 11; b += 15;
      }
      const i = (y * W + x) * 3;
      buf[i] = clamp(r);
      buf[i + 1] = clamp(g);
      buf[i + 2] = clamp(b);
    }
  }
  writeRgbPng(path.join(OUT_DIR, "dark-ide-coder.png"), W, H, buf);
}
