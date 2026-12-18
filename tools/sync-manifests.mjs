/**
 * Đồng bộ manifest cho HyperFrames từ video-project.json:
 * - video/assets/data/characters-meta.json  (khớp 100% character-pack.mjs validate)
 * - video/assets/data/backgrounds.json      (khớp kiem-tra-nen.mjs integration.backgroundList)
 * - video/assets/data/background-effects.json (khớp kiem-tra-nen.mjs integration.backgroundEffects)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CHAR_DIR = path.join(ROOT, "nhan-vat");
const BG_DIR = path.join(ROOT, "boi-canh");
const DATA_DIR = path.join(ROOT, "video/assets/data");
fs.mkdirSync(DATA_DIR, { recursive: true });

// 1. Characters manifest
const charManifest = {};
for (const entry of fs.readdirSync(CHAR_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const slug = entry.name;
  const metaPath = path.join(CHAR_DIR, slug, "meta.json");
  const cfgPath = path.join(CHAR_DIR, slug, "config.json");
  if (!fs.existsSync(metaPath) || !fs.existsSync(cfgPath)) continue;
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
  charManifest[slug] = {
    ...meta,
    displayName: cfg.name,
    palette: cfg.palette
  };
}
fs.writeFileSync(path.join(DATA_DIR, "characters-meta.json"), `${JSON.stringify(charManifest, null, 2)}\n`, "utf8");
console.log(`Wrote characters-meta.json (${Object.keys(charManifest).length} characters)`);

// 2. Backgrounds list + ambient effects
const BG_EFFECTS = {
  "giay-ke-o-kem": "none",
  "co-thu-tien-tri": "dust-gold",
  "dark-ide-coder": "code-grid",
  "thien-ha-hoi-san-dien": "clouds-slow",
  "thien-ha-hoi-chieu-toi": "storm-mist",
  "dinh-nui-vo-lam": "clouds-slow",
  "tuyet-son-quyet-dau": "snow-drift",
  "ho-truc-an-cu": "leaves-fall",
  "lang-van-quat-hang-da": "embers-dark",
  "vach-nui-bien-may": "wind-clouds",
  "bo-song-ngu-dan": "water-shimmer",
  "thien-mon-bang-tuyet": "snow-drift",
  "kiem-phong-nut-troi": "mystic-sparks",
  "ho-luan-khuyen-dem": "mist-low",
  "chien-truong-u-toi": "ash-dark",
  "bach-long-khe-thien-lac": "petals-light",
  "tiem-truyen-van-phong": "none"
};

const bgSlugs = fs.readdirSync(BG_DIR)
  .filter((f) => f.endsWith(".png"))
  .map((f) => path.parse(f).name)
  .sort();

fs.writeFileSync(path.join(DATA_DIR, "backgrounds.json"), `${JSON.stringify(bgSlugs, null, 2)}\n`, "utf8");
const effectsOut = {};
for (const slug of bgSlugs) effectsOut[slug] = BG_EFFECTS[slug] || "none";
fs.writeFileSync(path.join(DATA_DIR, "background-effects.json"), `${JSON.stringify(effectsOut, null, 2)}\n`, "utf8");
console.log(`Wrote backgrounds.json & background-effects.json (${bgSlugs.length} backgrounds)`);

// 3. Synchronous JS bundle for HyperFrames (no runtime fetch!)
const projectCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "video-project.json"), "utf8"));
const stageData = {
  stage: projectCfg.stage,
  characters: charManifest,
  bgEffects: effectsOut
};
fs.writeFileSync(
  path.join(DATA_DIR, "stage-data.js"),
  `window.STAGE_DATA = ${JSON.stringify(stageData)};\n`,
  "utf8"
);
console.log("Wrote stage-data.js");
