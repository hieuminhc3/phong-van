/**
 * Thư viện 7 điểm nhấn chữ thư pháp & đồ họa nổi KHÔNG KHUNG (borderless cinema overlays)
 * đồng bộ nét kiếm hiệp sắc sảo cho dự án Phong Vân — Coder Kể Chuyện.
 * (Bỏ toàn bộ thẻ hộp PowerPoint dài dòng để ưu tiên bối cảnh và diễn xuất nhân vật!)
 */
window.StoryGraphics = (() => {
  const INK = "#3A2418";

  // Sweeping ink-brush stroke backdrop SVG for dramatic wuxia titles (borderless!)
  function inkBrushBackdrop(fill = "rgba(28, 12, 16, 0.78)", accent = "#ffd970") {
    return `
      <svg viewBox="0 0 1100 170" width="1100" height="170" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:-1;">
        <path d="M55 86 C180 28, 420 20, 560 28 C740 36, 930 22, 1055 72 C1078 82, 1072 114, 1030 124 C890 154, 650 144, 490 150 C310 156, 130 146, 38 118 C14 110, 26 98, 55 86 Z" fill="${fill}"/>
        <path d="M120 138 Q550 152 985 130" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
      </svg>`;
  }

  const TEMPLATES = {
    // 1. S06 — Chữ Hán thư pháp nổi trực tiếp trên nền (KHÔNG hộp!)
    "hanzi-phong-van": () => `
      <div class="cinema-overlay" style="left:160px;top:92px;width:1600px;text-align:center;">
        <div style="display:flex;justify-content:center;align-items:center;gap:64px;">
          <div style="text-align:center;">
            <div style="font-family:var(--font-hanzi);font-size:146px;line-height:0.95;color:#1b4561;text-shadow:0 8px 26px rgba(27,69,97,0.22), 0 0 2px #fffaf0;">風</div>
            <div style="font-family:var(--font-sans);font-size:30px;font-weight:900;letter-spacing:0.14em;color:#235775;margin-top:8px;">PHONG • GIÓ</div>
          </div>
          <div style="font-family:var(--font-wuxia);font-size:66px;font-weight:900;color:#9a2422;opacity:0.85;">+</div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-hanzi);font-size:146px;line-height:0.95;color:#7a181a;text-shadow:0 8px 26px rgba(122,24,26,0.22), 0 0 2px #fffaf0;">雲</div>
            <div style="font-family:var(--font-sans);font-size:30px;font-weight:900;letter-spacing:0.14em;color:#9a2422;margin-top:8px;">VÂN • MÂY</div>
          </div>
          <div style="font-family:var(--font-wuxia);font-size:62px;font-weight:900;color:#c9922c;">→</div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-hanzi);font-size:94px;line-height:1.05;color:#8a1f1f;text-shadow:0 6px 20px rgba(138,31,31,0.18);">風雲際會</div>
            <div style="font-family:var(--font-sans);font-size:30px;font-weight:800;letter-spacing:0.06em;color:#3a2418;margin-top:10px;">GẶP THỜI • GẶP NGƯỜI</div>
          </div>
        </div>
      </div>`,

    // 2. S13 — 3 viên file code phát sáng tối giản trên nền IDE tối (không hộp lớn!)
    "coder-split-repo": () => `
      <div class="cinema-overlay" style="left:210px;top:112px;width:1500px;text-align:center;">
        <div style="display:flex;justify-content:center;align-items:center;gap:28px;font-family:var(--font-mono);">
          <div class="code-chip" style="border-color:#38bdf8;color:#7dd3fc;">suong.ts</div>
          <div style="color:#475569;font-size:34px;font-weight:900;">+</div>
          <div class="code-chip" style="border-color:#f87171;color:#fca5a5;">van.ts</div>
          <div style="color:#475569;font-size:34px;font-weight:900;">+</div>
          <div class="code-chip" style="border-color:#34d399;color:#6ee7b7;">phong.ts</div>
          <div style="color:#facc15;font-size:40px;font-weight:900;">→</div>
          <div class="code-chip" style="border-color:#facc15;background:rgba(250,204,21,0.14);color:#fef08a;">git merge</div>
        </div>
      </div>`,

    // 3. S19 — Chiêu thức MA HA VÔ LƯỢNG chớp nổi trên vệt mực không khung!
    "ma-ha-vo-luong": () => `
      <div class="cinema-overlay" style="left:360px;top:116px;width:1200px;text-align:center;position:absolute;">
        <div style="position:relative;display:inline-block;padding:24px 72px;">
          ${inkBrushBackdrop("rgba(22, 9, 14, 0.80)", "#ffd970")}
          <div style="font-family:var(--font-wuxia);font-size:66px;font-weight:900;letter-spacing:0.06em;color:#ffe082;text-shadow:0 4px 24px rgba(255,196,61,0.45), 0 3px 0 #260d12;">MA HA VÔ LƯỢNG</div>
          <div style="font-family:var(--font-sans);font-size:28px;font-weight:800;letter-spacing:0.18em;color:#ffd2c2;margin-top:4px;text-transform:uppercase;">GIÓ MÂY HỘI TỤ</div>
        </div>
      </div>`,

    // 4. S25 — Chữ thư pháp bùng cháy NHẬP MA nổi trên nền hang Lăng Vân Quật!
    "nhap-ma-formula": () => `
      <div class="cinema-overlay" style="left:410px;top:106px;width:1100px;text-align:center;position:absolute;">
        <div style="position:relative;display:inline-block;padding:22px 84px;">
          ${inkBrushBackdrop("rgba(38, 6, 12, 0.82)", "#ff5a47")}
          <div style="font-family:var(--font-wuxia);font-size:78px;font-weight:900;letter-spacing:0.10em;color:#ff6b57;text-shadow:0 0 28px rgba(255,70,50,0.65), 0 4px 0 #1c0508;">NHẬP MA</div>
          <div style="font-family:var(--font-sans);font-size:28px;font-weight:800;letter-spacing:0.18em;color:#ffe082;margin-top:2px;">MÁU ĐIÊN × MA ĐAO</div>
        </div>
      </div>`,

    // 5. S29 — Mốc kết Phần 1 thanh thoát không khung giữa biển mây
    "cliff-ending-114": () => `
      <div class="cinema-overlay" style="left:460px;top:102px;width:1000px;text-align:center;position:absolute;">
        <div style="position:relative;display:inline-block;padding:20px 76px;">
          ${inkBrushBackdrop("rgba(22, 31, 44, 0.72)", "#e8c468")}
          <div style="font-family:var(--font-sans);font-size:28px;font-weight:800;letter-spacing:0.24em;color:#e8c468;">HẾT PHẦN 1</div>
          <div style="font-family:var(--font-wuxia);font-size:68px;font-weight:900;letter-spacing:0.06em;color:#fff9ee;text-shadow:0 4px 18px rgba(0,0,0,0.45);line-height:1.1;">KỲ 114</div>
        </div>
      </div>`,

    // 6. S43 — Cảnh báo Retry Storm tối giản nổi trực tiếp trên lưới IDE tối
    "retry-storm-ide": () => `
      <div class="cinema-overlay" style="left:280px;top:114px;width:1360px;text-align:center;">
        <div style="display:flex;justify-content:center;align-items:center;gap:30px;font-family:var(--font-mono);">
          <div class="code-chip" style="border-color:#facc15;color:#fde047;background:rgba(250,204,21,0.10);">RETRY ×1000</div>
          <div style="color:#f87171;font-size:44px;font-weight:900;">⇒</div>
          <div class="code-chip" style="border-color:#ef4444;color:#ffffff;background:rgba(220,38,38,0.85);box-shadow:0 0 28px rgba(239,68,68,0.45);">503 OVERLOAD</div>
        </div>
      </div>`,

    // 7. S47 — Đối đầu Phe Phong vs Phe Vân không hộp, gọn đẹp!
    "outro-questions": () => `
      <div class="cinema-overlay" style="left:220px;top:118px;width:1480px;text-align:center;">
        <div style="display:flex;justify-content:center;align-items:baseline;gap:36px;">
          <span style="font-family:var(--font-wuxia);font-size:66px;font-weight:900;color:#1f5878;text-shadow:0 4px 0 rgba(255,250,240,0.9), 0 10px 24px rgba(31,88,120,0.18);">PHE PHONG</span>
          <span style="font-family:var(--font-wuxia);font-style:italic;font-size:46px;font-weight:800;color:#c9922c;">vs</span>
          <span style="font-family:var(--font-wuxia);font-size:66px;font-weight:900;color:#9a2422;text-shadow:0 4px 0 rgba(255,250,240,0.9), 0 10px 24px rgba(154,36,34,0.18);">PHE VÂN</span>
        </div>
      </div>`
  };

  function renderCard(type, opts = {}) {
    const fn = TEMPLATES[type];
    return fn ? fn(opts) : "";
  }

  function renderComicIcon(kind) {
    if (kind === "!") {
      return `<svg viewBox="0 0 80 80" width="80" height="80"><circle cx="40" cy="40" r="32" fill="#fde047" stroke="${INK}" stroke-width="5"/><rect x="35" y="18" width="10" height="28" rx="5" fill="#dc2626"/><circle cx="40" cy="57" r="6" fill="#dc2626"/></svg>`;
    }
    if (kind === "?") {
      return `<svg viewBox="0 0 80 80" width="80" height="80"><circle cx="40" cy="40" r="32" fill="#e0f2fe" stroke="${INK}" stroke-width="5"/><text x="40" y="55" text-anchor="middle" font-family="'Be Vietnam Pro',sans-serif" font-size="44" font-weight="900" fill="#1d4ed8">?</text></svg>`;
    }
    if (kind === "anger") {
      return `<svg viewBox="0 0 80 80" width="80" height="80"><path d="M18 32 Q32 32 32 18 M62 32 Q48 32 48 18 M18 48 Q32 48 32 62 M62 48 Q48 48 48 62" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/></svg>`;
    }
    if (kind === "tear") {
      return `<svg viewBox="0 0 80 80" width="80" height="80"><path d="M40 14 C56 38, 60 56, 40 66 C20 56, 24 38, 40 14 Z" fill="#60a5fa" stroke="${INK}" stroke-width="4"/></svg>`;
    }
    if (kind === "heart") {
      return `<svg viewBox="0 0 80 80" width="80" height="80"><path d="M40 66 C18 50, 12 34, 22 22 C30 14, 40 22, 40 28 C40 22, 50 14, 58 22 C68 34, 62 50, 40 66 Z" fill="#f43f5e" stroke="${INK}" stroke-width="4"/></svg>`;
    }
    if (kind === "sweat") {
      return `<svg viewBox="0 0 80 80" width="80" height="80"><path d="M42 16 C54 38, 56 54, 42 62 C28 54, 30 38, 42 16 Z" fill="#93c5fd" stroke="${INK}" stroke-width="4"/></svg>`;
    }
    return "";
  }

  return { renderCard, renderComicIcon };
})();
