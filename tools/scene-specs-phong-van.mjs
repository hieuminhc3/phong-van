/**
 * Bảng dàn dựng chi tiết toàn bộ 47 cảnh (S01–S47) cho video Phong Vân (HyperFrames).
 * Mỗi cảnh tuân thủ quy chuẩn:
 * - Nhân vật & biến thể đúng mốc cốt truyện (showProp, ẩn cư, nhập ma, Trác Sơn, Vô Danh già)
 * - Không giữ tĩnh > 6–8 giây (mọi cảnh >= 9s có 2–4 camera/acting beats)
 * - Đủ 30 nhân vật đã tạo và luân phiên 17 ảnh nền (không lặp quá 2–3 cảnh liền)
 */
export function buildSceneSpecs(timelineById) {
  const d = (id) => timelineById[id].duration_sec;

  return {
    // ==================== HỒI 0: HOOK & MỞ ĐẦU ====================
    S01: {
      bg: "dinh-nui-vo-lam",
      header: { badge: "MỞ ĐẦU", title: "Kẻ muốn làm chủ cả võ lâm & Lời sấm truyền" },
      actors: [
        { slug: "hung-ba", x: 640, expr: "gian", exprChanges: [{ at: 4.5, expr: "ngac-nhien" }], action: "guard", label: "Hùng Bá" },
        { slug: "ne-bo-tat", x: 1280, flip: true, expr: "nham", action: "talk", enterAt: 2.2, enterFrom: "right", label: "Nê Bồ Tát" }
      ],
      cards: [{ type: "prophecy-carp-dragon", at: 5.5, end: d("S01") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 3.5, scale: 1.14, x: 40, y: -25, dur: 1.4 },
        { at: 7.5, scale: 1.04, x: 0, y: 10, dur: 1.8 }
      ]
    },

    S02: {
      bg: "thien-ha-hoi-san-dien",
      tint: "rgba(25, 16, 22, 0.12)",
      header: { badge: "HOOK", title: "Gặp Gió Mây hóa rồng — Nhưng quên câu thơ thứ hai", theme: "crimson" },
      actors: [
        { slug: "hung-ba", x: 960, expr: "vui", exprChanges: [{ at: 12.8, expr: "ngac-nhien" }], action: "bounce", vfx: "?", vfxAt: 13.0 },
        { slug: "nhiep-phong", x: 520, scale: 0.86, showProp: false, expr: "binh-thuong", enterAt: 3.2, enterFrom: "left", label: "PHONG" },
        { slug: "bo-kinh-van", x: 1400, scale: 0.86, flip: true, showProp: false, expr: "gian", enterAt: 4.5, enterFrom: "right", label: "VÂN" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 5.5, scale: 1.08, x: 0, y: -18, dur: 1.8 },
        { at: 12.8, scale: 1.32, x: 0, y: -80, dur: 0.5, ease: "power4.out" }
      ],
      shakeAt: [12.9]
    },

    S03: {
      bg: "tiem-truyen-van-phong",
      header: {
        badge: "CODER KỂ CHUYỆN",
        title: "Phong Vân (1989) — Tác giả Mã Vinh Thành",
        chips: [
          { text: "1989", activeAt: 12.5 },
          { text: "Hơn 20 năm", activeAt: 15.0 },
          { text: "3 Phần • 600+ Kỳ", activeAt: 17.5 }
        ]
      },
      actors: [
        { slug: "coder-ke-chuyen", x: 580, expr: "vui", exprChanges: [{ at: 11.0, expr: "binh-thuong" }], action: "talk", label: "Coder Kể Chuyện" },
        { slug: "hoc-sinh-doc-truyen", x: 1280, flip: true, expr: "vui", exprChanges: [{ at: 8.5, expr: "ngac-nhien" }], action: "bounce", enterAt: 3.5, enterFrom: "right", vfx: "!", vfxAt: 8.6, label: "Thế hệ 8x, 9x" }
      ],
      camera: [
        { at: 0, scale: 1.15, x: 150, y: -35 },
        { at: 3.4, scale: 1.0, x: 0, y: 0, dur: 1.2 },
        { at: 12.0, scale: 1.08, x: -40, y: -15, dur: 1.8 }
      ]
    },

    S04: {
      bg: "giay-ke-o-kem",
      splitScreen: true,
      header: { badge: "PHONG CÁCH", title: "Manga Nhật Bản vs. Manhua Hồng Kông" },
      actors: [
        { slug: "hoc-sinh-doc-truyen", x: 480, expr: "binh-thuong", action: "idle", label: "Manga Nhật" },
        { slug: "bo-kinh-van", x: 1440, flip: true, scale: 1.1, showProp: false, expr: "gian", action: "attack", actionAt: 9.5, label: "Manhua Hồng Kông" }
      ],
      cards: [{ type: "manga-vs-manhua", at: 0.4, end: d("S04") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 9.2, scale: 1.16, x: -120, y: -25, dur: 0.9 },
        { at: 14.5, scale: 1.04, x: 0, y: 0, dur: 1.2 }
      ],
      shakeAt: [9.75]
    },

    S05: {
      bg: "co-thu-tien-tri",
      header: { badge: "CÂU HỎI TRUNG TÂM", title: "Pha ấm trà & Đi tìm câu trả lời xuyên suốt" },
      actors: [
        { slug: "coder-ke-chuyen", x: 520, expr: "vui", exprChanges: [{ at: 12.0, expr: "binh-thuong" }], action: "talk", label: "Coder Kể Chuyện" },
        { slug: "hung-ba", x: 1380, flip: true, expr: "gian", enterAt: 12.2, enterFrom: "right", action: "guard", label: "Hùng Bá" }
      ],
      cards: [{ type: "balance-scale", at: 12.4, end: d("S05") - 0.2, opts: { tilt: 0 } }],
      camera: [
        { at: 0, scale: 1.1, x: 100, y: -20 },
        { at: 6.0, scale: 1.0, x: 0, y: 0, dur: 1.5 },
        { at: 12.4, scale: 1.06, x: 0, y: -12, dur: 1.4 }
      ]
    },

    // ==================== HỒI 1: GIẢI NGHĨA PHONG VÂN & SẤM TRUYỀN ====================
    S06: {
      bg: "giay-ke-o-kem",
      header: { badge: "HỒI 1", title: "Giải nghĩa 'Phong Vân' — Cách chơi chữ của Mã Vinh Thành" },
      actors: [
        { slug: "nhiep-phong", x: 640, showProp: false, expr: "vui", enterAt: 14.0, enterFrom: "left", action: "idle", label: "PHONG (Gió)" },
        { slug: "bo-kinh-van", x: 1280, flip: true, showProp: false, expr: "gian", enterAt: 15.2, enterFrom: "right", action: "guard", label: "VÂN (Mây)" }
      ],
      cards: [{ type: "hanzi-phong-van", at: 1.8, end: d("S06") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 14.0, scale: 1.08, x: 0, y: -15, dur: 1.6 },
        { at: 26.0, scale: 1.14, x: 0, y: -30, dur: 2.0 }
      ]
    },

    S07: {
      bg: "thien-ha-hoi-san-dien",
      header: { badge: "THIÊN HẠ HỘI", title: "Bang chủ Hùng Bá & Ba môn tuyệt kỹ" },
      actors: [
        { slug: "hung-ba", x: 960, scale: 1.08, expr: "gian", action: "attack", actionAt: 10.5, label: "Hùng Bá — Thiên Hạ Hội" }
      ],
      cards: [{ type: "tam-phan-triangle", at: 7.8, end: d("S07") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 7.8, scale: 1.12, x: 0, y: -25, dur: 1.4 },
        { at: 15.5, scale: 1.22, x: 0, y: -55, dur: 1.6 }
      ],
      shakeAt: [10.8]
    },

    S08: {
      bg: "dinh-nui-vo-lam",
      header: { badge: "LỜI TIÊN TRI", title: "Hùng Bá hỏi Nê Bồ Tát — Hai câu sấm truyền" },
      actors: [
        { slug: "hung-ba", x: 560, expr: "gian", exprChanges: [{ at: 12.0, expr: "vui" }, { at: 23.0, expr: "ngac-nhien" }], action: "guard", label: "Hùng Bá" },
        { slug: "ne-bo-tat", x: 1360, flip: true, expr: "nham", action: "talk", label: "Nê Bồ Tát" }
      ],
      cards: [{ type: "prophecy-two-verses", at: 9.5, end: d("S08") - 0.2 }],
      camera: [
        { at: 0, scale: 1.02, x: 0, y: 0 },
        { at: 9.5, scale: 1.0, x: 0, y: 8, dur: 1.2 },
        { at: 21.5, scale: 1.12, x: -30, y: -15, dur: 1.8 }
      ]
    },

    S09: {
      bg: "giay-ke-o-kem",
      header: { badge: "GÓC NHÌN CODER", title: "Chỉ nghe phần mình muốn nghe — Ví dụ đi khám sức khỏe" },
      actors: [
        { slug: "coder-ke-chuyen", x: 520, expr: "binh-thuong", exprChanges: [{ at: 14.5, expr: "vui" }], action: "talk", label: "Coder Kể Chuyện" },
        { slug: "dong-nghiep-van-phong", x: 1360, flip: true, expr: "vui", enterAt: 13.5, enterFrom: "right", action: "bounce", label: "Bệnh nhân vui tính" }
      ],
      cards: [{ type: "health-check-gag", at: 13.8, end: d("S09") - 0.2 }],
      camera: [
        { at: 0, scale: 1.12, x: 120, y: -25 },
        { at: 7.5, scale: 1.02, x: 40, y: 0, dur: 1.4 },
        { at: 13.8, scale: 1.0, x: 0, y: 0, dur: 1.0 }
      ]
    },

    // ==================== HỒI 2: BA ĐỒ ĐỆ & CHIA SOURCE CODE ====================
    S10: {
      bg: "tuyet-son-quyet-dau",
      header: { badge: "HỒI 2 • ĐỒ ĐỆ #1", title: "Nhiếp Phong — Bắc Ẩm Cuồng Đao & Bệnh máu điên" },
      actors: [
        { slug: "nhiep-phong", x: 640, scale: 0.9, showProp: false, expr: "binh-thuong", action: "idle", label: "Nhiếp Phong" },
        { slug: "nhiep-nhan-vuong", x: 1260, flip: true, expr: "binh-thuong", exprChanges: [{ at: 8.5, expr: "gian" }], action: "attack", actionAt: 9.2, vfx: "anger", vfxAt: 8.6, label: "Nhiếp Nhân Vương" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 8.5, scale: 1.24, x: -130, y: -45, dur: 0.9 }
      ],
      shakeAt: [9.45]
    },

    S11: {
      bg: "tuyet-son-quyet-dau",
      header: { badge: "ĐAO BĂNG VS KIẾM LỬA", title: "Quyết đấu định mệnh & 2 điều bắt buộc ghi nhớ" },
      actors: [
        { slug: "nhiep-nhan-vuong", x: 560, expr: "gian", action: "attack", actionAt: 3.5, exitAt: 13.2, label: "Tuyết Ẩm Đao" },
        { slug: "doan-soai", x: 1360, flip: true, expr: "gian", action: "attack", actionAt: 4.0, exitAt: 13.2, label: "Đoạn Soái (Hỏa Lân Kiếm)" },
        { slug: "coder-ke-chuyen", x: 960, expr: "binh-thuong", enterAt: 13.6, action: "talk", label: "Nhớ kỹ 2 gạch đầu dòng!" }
      ],
      cards: [{ type: "two-sticky-notes", at: 13.8, end: d("S11") - 0.2 }],
      camera: [
        { at: 0, scale: 1.02, x: 0, y: 0 },
        { at: 3.5, scale: 1.15, x: 0, y: -25, dur: 0.8 },
        { at: 13.5, scale: 1.0, x: 0, y: 0, dur: 0.9 }
      ],
      shakeAt: [3.8, 4.3]
    },

    S12: {
      bg: "thien-ha-hoi-san-dien",
      header: { badge: "ĐỒ ĐỆ #2 & #3", title: "Bộ Kinh Vân mang hận & Đại sư huynh Tần Sương" },
      actors: [
        { slug: "bo-kinh-van", x: 520, showProp: false, expr: "gian", action: "guard", label: "Bộ Kinh Vân" },
        { slug: "tan-suong", x: 960, expr: "binh-thuong", enterAt: 14.2, action: "idle", label: "Tần Sương (Đại đệ tử)" },
        { slug: "nhiep-phong", x: 1400, flip: true, showProp: false, expr: "vui", enterAt: 16.0, enterFrom: "right", action: "idle", label: "Nhiếp Phong" }
      ],
      camera: [
        { at: 0, scale: 1.24, x: 190, y: -45 },
        { at: 14.0, scale: 1.0, x: 0, y: 0, dur: 1.3 },
        { at: 22.0, scale: 1.06, x: 0, y: -15, dur: 2.0 }
      ]
    },

    S13: {
      bg: "dark-ide-coder",
      header: { badge: "GÓC NHÌN LẬP TRÌNH", title: "Chia võ công như chia source code / repo", theme: "dark" },
      actors: [
        { slug: "tan-suong", x: 480, expr: "binh-thuong", action: "idle", label: "suong.ts" },
        { slug: "bo-kinh-van", x: 960, showProp: false, expr: "gian", action: "idle", label: "van.ts" },
        { slug: "nhiep-phong", x: 1440, flip: true, showProp: false, expr: "binh-thuong", action: "idle", label: "phong.ts" }
      ],
      cards: [{ type: "coder-split-repo", at: 1.5, end: d("S13") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 11.0, scale: 1.07, x: 0, y: -15, dur: 1.8 },
        { at: 20.0, scale: 1.12, x: 0, y: -28, dur: 1.6 }
      ]
    },

    S14: {
      bg: "giay-ke-o-kem",
      splitScreen: true,
      header: { badge: "TRƯỞNG THÀNH", title: "Phong như gió nhẹ — Vân như mây đen trước bão" },
      actors: [
        { slug: "nhiep-phong", x: 520, showProp: false, expr: "vui", action: "bounce", label: "Nhiếp Phong — Thần Phong Đường" },
        { slug: "bo-kinh-van", x: 1400, flip: true, showProp: false, expr: "gian", action: "guard", label: "Bộ Kinh Vân — Bất Khốc Tử" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 3.5, scale: 1.18, x: 160, y: -35, dur: 1.2 },
        { at: 12.2, scale: 1.18, x: -160, y: -35, dur: 1.2 },
        { at: 18.0, scale: 1.0, x: 0, y: 0, dur: 1.0 }
      ]
    },

    S15: {
      bg: "thien-ha-hoi-san-dien",
      header: { badge: "ĐỈNH CAO", title: "Thiên Hạ Hội lên như diều & Cuộc chiến Phe Phong – Phe Vân" },
      actors: [
        { slug: "nhiep-phong", x: 480, showProp: false, expr: "vui", action: "idle", label: "Thần Phong Đường" },
        { slug: "hung-ba", x: 960, scale: 1.08, expr: "vui", action: "guard", label: "Hùng Bá" },
        { slug: "bo-kinh-van", x: 1440, flip: true, showProp: false, expr: "gian", action: "guard", label: "Phi Vân Đường" }
      ],
      cards: [{ type: "coin-phong-van", at: 16.5, end: d("S15") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 9.0, scale: 1.12, x: 0, y: -25, dur: 1.6 },
        { at: 16.5, scale: 1.02, x: 0, y: 0, dur: 1.2 },
        { at: 26.0, scale: 1.08, x: 0, y: -15, dur: 1.8 }
      ]
    },

    // ==================== HỒI 3: KHỔNG TỪ, VĂN SỬU SỬU & HÙNG BÁ ====================
    S16: {
      bg: "thien-ha-hoi-chieu-toi",
      header: { badge: "HỒI 3 • ÂM MƯU", title: "Nỗi sợ của Hùng Bá & Quân cờ Khổng Từ", theme: "crimson" },
      actors: [
        { slug: "hung-ba", x: 480, expr: "buon", exprChanges: [{ at: 6.0, expr: "gian" }], action: "guard", vfx: "sweat", vfxAt: 1.2, label: "Hùng Bá" },
        { slug: "khong-tu", x: 980, expr: "vui", enterAt: 11.5, action: "idle", vfx: "heart", vfxAt: 16.5, label: "Khổng Từ" },
        { slug: "bo-kinh-van", x: 1420, flip: true, showProp: false, expr: "gian", exprChanges: [{ at: 17.5, expr: "nham" }], enterAt: 14.5, enterFrom: "right", action: "idle", label: "Bộ Kinh Vân" }
      ],
      camera: [
        { at: 0, scale: 1.26, x: 200, y: -50 },
        { at: 11.2, scale: 1.0, x: 0, y: 0, dur: 1.3 },
        { at: 17.5, scale: 1.18, x: -110, y: -35, dur: 1.4 }
      ]
    },

    S17: {
      bg: "thien-ha-hoi-chieu-toi",
      tint: "rgba(95, 16, 22, 0.22)",
      header: { badge: "BI KỊCH", title: "Giọt thuốc độc vào chén trà & Cái chết của Khổng Từ", theme: "crimson" },
      actors: [
        { slug: "bo-kinh-van", x: 520, showProp: false, expr: "gian", exprChanges: [{ at: 13.5, expr: "ngac-nhien" }, { at: 17.5, expr: "buon" }], action: "attack", actionAt: 12.6, vfx: "tear", vfxAt: 18.0, label: "Bộ Kinh Vân" },
        { slug: "khong-tu", x: 960, expr: "buon", exprChanges: [{ at: 13.0, expr: "nham" }], action: "faint", actionAt: 13.2, label: "Khổng Từ" },
        { slug: "nhiep-phong", x: 1400, flip: true, showProp: false, expr: "ngac-nhien", exprChanges: [{ at: 16.0, expr: "buon" }], action: "cry", label: "Nhiếp Phong" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 12.6, scale: 1.24, x: 0, y: -45, dur: 0.6, ease: "power3.out" },
        { at: 20.5, scale: 1.04, x: 0, y: 0, dur: 2.0 }
      ],
      shakeAt: [12.95]
    },

    S18: {
      bg: "tiem-truyen-van-phong",
      header: { badge: "NGƯỜI CÓ LƯƠNG TÂM", title: "Văn Sửu Sửu phản chủ — Kẻ tấu hài nói ra sự thật" },
      actors: [
        { slug: "van-suu-suu", x: 580, expr: "vui", exprChanges: [{ at: 12.5, expr: "buon" }], action: "bounce", label: "Văn Sửu Sửu" },
        { slug: "tan-suong", x: 1280, flip: true, expr: "binh-thuong", exprChanges: [{ at: 14.5, expr: "ngac-nhien" }], enterAt: 11.5, enterFrom: "right", vfx: "!", vfxAt: 14.8, label: "Tần Sương" },
        { slug: "dong-nghiep-van-phong", x: 940, expr: "binh-thuong", enterAt: 26.5, exitAt: d("S18"), label: "Góc nhìn công sở" }
      ],
      camera: [
        { at: 0, scale: 1.18, x: 140, y: -35 },
        { at: 11.5, scale: 1.0, x: 0, y: 0, dur: 1.2 },
        { at: 25.5, scale: 1.08, x: 0, y: -15, dur: 1.5 }
      ]
    },

    S19: {
      bg: "thien-ha-hoi-chieu-toi",
      header: { badge: "HỢP LỰC", title: "Ma Ha Vô Lượng — Hùng Bá thua đúng câu thơ thứ hai", theme: "crimson" },
      actors: [
        { slug: "tan-suong", x: 380, scale: 0.92, expr: "gian", action: "guard" },
        { slug: "nhiep-phong", x: 640, showProp: false, expr: "gian", action: "attack", actionAt: 11.0, label: "Phong" },
        { slug: "bo-kinh-van", x: 900, showProp: false, expr: "gian", action: "attack", actionAt: 11.0, label: "Vân" },
        { slug: "hung-ba", x: 1420, flip: true, expr: "gian", exprChanges: [{ at: 21.5, expr: "ngac-nhien" }, { at: 23.2, expr: "buon" }], action: "defeat", actionAt: 21.8, label: "Hùng Bá" }
      ],
      cards: [{ type: "ma-ha-vo-luong", at: 14.0, end: d("S19") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 10.8, scale: 1.16, x: 40, y: -25, dur: 1.0 },
        { at: 21.5, scale: 1.28, x: -160, y: -50, dur: 0.6, ease: "power4.out" }
      ],
      shakeAt: [11.3, 21.7]
    },

    S20: {
      bg: "thien-ha-hoi-chieu-toi",
      header: { badge: "THIÊN HẠ ĐỆ NHẤT KIẾM", title: "Vô Danh xuất hiện — Người gác cổng của võ lâm" },
      actors: [
        { slug: "sat-thu-bong-den", x: 400, expr: "gian", action: "attack", actionAt: 2.0, exitAt: 10.0, label: "Thập Nhị Sát" },
        { slug: "vo-danh", x: 960, expr: "nham", enterAt: 7.0, action: "guard", label: "Vô Danh" },
        { slug: "hung-ba", x: 1460, flip: true, expr: "buon", action: "defeat", actionAt: 1.0, label: "Hùng Bá" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 7.2, scale: 1.24, x: 0, y: -45, dur: 1.1 },
        { at: 18.0, scale: 1.04, x: -40, y: -10, dur: 1.6 }
      ]
    },

    S21: {
      bg: "ho-truc-an-cu",
      header: { badge: "ẨN CƯ", title: "Phế võ công — Một ông già với đứa con gái ruột" },
      actors: [
        { slug: "hung-ba-an-cu", x: 740, expr: "nham", action: "idle", label: "Hùng Bá (Ẩn cư)" },
        { slug: "u-nhuoc", x: 1180, flip: true, expr: "vui", action: "idle", label: "U Nhược" }
      ],
      camera: [
        { at: 0, scale: 1.12, x: 0, y: -20 },
        { at: 4.5, scale: 1.0, x: 0, y: 0, dur: 3.5 }
      ]
    },

    S22: {
      bg: "ho-truc-an-cu",
      tint: "rgba(38, 16, 20, 0.28)",
      header: { badge: "KẾT CỤC HÙNG BÁ", title: "Tuyệt Thế Hảo Kiếm — Hai người con gái cùng số phận", theme: "crimson" },
      actors: [
        { slug: "bo-kinh-van", x: 480, showProp: true, expr: "gian", action: "attack", actionAt: 4.8, label: "Tuyệt Thế Hảo Kiếm" },
        { slug: "u-nhuoc", x: 980, flip: true, expr: "buon", exprChanges: [{ at: 5.5, expr: "nham" }], action: "faint", actionAt: 5.4, label: "U Nhược" },
        { slug: "hung-ba-an-cu", x: 1380, flip: true, expr: "ngac-nhien", exprChanges: [{ at: 8.5, expr: "buon" }, { at: 11.0, expr: "nham" }], action: "faint", actionAt: 11.2, vfx: "tear", vfxAt: 8.6, label: "Hùng Bá" }
      ],
      cards: [{ type: "khong-tu-unhuoc-mirror", at: 15.0, end: d("S22") - 0.2 }],
      camera: [
        { at: 0, scale: 1.04, x: 120, y: -15 },
        { at: 5.0, scale: 1.22, x: -40, y: -40, dur: 0.9 },
        { at: 15.0, scale: 1.0, x: 0, y: 0, dur: 1.5 }
      ],
      shakeAt: [5.15]
    },

    // ==================== HỒI 4: TUYỆT VÔ THẦN, LONG CỐT, PHONG NHẬP MA ====================
    S23: {
      bg: "co-thu-tien-tri",
      header: { badge: "HỒI 4 • QUY MÔ QUỐC GIA", title: "Tuyệt Vô Thần & Tuyệt Tâm xâm nhập Trung Nguyên" },
      actors: [
        { slug: "vo-danh", x: 380, scale: 0.9, expr: "gian", enterAt: 18.0, action: "guard" },
        { slug: "nhiep-phong", x: 640, scale: 0.9, showProp: true, expr: "gian", enterAt: 18.5, action: "guard" },
        { slug: "tuyet-vo-than", x: 1220, flip: true, expr: "gian", action: "guard", label: "Tuyệt Vô Thần" },
        { slug: "tuyet-tam", x: 1540, flip: true, scale: 0.92, expr: "binh-thuong", enterAt: 14.0, enterFrom: "right", label: "Tuyệt Tâm" }
      ],
      cards: [{ type: "dragon-vein-map", at: 10.0, end: 18.2 }],
      camera: [
        { at: 0, scale: 1.15, x: -110, y: -25 },
        { at: 10.0, scale: 1.0, x: 0, y: 0, dur: 1.4 },
        { at: 19.0, scale: 1.06, x: 0, y: -15, dur: 1.8 }
      ]
    },

    S24: {
      bg: "co-thu-tien-tri",
      tint: "rgba(48, 16, 16, 0.14)",
      header: { badge: "LONG CỐT", title: "Thiên Hoàng Đông Doanh & Âm mưu chặt Long Mạch", theme: "crimson" },
      actors: [
        { slug: "tuyet-vo-than", x: 660, expr: "gian", action: "guard", label: "Quân tiên phong" },
        { slug: "thien-hoang", x: 1260, flip: true, scale: 1.08, expr: "gian", action: "attack", actionAt: 12.0, label: "Thiên Hoàng Đông Doanh" }
      ],
      cards: [{ type: "dragon-vein-map", at: 3.0, end: d("S24") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 11.5, scale: 1.18, x: -80, y: -30, dur: 1.5 },
        { at: 20.0, scale: 1.05, x: 0, y: -10, dur: 1.8 }
      ],
      shakeAt: [12.3]
    },

    S25: {
      bg: "lang-van-quat-hang-da",
      header: { badge: "CÚ LẬT PHẦN 1", title: "Ma Đao + Máu Điên = Nhiếp Phong Nhập Ma", theme: "crimson" },
      actors: [
        { slug: "nhiep-phong", x: 640, showProp: true, expr: "buon", exitAt: 10.2, label: "Nhiếp Phong" },
        { slug: "nhiep-phong-nhap-ma", x: 640, showProp: true, expr: "gian", enterAt: 10.3, action: "attack", actionAt: 11.2, label: "PHONG NHẬP MA" },
        { slug: "thien-hoang", x: 1320, flip: true, expr: "vui", enterAt: 13.0, enterFrom: "right", label: "Thiên Hoàng" }
      ],
      cards: [{ type: "nhap-ma-formula", at: 7.5, end: d("S25") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 10.2, scale: 1.26, x: 140, y: -45, dur: 0.5, ease: "power4.out" },
        { at: 13.5, scale: 1.04, x: 0, y: 0, dur: 1.2 }
      ],
      shakeAt: [10.4, 11.5]
    },

    S26: {
      bg: "lang-van-quat-hang-da",
      header: { badge: "TÂM LÝ NHÂN VẬT", title: "Người cả đời chạy khỏi dòng máu của cha mình" },
      actors: [
        { slug: "nhiep-phong", x: 600, showProp: false, expr: "buon", exprChanges: [{ at: 28.0, expr: "ngac-nhien" }], action: "idle", vfx: "!", vfxAt: 28.2, label: "Nhiếp Phong" },
        { slug: "nhiep-nhan-vuong", x: 1320, flip: true, opacity: 0.72, expr: "gian", action: "guard", label: "Cái bóng trong gương" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 12.0, scale: 1.14, x: 80, y: -25, dur: 2.0 },
        { at: 26.5, scale: 1.26, x: 0, y: -45, dur: 1.4 }
      ]
    },

    S27: {
      bg: "thien-ha-hoi-san-dien",
      header: { badge: "NOTE #2 QUAY LẠI", title: "Đoạn Lãng — Con trai Đoạn Soái, bạn thuở nhỏ của Phong" },
      actors: [
        { slug: "nhiep-phong", x: 600, showProp: false, expr: "vui", action: "idle", label: "Được trọng dụng" },
        { slug: "doan-lang", x: 1320, flip: true, expr: "buon", exprChanges: [{ at: 16.0, expr: "gian" }], action: "guard", vfx: "anger", vfxAt: 16.5, label: "Đoạn Lãng (Hỏa Lân Kiếm)" }
      ],
      cards: [{ type: "two-sticky-notes", at: 4.0, end: 11.5, opts: { highlight: 2 } }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 12.0, scale: 1.22, x: -130, y: -40, dur: 1.5 }
      ]
    },

    S28: {
      bg: "lang-van-quat-hang-da",
      header: { badge: "LĂNG VÂN QUẬT", title: "Phá hủy Long Cốt & Thiên Hoàng tử trận", theme: "crimson" },
      actors: [
        { slug: "bo-kinh-van", x: 460, showProp: true, expr: "gian", action: "attack", actionAt: 3.0 },
        { slug: "tan-suong", x: 760, scale: 0.92, expr: "gian", action: "guard" },
        { slug: "doan-lang", x: 1140, flip: true, expr: "ngac-nhien", action: "defeat", actionAt: 3.4, exitAt: 6.4, label: "Đoạn Lãng" },
        { slug: "thien-hoang", x: 1420, flip: true, expr: "gian", exprChanges: [{ at: 9.0, expr: "ngac-nhien" }], action: "faint", actionAt: 9.2, enterAt: 6.2, label: "Thiên Hoàng" }
      ],
      camera: [
        { at: 0, scale: 1.02, x: 0, y: 0 },
        { at: 6.2, scale: 1.18, x: -90, y: -30, dur: 0.9 }
      ],
      shakeAt: [3.3, 9.1]
    },

    S29: {
      bg: "vach-nui-bien-may",
      header: { badge: "ĐỈNH CAO PHẦN 1", title: "Kỳ Lân Ma & Cú đẩy định mệnh trên vách núi" },
      actors: [
        { slug: "nhiep-phong-nhap-ma", x: 640, expr: "gian", action: "defeat", actionAt: 0.5, exitAt: 13.0, label: "Kỳ Lân Ma chiếm xác" },
        { slug: "nhiep-phong", x: 620, showProp: false, expr: "ngac-nhien", exprChanges: [{ at: 16.5, expr: "buon" }], enterAt: 13.1, action: "cry", label: "Nhiếp Phong tỉnh lại" },
        { slug: "bo-kinh-van", x: 1220, flip: true, showProp: false, expr: "gian", exprChanges: [{ at: 16.0, expr: "nham" }], action: "attack", actionAt: 12.2, moves: [{ at: 16.2, x: 1360, y: 1460, dur: 2.2 }], label: "Bộ Kinh Vân" }
      ],
      cards: [{ type: "cliff-ending-114", at: 19.0, end: d("S29") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 11.8, scale: 1.24, x: 0, y: -40, dur: 0.9 },
        { at: 18.8, scale: 1.0, x: 0, y: 0, dur: 1.4 }
      ],
      shakeAt: [12.5]
    },

    S30: {
      bg: "vach-nui-bien-may",
      header: { badge: "DƯ ÂM PHẦN 1", title: "Mây che cho gió, rồi tan đi" },
      actors: [
        { slug: "nhiep-phong", x: 740, showProp: false, expr: "buon", action: "idle", label: "Gió (Nhiếp Phong)" },
        { slug: "bo-kinh-van", x: 1220, flip: true, showProp: false, opacity: 0.72, expr: "nham", action: "float", label: "Mây (Bộ Kinh Vân)" }
      ],
      cards: [{ type: "cliff-ending-114", at: 14.0, end: d("S30") - 0.2 }],
      camera: [
        { at: 0, scale: 1.12, x: 0, y: -20 },
        { at: 10.0, scale: 1.0, x: 0, y: 0, dur: 3.0 }
      ]
    },

    // ==================== HỒI 5: PHẦN 2 — TRÁC SƠN, ĐẾ THÍCH THIÊN & ĐOẠN LÃNG ====================
    S31: {
      bg: "bo-song-ngu-dan",
      header: { badge: "HỒI 5 • PHẦN 2", title: "Hoài Không gặp ngư dân Trác Sơn — Yên bình chỉ khi quên" },
      actors: [
        { slug: "hoai-khong", x: 540, expr: "binh-thuong", exprChanges: [{ at: 14.0, expr: "ngac-nhien" }], action: "talk", vfx: "?", vfxAt: 14.2, label: "Hoài Không" },
        { slug: "trac-son", x: 1340, flip: true, expr: "nham", exprChanges: [{ at: 11.0, expr: "vui" }], action: "idle", exitAt: 22.0, label: "Trác Sơn (Ngư dân)" },
        { slug: "bo-kinh-van", x: 1340, flip: true, showProp: true, expr: "gian", enterAt: 22.2, exitAt: 33.5, label: "Bộ Kinh Vân trở lại" },
        { slug: "coder-ke-chuyen", x: 960, expr: "vui", enterAt: 25.5, action: "talk" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 13.5, scale: 1.2, x: -120, y: -35, dur: 1.4 },
        { at: 24.0, scale: 1.02, x: 0, y: 0, dur: 1.6 },
        { at: 34.0, scale: 1.1, x: 0, y: -15, dur: 2.0 }
      ]
    },

    S32: {
      bg: "thien-mon-bang-tuyet",
      header: { badge: "PHẢN DIỆN PHẦN 2", title: "Đế Thích Thiên — Thân phận thật Từ Phúc bất tử" },
      actors: [
        { slug: "de-thich-thien", x: 960, scale: 1.08, expr: "nham", exprChanges: [{ at: 16.0, expr: "vui" }], action: "float", label: "Đế Thích Thiên (Từ Phúc)" }
      ],
      cards: [{ type: "tu-phuc-timeline", at: 6.5, end: d("S32") - 0.2 }],
      camera: [
        { at: 0, scale: 1.18, x: 0, y: -40 },
        { at: 6.5, scale: 1.0, x: 0, y: 0, dur: 1.4 },
        { at: 22.0, scale: 1.14, x: 0, y: -25, dur: 2.2 }
      ]
    },

    S33: {
      bg: "thien-mon-bang-tuyet",
      header: { badge: "ĐỒ LONG", title: "Bảy thần binh giết rồng — Long Nguyên vỡ bảy mảnh" },
      actors: [
        { slug: "nhiep-phong", x: 480, showProp: true, expr: "gian", action: "attack", actionAt: 6.8 },
        { slug: "bo-kinh-van", x: 820, showProp: true, expr: "gian", action: "attack", actionAt: 7.0 },
        { slug: "de-thich-thien", x: 1400, flip: true, expr: "gian", exprChanges: [{ at: 10.2, expr: "ngac-nhien" }], action: "defeat", actionAt: 10.4, label: "Đế Thích Thiên" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 7.0, scale: 1.16, x: 0, y: -25, dur: 1.0 }
      ],
      shakeAt: [7.2, 10.5]
    },

    S34: {
      bg: "thien-mon-bang-tuyet",
      tint: "rgba(95, 16, 16, 0.22)",
      header: { badge: "CÚ ĐÂM SAU LƯNG", title: "Đoạn Lãng đoạt 2 mảnh Long Nguyên & Kết cục", theme: "crimson" },
      actors: [
        { slug: "nhiep-phong", x: 460, showProp: true, expr: "gian", action: "attack", actionAt: 9.8 },
        { slug: "bo-kinh-van", x: 780, showProp: true, expr: "gian", action: "attack", actionAt: 9.8 },
        { slug: "doan-lang", x: 1360, flip: true, scale: 1.08, expr: "vui", exprChanges: [{ at: 10.2, expr: "ngac-nhien" }], action: "defeat", actionAt: 10.4, vfx: "!", vfxAt: 2.2, label: "ĐOẠN LÃNG!" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 2.2, scale: 1.28, x: -160, y: -50, dur: 0.45, ease: "power4.out" },
        { at: 9.6, scale: 1.06, x: 0, y: -15, dur: 0.8 }
      ],
      shakeAt: [2.3, 10.2]
    },

    S35: {
      bg: "giay-ke-o-kem",
      header: { badge: "GÓC NHÌN CODER", title: "Nhân vật đáng thương nhất — Hội chứng luôn đứng thứ hai" },
      actors: [
        { slug: "nhiep-phong", x: 520, showProp: false, expr: "vui", action: "idle", label: "#1 Nhiếp Phong" },
        { slug: "doan-lang", x: 960, showProp: false, expr: "buon", action: "idle", label: "#2 Đoạn Lãng" },
        { slug: "dong-nghiep-van-phong", x: 1420, flip: true, expr: "buon", enterAt: 26.5, enterFrom: "right", action: "idle", label: "Đồng nghiệp đứng #2" }
      ],
      cards: [{ type: "second-place-podium", at: 2.0, end: d("S35") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 14.0, scale: 1.16, x: 0, y: -30, dur: 1.8 },
        { at: 26.5, scale: 1.02, x: -40, y: 0, dur: 1.4 }
      ]
    },

    S36: {
      bg: "tuyet-son-quyet-dau",
      tint: "rgba(115, 175, 215, 0.20)",
      header: { badge: "HẾT PHẦN 2", title: "Phong Vân băng phong — Võ lâm yên bình 10 năm" },
      actors: [
        { slug: "nhiep-phong", x: 760, showProp: false, expr: "nham", action: "idle", label: "Nhiếp Phong" },
        { slug: "bo-kinh-van", x: 1160, flip: true, showProp: false, expr: "nham", action: "idle", label: "Bộ Kinh Vân" }
      ],
      camera: [
        { at: 0, scale: 1.08, x: 0, y: -15 },
        { at: 0.4, scale: 1.0, x: 0, y: 0, dur: d("S36") - 0.5 }
      ]
    },

    // ==================== HỒI 6: PHẦN 3 — THẾ HỆ CON CÁI & HỒI KẾT 20 NĂM ====================
    S37: {
      bg: "chien-truong-u-toi",
      header: { badge: "HỒI 6 • PHẦN 3", title: "Thế hệ con cái — Vòng lặp mới đẫm máu cha ông", theme: "crimson" },
      actors: [
        { slug: "than-phong", x: 480, expr: "gian", action: "guard", label: "Thần Phong" },
        { slug: "bo-thien", x: 960, expr: "binh-thuong", action: "guard", label: "Bộ Thiên" },
        { slug: "dich-phong", x: 1440, flip: true, expr: "vui", action: "idle", label: "Dịch Phong" }
      ],
      cards: [{ type: "gen-f2-tree", at: 2.0, end: d("S37") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 12.0, scale: 1.1, x: 0, y: -20, dur: 2.0 },
        { at: 22.0, scale: 1.02, x: 0, y: 0, dur: 1.8 }
      ]
    },

    S38: {
      bg: "kiem-phong-nut-troi",
      header: { badge: "KIẾM PHONG", title: "Tuyệt Tâm 'Chủ Công' & Quyết đấu mở cửa Kiếm Giới", theme: "dark" },
      actors: [
        { slug: "tuyet-tam", x: 960, expr: "vui", exitAt: 7.4, label: "Tuyệt Tâm ('Chủ Công')" },
        { slug: "vo-danh-gia", x: 560, expr: "nham", enterAt: 7.6, action: "attack", actionAt: 9.0, label: "Vô Danh" },
        { slug: "mo-ung-hung", x: 1360, flip: true, expr: "gian", enterAt: 7.6, action: "faint", actionAt: 11.8, label: "Mộ Ứng Hùng" }
      ],
      camera: [
        { at: 0, scale: 1.18, x: 0, y: -35 },
        { at: 7.5, scale: 1.0, x: 0, y: 0, dur: 0.9 },
        { at: 14.5, scale: 1.14, x: 0, y: -30, dur: 1.6 }
      ],
      shakeAt: [9.3, 14.8]
    },

    S39: {
      bg: "ho-luan-khuyen-dem",
      header: { badge: "HỒ LUÂN KHUYÊN", title: "Đánh Thập Ma — Nhưng người gác cổng nay đã già", theme: "dark" },
      actors: [
        { slug: "vo-danh-gia", x: 640, expr: "buon", action: "guard", label: "Vô Danh (Đã già)" },
        { slug: "sat-thu-bong-den", x: 1180, flip: true, expr: "gian", action: "attack", actionAt: 3.0, exitAt: 10.5, label: "Thập Ma" },
        { slug: "dich-phong", x: 1440, flip: true, expr: "vui", enterAt: 6.8, enterFrom: "right", label: "Dịch Phong" }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 10.5, scale: 1.24, x: 140, y: -45, dur: 1.5 }
      ]
    },

    S40: {
      bg: "chien-truong-u-toi",
      tint: "rgba(35, 8, 12, 0.30)",
      header: { badge: "PHẦN 3 U TỐI NHẤT", title: "Thiên Thu Đại Kiếp — Bi kịch Dịch Phong & Bộ Thiên", theme: "crimson" },
      actors: [
        { slug: "dich-phong", x: 460, expr: "gian", action: "attack", actionAt: 14.5, label: "Dịch Phong" },
        { slug: "bo-thien", x: 860, expr: "ngac-nhien", action: "faint", actionAt: 15.0, label: "Bộ Thiên" },
        { slug: "bo-kinh-van", x: 1180, showProp: true, expr: "gian", exprChanges: [{ at: 26.0, expr: "buon" }], enterAt: 18.0, action: "guard", label: "Bộ Kinh Vân" },
        { slug: "lien-thanh-chi", x: 1520, flip: true, expr: "gian", action: "guard", label: "Liên Thành Chí" }
      ],
      cards: [{ type: "part3-three-factions", at: 1.5, end: 13.0 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 14.2, scale: 1.18, x: 110, y: -30, dur: 0.9 },
        { at: 23.0, scale: 1.12, x: -70, y: -20, dur: 1.6 }
      ],
      shakeAt: [14.8]
    },

    S41: {
      bg: "bach-long-khe-thien-lac",
      header: { badge: "KHÉP LẠI 20 NĂM", title: "Trận Bạch Long Khê & Vô Danh an nghỉ thôn Thiên Lạc" },
      actors: [
        { slug: "nhiep-phong", x: 480, showProp: true, expr: "gian", exitAt: 7.5 },
        { slug: "bo-kinh-van", x: 780, showProp: true, expr: "gian", exitAt: 7.5 },
        { slug: "lien-thanh-chi", x: 1360, flip: true, expr: "ngac-nhien", action: "faint", actionAt: 4.5, exitAt: 7.5 },
        { slug: "vo-danh-gia", x: 960, expr: "nham", enterAt: 7.8, action: "idle", label: "Vô Danh — Thôn Thiên Lạc" }
      ],
      camera: [
        { at: 0, scale: 1.06, x: 0, y: -15 },
        { at: 7.8, scale: 1.15, x: 0, y: -25, dur: 1.5 },
        { at: 11.5, scale: 1.0, x: 0, y: 0, dur: 2.0 }
      ],
      shakeAt: [4.2]
    },

    // ==================== HỒI 7: GIẢI ĐÁP CÂU HỎI TRUNG TÂM ====================
    S42: {
      bg: "giay-ke-o-kem",
      header: { badge: "HỒI 7 • GIẢI ĐÁP", title: "Lời tiên tri hay do chính Hùng Bá tự tạo ra?" },
      actors: [
        { slug: "nhiep-phong", x: 480, showProp: false, expr: "binh-thuong", label: "Nhiếp Phong" },
        { slug: "bo-kinh-van", x: 960, showProp: false, expr: "gian", label: "Bộ Kinh Vân" },
        { slug: "tan-suong", x: 1440, flip: true, expr: "buon", label: "Tần Sương" }
      ],
      cards: [
        { type: "balance-scale", at: 0.4, end: 9.0, opts: { tilt: 11, answer: "ĐÁP ÁN: CHÍNH HÙNG BÁ TỰ TẠO RA!" } },
        { type: "loyalty-checklist", at: 9.4, end: d("S42") - 0.2 }
      ],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 10.0, scale: 1.06, x: 0, y: -12, dur: 1.8 },
        { at: 24.0, scale: 1.12, x: 0, y: -24, dur: 2.0 }
      ]
    },

    S43: {
      bg: "dark-ide-coder",
      header: { badge: "LỜI TIÊN TRI TỰ ỨNG NGHIỆM", title: "Nỗi sợ tạo ra sự phản bội — Hiện tượng Retry Storm", theme: "dark" },
      actors: [
        { slug: "coder-ke-chuyen", x: 520, expr: "binh-thuong", exprChanges: [{ at: 19.0, expr: "ngac-nhien" }], action: "talk", label: "Client (Retry liên tục)" },
        { slug: "hung-ba", x: 1400, flip: true, expr: "gian", exprChanges: [{ at: 27.5, expr: "ngac-nhien" }], action: "defeat", actionAt: 28.0, vfx: "!", vfxAt: 27.6, label: "Server (Quá tải thật!)" }
      ],
      cards: [{ type: "retry-storm-ide", at: 16.5, end: d("S43") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 16.5, scale: 1.06, x: 0, y: -15, dur: 1.4 },
        { at: 27.5, scale: 1.2, x: -90, y: -35, dur: 0.6 }
      ],
      shakeAt: [27.8]
    },

    S44: {
      bg: "vach-nui-bien-may",
      header: { badge: "THÔNG ĐIỆP CỐT LÕI", title: "Ba thế hệ làm quân cờ — Và khoảnh khắc duy nhất phá vỡ nó" },
      actors: [
        { slug: "nhiep-phong", x: 740, showProp: false, expr: "buon", action: "idle", label: "Nhiếp Phong" },
        { slug: "bo-kinh-van", x: 1220, flip: true, showProp: false, expr: "nham", action: "float", label: "Người phá vòng lặp" }
      ],
      cards: [{ type: "three-gen-cycle", at: 1.0, end: 18.0 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 18.5, scale: 1.22, x: 0, y: -45, dur: 2.2 }
      ]
    },

    // ==================== HỒI 8: PHIM 1998, CÂU HỎI BÌNH LUẬN & OUTRO ====================
    S45: {
      bg: "tiem-truyen-van-phong",
      header: { badge: "HỒI 8 • CHUYỂN THỂ", title: "Phong Vân 1998 — Bom tấn kỹ xảo máy tính Hồng Kông" },
      actors: [
        { slug: "bo-kinh-van", x: 500, showProp: true, expr: "gian", label: "Trịnh Y Kiện" },
        { slug: "nhiep-phong", x: 960, showProp: true, expr: "binh-thuong", label: "Quách Phú Thành" },
        { slug: "hung-ba", x: 1420, flip: true, expr: "gian", label: "Thiên Diệp Chân Nhất" }
      ],
      cards: [{ type: "movie-1998-card", at: 5.5, end: d("S45") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 14.0, scale: 1.1, x: 0, y: -20, dur: 2.0 },
        { at: 26.0, scale: 1.02, x: 0, y: 0, dur: 2.0 }
      ]
    },

    S46: {
      bg: "giay-ke-o-kem",
      header: { badge: "PHIM VS TRUYỆN", title: "2 tiếng điện ảnh không thể chứa hết 600+ kỳ truyện" },
      actors: [
        { slug: "coder-ke-chuyen", x: 960, expr: "vui", action: "talk", label: "Coder Kể Chuyện" }
      ],
      cards: [{ type: "movie-vs-comic-size", at: 1.0, end: d("S46") - 0.2 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 8.5, scale: 1.12, x: 0, y: -25, dur: 1.8 }
      ]
    },

    S47: {
      bg: "giay-ke-o-kem",
      header: {
        badge: "CODER KỂ CHUYỆN",
        title: "Đăng ký kênh & Bật chuông thông báo nhé các bác!",
        chips: [
          { text: "👍 Like & Bình luận", activeAt: 2.0 },
          { text: "🔴 Đăng ký kênh", activeAt: 16.5 },
          { text: "🔔 Bật chuông", activeAt: 18.5 }
        ]
      },
      actors: [
        { slug: "nhiep-phong", x: 460, showProp: true, expr: "vui", action: "idle", label: "PHE PHONG" },
        { slug: "coder-ke-chuyen", x: 960, expr: "vui", action: "bounce", label: "Hẹn gặp lại các bác!" },
        { slug: "bo-kinh-van", x: 1460, flip: true, showProp: true, expr: "gian", exprChanges: [{ at: 18.0, expr: "nham" }], action: "guard", label: "PHE VÂN" }
      ],
      cards: [{ type: "outro-questions", at: 2.2, end: d("S47") - 0.3 }],
      camera: [
        { at: 0, scale: 1.0, x: 0, y: 0 },
        { at: 14.0, scale: 1.08, x: 0, y: -15, dur: 2.0 }
      ]
    }
  };
}
