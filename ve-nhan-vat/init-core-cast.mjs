import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = "d:/Youtube/phong-van";
const PACK_CLI = path.join(ROOT, ".agents/skills/chibi-character-creator/scripts/character-pack.mjs");

const CORE_CAST = [
  {
    slug: "coder-ke-chuyen",
    name: "Coder Kể Chuyện",
    role: "Người dẫn kênh",
    episodeRef: "Toàn video (S03–S47)",
    palette: { primary: "#2c4969", secondary: "#e8b931", accent: "#1c3047", hemDark: "#1a2838", hair: "#262322", prop: "#c88a4b" },
    traits: ["Áo hoodie xanh đậm", "Kính tròn gọng nâu mực", "Mái tóc chéo", "Que chỉ bảng"],
    prop: { name: "Que chỉ bảng gỗ", angleDeg: 14, thicknessD: 0.06, touchesGround: true },
    look: { hair: "cap", beard: false },
    costume: { style: "folk", skip: ["scroll"] }
  },
  {
    slug: "hung-ba",
    name: "Hùng Bá",
    role: "Bang chủ Thiên Hạ Hội",
    episodeRef: "Hồi 0–3, 7 (S01–S20, S42)",
    palette: { primary: "#3b2645", secondary: "#d4a441", accent: "#8a2424", hemDark: "#211528", hair: "#c7c9ce", prop: "#d4a441" },
    traits: ["Mũ vương miện vàng kim", "Râu bạc dài sóng vỏ sò", "Áo bào tím-vàng"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: true },
    costume: { style: "imperial", skip: [] }
  },
  {
    slug: "hung-ba-an-cu",
    name: "Hùng Bá (Ẩn cư)",
    role: "Hùng Bá phế võ sống cùng U Nhược",
    episodeRef: "Hồi 3 (S21–S22)",
    palette: { primary: "#8e8980", secondary: "#5c574f", accent: "#6e685f", hemDark: "#524e47", hair: "#dcdfe4", prop: "#8e8980" },
    traits: ["Tóc xõa bạc trắng", "Râu bạc dài", "Áo vải xám giản dị"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: true },
    costume: { style: "folk", skip: ["scroll"] }
  },
  {
    slug: "nhiep-phong",
    name: "Nhiếp Phong",
    role: "Nhị đệ tử – Gió (Thần Phong Đường)",
    episodeRef: "Toàn video (S02–S47)",
    palette: { primary: "#4a7c9b", secondary: "#dce7ef", accent: "#2d5269", hemDark: "#233d4d", hair: "#23262e", prop: "#7fd0f0" },
    traits: ["Tóc dài buông hai lọn mái", "Áo lam thanh thoát", "Tuyết Ẩm Đao"],
    prop: { name: "Tuyết Ẩm Đao", angleDeg: 13, thicknessD: 0.12, touchesGround: false },
    look: { hair: "cap", beard: false },
    costume: { style: "silk", skip: [] }
  },
  {
    slug: "nhiep-phong-nhap-ma",
    name: "Nhiếp Phong (Nhập Ma)",
    role: "Nhiếp Phong bị Ma Đao & Phong Huyết chiếm",
    episodeRef: "Hồi 4 (S25–S29)",
    palette: { primary: "#3a1e2e", secondary: "#c9313b", accent: "#5e1d30", hemDark: "#1c0e17", hair: "#1a1620", prop: "#6e2236" },
    traits: ["Mắt ánh đỏ rực", "Hào quang ma khí tím-đỏ", "Tóc dựng tung", "Ma Đao"],
    prop: { name: "Ma Đao", angleDeg: 14, thicknessD: 0.13, touchesGround: false },
    look: { hair: "cap", beard: false },
    costume: { style: "armor-light", skip: [] }
  },
  {
    slug: "bo-kinh-van",
    name: "Bộ Kinh Vân",
    role: "Tam đệ tử – Mây (Phi Vân Đường)",
    episodeRef: "Toàn video (S02–S47)",
    palette: { primary: "#282b33", secondary: "#9e2a2b", accent: "#4a5260", hemDark: "#17191f", hair: "#203242", prop: "#3b434f" },
    traits: ["Tóc xoăn dựng xanh đen", "Áo choàng đỏ sẫm", "Tuyệt Thế Hảo Kiếm"],
    prop: { name: "Tuyệt Thế Hảo Kiếm", angleDeg: 11, thicknessD: 0.13, touchesGround: false },
    look: { hair: "cap", beard: false },
    costume: { style: "armor-light", skip: [] }
  },
  {
    slug: "trac-son",
    name: "Trác Sơn",
    role: "Bộ Kinh Vân mất trí nhớ (ngư dân Phần 2)",
    episodeRef: "Hồi 5 (S31)",
    palette: { primary: "#8c7051", secondary: "#594632", accent: "#a68a64", hemDark: "#4a3a29", hair: "#203242", prop: "#c7a76c" },
    traits: ["Nón lá tre rộng vành", "Áo nâu ngư dân", "Sào đánh cá"],
    prop: { name: "Sào đánh cá", angleDeg: 13, thicknessD: 0.07, touchesGround: true },
    look: { hair: "cap", beard: false },
    costume: { style: "folk", skip: ["scroll"] }
  },
  {
    slug: "tan-suong",
    name: "Tần Sương",
    role: "Đại đệ tử – Thiên Sương Quyền",
    episodeRef: "Hồi 2–4, 7 (S12–S19, S23, S28, S42)",
    palette: { primary: "#cfd9e2", secondary: "#526d82", accent: "#8aa3b8", hemDark: "#364958", hair: "#262830", prop: "#cfd9e2" },
    traits: ["Búi tóc cao chỉnh tề", "Băng trán bạc", "Áo trắng xám điềm đạm"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false },
    costume: { style: "silk", skip: [] }
  },
  {
    slug: "khong-tu",
    name: "Khổng Từ",
    role: "Con gái nuôi Hùng Bá",
    episodeRef: "Hồi 3, 7 (S16–S18, S22, S42–S44)",
    palette: { primary: "#e8a5b0", secondary: "#f5e3c6", accent: "#d17b8a", hemDark: "#a86c7d", hair: "#2b2422", prop: "#e8a5b0" },
    traits: ["Tóc búi hai bên cài hoa hồng", "Áo lụa hồng phấn", "Dịu dàng"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false },
    costume: { style: "silk", skip: [] }
  },
  {
    slug: "vo-danh",
    name: "Vô Danh",
    role: "Thiên hạ đệ nhất kiếm – Người gác cổng võ lâm",
    episodeRef: "Hồi 3–4 (S20, S23)",
    palette: { primary: "#d8dce0", secondary: "#6c757d", accent: "#9aa3ab", hemDark: "#495057", hair: "#2b2d34", prop: "#c9a23b" },
    traits: ["Búi tóc nửa đầu", "Râu mép mảnh thanh tao", "Anh Hùng Kiếm"],
    prop: { name: "Anh Hùng Kiếm", angleDeg: 10, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false },
    costume: { style: "daoist", skip: [] }
  },
  {
    slug: "vo-danh-gia",
    name: "Vô Danh (Phần 3)",
    role: "Người gác cổng về già",
    episodeRef: "Hồi 6 (S38–S41)",
    palette: { primary: "#cfd4d8", secondary: "#7d858c", accent: "#9aa3ab", hemDark: "#545a60", hair: "#e3e6ea", prop: "#c9a23b" },
    traits: ["Tóc và râu bạc trắng", "Áo xám nhạt", "Anh Hùng Kiếm"],
    prop: { name: "Anh Hùng Kiếm", angleDeg: 10, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: true },
    costume: { style: "daoist", skip: [] }
  },
  {
    slug: "doan-lang",
    name: "Đoạn Lãng",
    role: "Con Đoạn Soái – Kẻ đứng thứ hai",
    episodeRef: "Hồi 4–5, 7 (S27–S28, S34–S35, S44)",
    palette: { primary: "#b83b2a", secondary: "#d49a38", accent: "#7a2219", hemDark: "#5c1c16", hair: "#1e1c1e", prop: "#ff6b35" },
    traits: ["Mái nhọn lệch sắc", "Áo đỏ-cam cháy viền đồng", "Hỏa Lân Kiếm"],
    prop: { name: "Hỏa Lân Kiếm", angleDeg: 13, thicknessD: 0.11, touchesGround: false },
    look: { hair: "cap", beard: false },
    costume: { style: "armor-light", skip: [] }
  }
];

for (const c of CORE_CAST) {
  execFileSync(process.execPath, [PACK_CLI, "init", c.slug, "--name", c.name, "--role", c.role, "--root", ROOT], { stdio: "inherit" });
  const cfgPath = path.join(ROOT, "nhan-vat", c.slug, "config.json");
  const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
  cfg.episodeRef = c.episodeRef;
  cfg.palette = { ...cfg.palette, ...c.palette };
  cfg.traits = c.traits;
  cfg.prop = c.prop;
  cfg.look = c.look;
  cfg.costume = c.costume;
  fs.writeFileSync(cfgPath, `${JSON.stringify(cfg, null, 2)}\n`, "utf8");
}
console.log(`Initialized ${CORE_CAST.length} core characters.`);
