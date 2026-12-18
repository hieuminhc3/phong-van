import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = "d:/Youtube/phong-van";
const PACK_CLI = path.join(ROOT, ".agents/skills/chibi-character-creator/scripts/character-pack.mjs");

const SUPPORTING_CAST = [
  {
    slug: "ne-bo-tat", name: "Nê Bồ Tát", role: "Thầy tướng số tiên tri", episodeRef: "Hồi 0–1 (S01, S08)",
    palette: { primary: "#7a624a", secondary: "#4d3e2e", accent: "#9c825e", hemDark: "#3d3024", hair: "#e0dfd8", prop: "#b09668" },
    traits: ["Nón tre rộng", "Râu trắng dài", "Gậy trúc"],
    prop: { name: "Gậy trúc", angleDeg: 11, thicknessD: 0.08, touchesGround: true },
    look: { hair: "cap", beard: true }, costume: { style: "daoist", skip: [] }
  },
  {
    slug: "nhiep-nhan-vuong", name: "Nhiếp Nhân Vương", role: "Bắc Ẩm Cuồng Đao (Cha Phong)", episodeRef: "Hồi 2, 4 (S10–S11, S26)",
    palette: { primary: "#284b63", secondary: "#8fc7de", accent: "#436e8a", hemDark: "#182e3d", hair: "#242830", prop: "#7fd0f0" },
    traits: ["Tuyết Ẩm Đao", "Râu ngắn oai phong", "Áo lam đậm"],
    prop: { name: "Tuyết Ẩm Đao", angleDeg: 13, thicknessD: 0.13, touchesGround: false },
    look: { hair: "cap", beard: true }, costume: { style: "armor-light", skip: [] }
  },
  {
    slug: "doan-soai", name: "Đoạn Soái", role: "Nam Lân Kiếm Thủ (Cha Lãng)", episodeRef: "Hồi 2 (S11)",
    palette: { primary: "#7a2222", secondary: "#c99238", accent: "#9e3b3b", hemDark: "#421212", hair: "#262121", prop: "#d93d26" },
    traits: ["Hỏa Lân Kiếm", "Búi tóc chiến binh", "Áo giáp đỏ đô"],
    prop: { name: "Hỏa Lân Kiếm", angleDeg: 12, thicknessD: 0.12, touchesGround: false },
    look: { hair: "bun", beard: false }, costume: { style: "armor", skip: [] }
  },
  {
    slug: "van-suu-suu", name: "Văn Sửu Sửu", role: "Hầu cận Thiên Hạ Hội", episodeRef: "Hồi 3 (S18)",
    palette: { primary: "#e0a82e", secondary: "#7c3f8c", accent: "#a856bd", hemDark: "#4f275c", hair: "#2b2422", prop: "#f7ebd2" },
    traits: ["Mũ quan nhỏ lệch", "Áo vàng tím lòe loẹt", "Quạt giấy xếp"],
    prop: { name: "Quạt giấy xếp", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "silk", skip: [] }
  },
  {
    slug: "u-nhuoc", name: "U Nhược", role: "Con gái ruột Hùng Bá", episodeRef: "Hồi 3 (S21–S22)",
    palette: { primary: "#7fb8a6", secondary: "#f0d98c", accent: "#5d9986", hemDark: "#4c7a6b", hair: "#2b2422", prop: "" },
    traits: ["Áo xanh ngọc dịu dàng", "Búi tóc cài dải lụa vàng"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false }, costume: { style: "silk", skip: [] }
  },
  {
    slug: "tuyet-vo-than", name: "Tuyệt Vô Thần", role: "Chủ Vô Thần Tuyệt Cung", episodeRef: "Hồi 4 (S23–S25)",
    palette: { primary: "#2a2a30", secondary: "#d4a441", accent: "#52525c", hemDark: "#18181c", hair: "#242428", prop: "" },
    traits: ["Giáp vàng-đen Đông Doanh", "Mũ giáp sừng chữ V"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "armor", skip: [] }
  },
  {
    slug: "tuyet-tam", name: "Tuyệt Tâm", role: "Con Tuyệt Vô Thần ('Chủ Công')", episodeRef: "Hồi 4, 6 (S23, S38)",
    palette: { primary: "#442b52", secondary: "#b38b4d", accent: "#68447d", hemDark: "#26182e", hair: "#1d1a21", prop: "" },
    traits: ["Áo tím đen sắc lạnh", "Đai đồng cổ"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "armor-light", skip: [] }
  },
  {
    slug: "thien-hoang", name: "Thiên Hoàng Đông Doanh", role: "Kẻ mưu chặt Long Mạch", episodeRef: "Hồi 4 (S24–S25, S28)",
    palette: { primary: "#a61c1c", secondary: "#e6b800", accent: "#cc3333", hemDark: "#5e1010", hair: "#242020", prop: "#e2e8f0" },
    traits: ["Hoàng bào đỏ-vàng", "Mũ miện Đông Doanh", "Kiếm Nhật dài"],
    prop: { name: "Kiếm Nhật", angleDeg: 11, thicknessD: 0.09, touchesGround: false },
    look: { hair: "bun", beard: false }, costume: { style: "imperial", skip: [] }
  },
  {
    slug: "hoai-khong", name: "Hoài Không", role: "Thiếu niên mở đầu Phần 2", episodeRef: "Hồi 5 (S31)",
    palette: { primary: "#3f6a52", secondary: "#d6c29c", accent: "#5c8c72", hemDark: "#264232", hair: "#242220", prop: "" },
    traits: ["Áo xanh lá trẻ trung", "Dáng vẻ tò mò"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "folk", skip: [] }
  },
  {
    slug: "de-thich-thien", name: "Đế Thích Thiên", role: "Chủ Thiên Môn (Từ Phúc bất tử)", episodeRef: "Hồi 5 (S32–S34)",
    palette: { primary: "#dce8f2", secondary: "#73a9c9", accent: "#9ac2db", hemDark: "#4c748f", hair: "#e8f1f8", prop: "" },
    traits: ["Áo bào trắng băng", "Mặt nạ băng xanh nhạt", "Mũ cao"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false }, costume: { style: "daoist", skip: [] }
  },
  {
    slug: "than-phong", name: "Thần Phong", role: "Con trai Đoạn Lãng (Thế hệ F2)", episodeRef: "Hồi 6 (S37)",
    palette: { primary: "#8f2d28", secondary: "#c98a2e", accent: "#b0453f", hemDark: "#451513", hair: "#1f1d20", prop: "#a8382c" },
    traits: ["Áo đỏ thẫm giống Đoạn Lãng", "Kinh Tịch Đao"],
    prop: { name: "Kinh Tịch Đao", angleDeg: 13, thicknessD: 0.13, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "armor-light", skip: [] }
  },
  {
    slug: "bo-thien", name: "Bộ Thiên", role: "Con trai Bộ Kinh Vân (Thế hệ F2)", episodeRef: "Hồi 6 (S37, S40)",
    palette: { primary: "#3a4f6b", secondary: "#a33b3b", accent: "#567091", hemDark: "#202d3d", hair: "#222a33", prop: "" },
    traits: ["Áo lam đai đỏ giống cha", "Vô Lượng Thần Chưởng"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "silk", skip: [] }
  },
  {
    slug: "dich-phong", name: "Dịch Phong", role: "Con trai Nhiếp Phong (Thế hệ F2)", episodeRef: "Hồi 6 (S37, S39–S40)",
    palette: { primary: "#4d5c7d", secondary: "#c49a52", accent: "#6e80a8", hemDark: "#2a3347", hair: "#22242b", prop: "" },
    traits: ["Áo lam-tím", "Vẻ tinh quái"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "silk", skip: [] }
  },
  {
    slug: "mo-ung-hung", name: "Mộ Ứng Hùng", role: "Cao thủ quyết đấu Kiếm Phong", episodeRef: "Hồi 6 (S38)",
    palette: { primary: "#323842", secondary: "#9aa5b1", accent: "#525b69", hemDark: "#1d2026", hair: "#2b2e34", prop: "#9aa5b1" },
    traits: ["Áo đen bạc lạnh lùng", "Kiếm cổ bạc"],
    prop: { name: "Kiếm cổ bạc", angleDeg: 11, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false }, costume: { style: "daoist", skip: [] }
  },
  {
    slug: "lien-thanh-chi", name: "Liên Thành Chí", role: "Hoàng đế Thiên Thu Đại Kiếp", episodeRef: "Hồi 6 (S40–S41)",
    palette: { primary: "#2e261f", secondary: "#d4a441", accent: "#5c4c3c", hemDark: "#1a1511", hair: "#241f1c", prop: "" },
    traits: ["Long bào vàng-đen", "Mũ bình thiên hoàng đế"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "bun", beard: false }, costume: { style: "imperial", skip: [] }
  },
  {
    slug: "hoc-sinh-doc-truyen", name: "Độc giả 8x–9x", role: "Học sinh / Khách tiệm truyện", episodeRef: "Hồi 0, 2 (S03, S15)",
    palette: { primary: "#d9e4ec", secondary: "#3b5998", accent: "#6d8bc7", hemDark: "#2b3f6b", hair: "#262322", prop: "" },
    traits: ["Áo sơ mi học sinh trắng xanh"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "folk", skip: ["scroll"] }
  },
  {
    slug: "dong-nghiep-van-phong", name: "Đồng nghiệp công sở", role: "Nhân viên văn phòng / Dev", episodeRef: "Hồi 1, 3, 5 (S09, S18, S35)",
    palette: { primary: "#64748b", secondary: "#334155", accent: "#94a3b8", hemDark: "#1e293b", hair: "#262322", prop: "" },
    traits: ["Áo công sở xám xanh"],
    prop: { name: "", angleDeg: 12, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "folk", skip: ["scroll"] }
  },
  {
    slug: "sat-thu-bong-den", name: "Sát thủ / Thập Ma", role: "Thiên Trì Thập Nhị Sát & Thập Ma", episodeRef: "Hồi 3, 6 (S20, S38–S39)",
    palette: { primary: "#26232b", secondary: "#522732", accent: "#3d3845", hemDark: "#141217", hair: "#141217", prop: "#4b4554" },
    traits: ["Bóng đen mắt trắng phát sáng", "Đao ngắn tối màu"],
    prop: { name: "Đao ngắn tối màu", angleDeg: 14, thicknessD: 0.1, touchesGround: false },
    look: { hair: "cap", beard: false }, costume: { style: "armor-light", skip: ["scroll"] }
  }
];

for (const c of SUPPORTING_CAST) {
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
console.log(`Initialized ${SUPPORTING_CAST.length} supporting characters.`);
