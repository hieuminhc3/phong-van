/**
 * Thư viện thẻ đồ họa, đạo cụ vector & infographic đồng bộ viền #3A2418
 * cho các cảnh kể chuyện đặc trưng trong Phong Vân (Coder Kể Chuyện).
 */
window.StoryGraphics = (() => {
  const INK = "#3A2418";

  const TEMPLATES = {
    "prophecy-carp-dragon": () => `
      <div class="gfx-card parchment" style="left:520px;top:175px;width:880px;text-align:center;">
        <div class="gfx-title" style="color:#8a2424;">CUỘN THƠ NÊ BỒ TÁT — CÂU THỨ NHẤT</div>
        <svg viewBox="0 0 800 180" width="800" height="180" style="display:block;margin:6px auto;">
          <rect x="20" y="96" width="190" height="58" rx="29" fill="#9ec2ba" stroke="${INK}" stroke-width="4"/>
          <ellipse cx="115" cy="112" rx="46" ry="22" fill="#e8b931" stroke="${INK}" stroke-width="4"/>
          <polygon points="68,112 42,96 42,128" fill="#e8b931" stroke="${INK}" stroke-width="4"/>
          <circle cx="142" cy="106" r="5" fill="${INK}"/>
          <path d="M230 112 C285 60, 325 60, 380 96" fill="none" stroke="#4a7c9b" stroke-width="8" stroke-linecap="round"/>
          <polygon points="392,102 366,80 374,114" fill="#4a7c9b"/>
          <text x="305" y="54" text-anchor="middle" font-family="Outfit,sans-serif" font-size="22" font-weight="800" fill="#4a7c9b">GẶP PHONG VÂN</text>
          <path d="M430 120 C485 42, 565 140, 640 62 C680 28, 725 42, 756 66" fill="none" stroke="#d4a441" stroke-width="26" stroke-linecap="round"/>
          <path d="M430 120 C485 42, 565 140, 640 62 C680 28, 725 42, 756 66" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="754" cy="64" r="24" fill="#e8b931" stroke="${INK}" stroke-width="4"/>
          <circle cx="762" cy="58" r="5" fill="${INK}"/>
          <text x="595" y="158" text-anchor="middle" font-family="Outfit,sans-serif" font-size="22" font-weight="800" fill="#8a2424">HÓA RỒNG</text>
        </svg>
        <div class="gfx-body">“Kim lân khởi thị trì trung vật, nhất ngộ phong vân tiện hóa long.”</div>
      </div>`,

    "prophecy-two-verses": () => `
      <div class="gfx-card parchment" style="left:290px;top:160px;width:1340px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
          <div style="background:#fbf5e6;border:3px solid #d4a441;border-radius:16px;padding:18px;">
            <div style="font-size:20px;font-weight:800;color:#9e6b16;margin-bottom:6px;">CÂU 1 — GẶP THỜI HÓA RỒNG</div>
            <div style="font-size:23px;font-weight:800;margin-bottom:8px;">“Kim lân khởi thị trì trung vật,<br/>nhất ngộ phong vân tiện hóa long.”</div>
            <div style="font-size:19px;color:#5c4534;">Cá chép vàng không nằm mãi trong ao, gặp gió mây là hóa rồng.</div>
          </div>
          <div style="background:#2d2224;border:3px solid #e05347;border-radius:16px;padding:18px;color:#fff2eb;">
            <div style="font-size:20px;font-weight:800;color:#ff8577;margin-bottom:6px;">CÂU 2 — MẮC CẠN NƯỚC NÔNG</div>
            <div style="font-size:23px;font-weight:800;margin-bottom:8px;">“Cửu tiêu long ngâm kinh thiên biến,<br/><span style="color:#ffd166;">phong vân tế hội thiển thủy du</span>.”</div>
            <div style="font-size:19px;color:#e8d2cc;">Khi gió mây hội tụ, rồng lại phải bơi ở chỗ nước nông.</div>
          </div>
        </div>
      </div>`,

    "manga-vs-manhua": () => `
      <div class="gfx-card" style="left:170px;top:165px;width:720px;background:#fafaf8;">
        <div class="gfx-title" style="color:#262626;">MANGA NHẬT BẢN</div>
        <div class="gfx-body" style="color:#404040;">• In đen trắng, nhiều khung ô nhỏ<br/>• Nét vẽ mảnh, nhân vật mắt to<br/>• Tập trung biểu cảm & thoại gọn</div>
      </div>
      <div class="gfx-card" style="left:1030px;top:165px;width:720px;background:#fff1e0;border-color:#9e2a2b;">
        <div class="gfx-title" style="color:#9e2a2b;">MANHUA HỒNG KÔNG (PHONG VÂN)</div>
        <div class="gfx-body" style="color:#3a2418;">• In màu rực rỡ, nét bút đậm uy lực<br/>• Cơ bắp cuồn cuộn, chiêu thức tên thật kêu<br/>• <b>1 cú đánh chiếm trọn cả trang giấy!</b></div>
      </div>`,

    "balance-scale": (opts = {}) => {
      const tilt = opts.tilt || 0;
      const answer = opts.answer || "ĐỊNH MỆNH  hay  TỰ HÙNG BÁ TẠO RA?";
      return `
      <div class="gfx-card parchment" style="left:460px;top:165px;width:1000px;text-align:center;">
        <div class="gfx-title" style="color:#8a2424;">${answer}</div>
        <svg viewBox="0 0 900 180" width="900" height="175" style="display:block;margin:0 auto;">
          <line x1="450" y1="25" x2="450" y2="155" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
          <rect x="370" y="150" width="160" height="18" rx="9" fill="#d4a441" stroke="${INK}" stroke-width="4"/>
          <g transform="rotate(${tilt} 450 48)">
            <line x1="170" y1="48" x2="730" y2="48" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
            <rect x="85" y="84" width="210" height="52" rx="14" fill="#d9c69e" stroke="${INK}" stroke-width="4"/>
            <text x="190" y="117" text-anchor="middle" font-family="Outfit,sans-serif" font-size="22" font-weight="800" fill="${INK}">ĐỊNH MỆNH</text>
            <rect x="605" y="84" width="210" height="52" rx="14" fill="${tilt > 0 ? "#e05347" : "#d9c69e"}" stroke="${INK}" stroke-width="4"/>
            <text x="710" y="117" text-anchor="middle" font-family="Outfit,sans-serif" font-size="22" font-weight="800" fill="${tilt > 0 ? "#fffaf5" : INK}">TỰ TẠO RA</text>
          </g>
        </svg>
      </div>`;
    },

    "hanzi-phong-van": () => `
      <div class="gfx-card parchment" style="left:360px;top:165px;width:1200px;text-align:center;">
        <div style="display:flex;justify-content:space-around;align-items:center;gap:24px;">
          <div style="background:#e6f2f8;border:3px solid #4a7c9b;border-radius:18px;padding:16px 36px;">
            <div style="font-size:66px;font-weight:900;color:#233d4d;line-height:1.05;">風</div>
            <div style="font-size:24px;font-weight:800;color:#4a7c9b;">PHONG = GIÓ</div>
          </div>
          <div style="font-size:44px;font-weight:900;color:#8a2424;">+</div>
          <div style="background:#f5e6e6;border:3px solid #9e2a2b;border-radius:18px;padding:16px 36px;">
            <div style="font-size:66px;font-weight:900;color:#4a1617;line-height:1.05;">雲</div>
            <div style="font-size:24px;font-weight:800;color:#9e2a2b;">VÂN = MÂY</div>
          </div>
          <div style="font-size:44px;font-weight:900;color:#8a2424;">→</div>
          <div style="background:#fbf1d4;border:3px solid #d4a441;border-radius:18px;padding:16px 28px;text-align:left;">
            <div style="font-size:26px;font-weight:900;color:#8a2424;">風雲際會</div>
            <div style="font-size:20px;font-weight:700;">Phong Vân Tế Hội:<br/>Gặp đúng thời, đúng người!</div>
          </div>
        </div>
      </div>`,

    "tam-phan-triangle": () => `
      <div class="gfx-card parchment" style="left:440px;top:160px;width:1040px;text-align:center;">
        <div class="gfx-title" style="color:#3b2645;">TAM PHÂN QUY NGUYÊN KHÍ (3 MẢNH → 1 GỐC)</div>
        <div style="display:flex;justify-content:space-between;gap:16px;margin-top:12px;">
          <div style="flex:1;background:#e4edf5;border:3px solid #526d82;border-radius:14px;padding:14px;font-weight:800;">❄️ Thiên Sương Quyền<br/><span style="font-size:18px;font-weight:600;">Tần Sương</span></div>
          <div style="flex:1;background:#f5e4e4;border:3px solid #9e2a2b;border-radius:14px;padding:14px;font-weight:800;">☁️ Bài Vân Chưởng<br/><span style="font-size:18px;font-weight:600;">Bộ Kinh Vân</span></div>
          <div style="flex:1;background:#e0f2f7;border:3px solid #4a7c9b;border-radius:14px;padding:14px;font-weight:800;">🌪️ Phong Thần Cước<br/><span style="font-size:18px;font-weight:600;">Nhiếp Phong</span></div>
        </div>
      </div>`,

    "health-check-gag": () => `
      <div class="gfx-card" style="left:490px;top:165px;width:940px;">
        <div class="gfx-title">KẾT QUẢ KHÁM SỨC KHỎE (CHỈ NGHE PHẦN MUỐN NGHE)</div>
        <div style="display:flex;gap:20px;margin-top:10px;">
          <div style="flex:1;background:#dcfce7;border:3px solid #15803d;border-radius:14px;padding:14px;color:#14532d;font-weight:800;font-size:22px;">✅ TIM: KHỎE!<br/><span style="font-size:18px;font-weight:600;">→ Về khoe vợ ngay</span></div>
          <div style="flex:1;background:#fee2e2;border:3px dashed #b91c1c;border-radius:14px;padding:14px;color:#7f1d1d;font-weight:800;font-size:22px;opacity:0.65;">⚠️ GAN: CÓ VẤN ĐỀ<br/><span style="font-size:18px;font-weight:600;">→ Lờ đi như chưa nghe...</span></div>
        </div>
      </div>`,

    "two-sticky-notes": (opts = {}) => {
      const hi = opts.highlight || 0;
      return `
      <div style="position:absolute;left:430px;top:170px;width:1060px;display:flex;gap:34px;justify-content:center;">
        <div class="gfx-card" style="position:relative;width:470px;background:#fef08a;border-color:${hi === 1 ? "#dc2626" : INK};box-shadow:0 10px 0 rgba(58,36,24,0.2);">
          <div class="gfx-title" style="color:#991b1b;">📌 NOTE 1 — GHI NHỚ</div>
          <div class="gfx-body"><b>Bệnh máu điên (Phong Huyết)</b><br/>Tức giận cực điểm → Mạnh gấp bội nhưng mất hết lý trí!</div>
        </div>
        <div class="gfx-card" style="position:relative;width:470px;background:#fef08a;border-color:${hi === 2 ? "#dc2626" : INK};box-shadow:0 10px 0 rgba(58,36,24,0.2);">
          <div class="gfx-title" style="color:#991b1b;">📌 NOTE 2 — GHI NHỚ</div>
          <div class="gfx-body"><b>Cái tên: Đoạn Soái</b><br/>Kiếm khách Hỏa Lân Kiếm — mối thù sẽ quay lại rất đau!</div>
        </div>
      </div>`;
    },

    "coder-split-repo": () => `
      <div class="gfx-card dark-ide" style="left:330px;top:160px;width:1260px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #334155;padding-bottom:10px;margin-bottom:14px;">
          <span style="color:#facc15;font-weight:800;font-size:22px;">📁 repo: thien-ha-hoi / tam-phan-quy-nguyen-khi</span>
          <span style="background:#166534;color:#bbf7d0;padding:4px 12px;border-radius:8px;font-size:18px;font-weight:700;">ADMIN: HÙNG BÁ</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;font-size:19px;">
          <div style="background:#0f172a;border:2px solid #38bdf8;border-radius:12px;padding:12px;">
            <div style="color:#38bdf8;font-weight:800;">suong.ts</div>
            <div style="color:#94a3b8;margin-top:4px;">Access: Tần Sương<br/>🔒 van.ts, phong.ts</div>
          </div>
          <div style="background:#0f172a;border:2px solid #f87171;border-radius:12px;padding:12px;">
            <div style="color:#f87171;font-weight:800;">van.ts</div>
            <div style="color:#94a3b8;margin-top:4px;">Access: Bộ Kinh Vân<br/>🔒 suong.ts, phong.ts</div>
          </div>
          <div style="background:#0f172a;border:2px solid #34d399;border-radius:12px;padding:12px;">
            <div style="color:#34d399;font-weight:800;">phong.ts</div>
            <div style="color:#94a3b8;margin-top:4px;">Access: Nhiếp Phong<br/>🔒 suong.ts, van.ts</div>
          </div>
        </div>
        <div style="margin-top:12px;text-align:center;color:#fde047;font-size:20px;font-weight:700;">⚠️ Cho đến ngày cả team ghép 3 file lại → git merge FULL_REPO!</div>
      </div>`,

    "coin-phong-van": () => `
      <div class="gfx-card" style="left:410px;top:165px;width:1100px;text-align:center;">
        <div class="gfx-title">HAI MẶT CỦA MỘT ĐỒNG XU — KHÔNG PHẢI “TỐT – XẤU”</div>
        <div style="display:flex;gap:24px;margin-top:10px;">
          <div style="flex:1;background:#e6f2f8;border:3px solid #4a7c9b;border-radius:16px;padding:14px;"><b style="color:#233d4d;font-size:24px;">TEAM PHONG</b><br/>Hiền nhưng không yếu • Nhanh như gió</div>
          <div style="flex:1;background:#f7e4e4;border:3px solid #9e2a2b;border-radius:16px;padding:14px;"><b style="color:#7a1c1c;font-size:24px;">TEAM VÂN</b><br/>Lạnh nhưng không ác • Nặng như bão</div>
        </div>
      </div>`,

    "khong-tu-unhuoc-mirror": () => `
      <div class="gfx-card crimson" style="left:360px;top:165px;width:1200px;text-align:center;">
        <div class="gfx-title" style="color:#ffd166;">HAI NGƯỜI CON GÁI — CÙNG MỘT SỐ PHẬN</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:10px;">
          <div style="background:rgba(232,165,176,0.16);border:2px solid #e8a5b0;border-radius:14px;padding:14px;">
            <b style="color:#f7c0c9;font-size:24px;">KHỔNG TỪ (Con gái nuôi)</b><br/>Bị dùng làm quân cờ → Chết dưới tay Vân khi đỡ đòn cho Phong
          </div>
          <div style="background:rgba(127,184,166,0.16);border:2px solid #7fb8a6;border-radius:14px;padding:14px;">
            <b style="color:#a7dfd0;font-size:24px;">U NHƯỢC (Con gái ruột)</b><br/>Lao ra đỡ mũi Tuyệt Thế Hảo Kiếm chết thay cho cha
          </div>
        </div>
      </div>`,

    "ma-ha-vo-luong": () => `
      <div class="gfx-card crimson" style="left:450px;top:165px;width:1020px;text-align:center;">
        <div class="gfx-title" style="color:#ffd166;font-size:32px;">MA HA VÔ LƯỢNG — GIÓ MÂY HỘI TỤ</div>
        <div class="gfx-body"><b>Ma Ha</b> (Tiếng Phạn) = Lớn &nbsp;|&nbsp; <b>Vô Lượng</b> = Không đo đếm được<br/><span style="color:#ff8577;">Đúng câu thơ thứ hai: Rồng bơi chỗ nước nông!</span></div>
      </div>`,

    "dragon-vein-map": () => `
      <div class="gfx-card parchment" style="left:360px;top:160px;width:1200px;text-align:center;">
        <div class="gfx-title" style="color:#8a2424;">ĐÔNG DOANH → TRUNG NGUYÊN: ÂM MƯU CHẶT LONG MẠCH</div>
        <svg viewBox="0 0 1100 130" width="1100" height="125" style="display:block;margin:6px auto;">
          <rect x="20" y="18" width="460" height="90" rx="16" fill="#e5d7ba" stroke="${INK}" stroke-width="4"/>
          <text x="250" y="54" text-anchor="middle" font-family="Outfit,sans-serif" font-size="24" font-weight="800" fill="${INK}">TRUNG NGUYÊN</text>
          <path d="M55 82 Q150 66, 250 84 T445 78" fill="none" stroke="#d4a441" stroke-width="12" stroke-linecap="round"/>
          <text x="250" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="800" fill="#543308">LONG CỐT / LONG MẠCH KHÍ VẬN</text>
          <path d="M740 62 L515 62" stroke="#b91c1c" stroke-width="10" stroke-linecap="round"/>
          <polygon points="495,62 530,44 530,80" fill="#b91c1c"/>
          <rect x="750" y="18" width="330" height="90" rx="16" fill="#f5d9d9" stroke="#991b1b" stroke-width="4"/>
          <text x="915" y="56" text-anchor="middle" font-family="Outfit,sans-serif" font-size="24" font-weight="800" fill="#991b1b">ĐÔNG DOANH</text>
          <text x="915" y="88" text-anchor="middle" font-family="Nunito,sans-serif" font-size="18" font-weight="700" fill="${INK}">Tuyệt Vô Thần → Thiên Hoàng</text>
        </svg>
      </div>`,

    "nhap-ma-formula": () => `
      <div class="gfx-card crimson" style="left:410px;top:165px;width:1100px;text-align:center;">
        <div style="display:flex;justify-content:center;align-items:center;gap:22px;font-family:Outfit,sans-serif;font-size:28px;font-weight:900;">
          <span style="background:#fef08a;color:#7f1d1d;padding:10px 20px;border-radius:14px;">📌 MÁU ĐIÊN</span>
          <span style="color:#ffd166;">+</span>
          <span style="background:#4d1d2e;border:2px solid #e05347;padding:10px 20px;border-radius:14px;">⚔️ MA ĐAO</span>
          <span style="color:#ffd166;">=</span>
          <span style="background:#dc2626;color:#fff;padding:10px 24px;border-radius:14px;">NHIẾP PHONG NHẬP MA!</span>
        </div>
        <div class="gfx-body" style="margin-top:12px;color:#ffd8d0;">Cậu bé hiền nhất truyện → Người sa ngã lớn nhất Phần 1</div>
      </div>`,

    "cliff-ending-114": () => `
      <div class="gfx-card parchment" style="left:470px;top:165px;width:980px;text-align:center;">
        <div class="gfx-title" style="color:#233d4d;font-size:32px;">HẾT PHẦN 1 — KỲ 114</div>
        <div class="gfx-body">Bộ Kinh Vân đẩy Nhiếp Phong lên vách núi, tự mình rơi xuống biển mây.<br/><b style="color:#8a2424;">“Mây che cho gió, rồi tan đi.”</b></div>
      </div>`,

    "tu-phuc-timeline": () => `
      <div class="gfx-card parchment" style="left:360px;top:165px;width:1200px;text-align:center;">
        <div class="gfx-title" style="color:#284b63;">ĐẾ THÍCH THIÊN = TỪ PHÚC (SỐNG HƠN 1.000 NĂM)</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;margin-top:10px;font-size:20px;font-weight:700;">
          <div style="flex:1;background:#fbf5e6;border:2px solid ${INK};border-radius:12px;padding:12px;">210 TCN<br/>Tần Thủy Hoàng sai tìm thuốc trường sinh</div>
          <div style="font-size:28px;font-weight:900;">→</div>
          <div style="flex:1;background:#fee2e2;border:2px solid #b91c1c;border-radius:12px;padding:12px;">Uống Máu Phượng Hoàng<br/>Bất tử nghìn năm</div>
          <div style="font-size:28px;font-weight:900;">→</div>
          <div style="flex:1;background:#dceef7;border:2px solid #284b63;border-radius:12px;padding:12px;">Thời Phong Vân<br/>Chủ Thiên Môn — Đồ Long lấy Long Nguyên</div>
        </div>
      </div>`,

    "second-place-podium": () => `
      <div class="gfx-card" style="left:450px;top:165px;width:1020px;text-align:center;">
        <div class="gfx-title">BI KỊCH ĐOẠN LÃNG — ĐỨA LUÔN ĐỨNG THỨ HAI</div>
        <div style="display:flex;gap:22px;margin-top:10px;text-align:left;">
          <div style="flex:1;background:#e6f2f8;border:3px solid #4a7c9b;border-radius:14px;padding:14px;"><b>🥇 #1 NHIẾP PHONG</b><br/>Được trọng dụng, được yêu quý, sếp luôn giao dự án hay</div>
          <div style="flex:1;background:#f3e8e8;border:3px solid #9e2a2b;border-radius:14px;padding:14px;"><b>🥈 #2 ĐOẠN LÃNG</b><br/>Cùng xuất phát, cùng cố gắng — nhưng mãi đứng trong bóng tối</div>
        </div>
      </div>`,

    "gen-f2-tree": () => `
      <div class="gfx-card parchment" style="left:340px;top:160px;width:1240px;text-align:center;">
        <div class="gfx-title" style="color:#8a2424;">PHẦN 3 — THẾ HỆ CON CÁI LẶP LẠI BÀN CỜ XƯA</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px;margin-top:10px;font-size:20px;font-weight:700;">
          <div style="background:#f7e4e4;border:2px solid #9e2a2b;border-radius:12px;padding:12px;">Đoạn Lãng → <b>Thần Phong</b><br/>(Kinh Tịch Đao)</div>
          <div style="background:#e6ebf2;border:2px solid #3a4f6b;border-radius:12px;padding:12px;">Bộ Kinh Vân → <b>Bộ Thiên</b><br/>(Vô Lượng Thần Chưởng)</div>
          <div style="background:#e8eef7;border:2px solid #4d5c7d;border-radius:12px;padding:12px;">Nhiếp Phong → <b>Dịch Phong</b><br/>(Kẻ mở lại Kiếm Giới)</div>
        </div>
      </div>`,

    "part3-three-factions": () => `
      <div class="gfx-card crimson" style="left:360px;top:165px;width:1200px;text-align:center;">
        <div class="gfx-title" style="color:#ffd166;">VÕ LÂM CHIA BA PHE — THIÊN THU ĐẠI KIẾP</div>
        <div style="display:flex;justify-content:space-around;gap:16px;margin:10px 0;font-weight:800;font-size:22px;">
          <span style="background:rgba(255,255,255,0.1);padding:8px 18px;border-radius:12px;">Xích Tuyệt Thần Cung</span>
          <span style="background:rgba(255,255,255,0.1);padding:8px 18px;border-radius:12px;">Kinh Vân Đạo</span>
          <span style="background:rgba(255,255,255,0.1);padding:8px 18px;border-radius:12px;">Thần Phong Minh</span>
        </div>
        <div class="gfx-body" style="color:#ffb4a8;">Dịch Phong giết Bộ Thiên → Bộ Kinh Vân trả thù Liên Thành Chí</div>
      </div>`,

    "loyalty-checklist": () => `
      <div class="gfx-card" style="left:360px;top:165px;width:1200px;">
        <div class="gfx-title" style="text-align:center;color:#8a2424;">KIỂM CHỨNG: BA ĐỒ ĐỆ CÓ MUỐN PHẢN HÙNG BÁ KHÔNG?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:10px;font-size:20px;font-weight:700;">
          <div style="background:#dcfce7;border:2px solid #15803d;border-radius:12px;padding:12px;">✅ <b>Nhiếp Phong</b><br/>Coi Hùng Bá như cha</div>
          <div style="background:#dcfce7;border:2px solid #15803d;border-radius:12px;padding:12px;">✅ <b>Bộ Kinh Vân</b><br/>Ở lại vì Khổng Từ</div>
          <div style="background:#dcfce7;border:2px solid #15803d;border-radius:12px;padding:12px;">✅ <b>Tần Sương</b><br/>Trung thành nhất — vẫn bị hại</div>
        </div>
      </div>`,

    "retry-storm-ide": () => `
      <div class="gfx-card dark-ide" style="left:300px;top:155px;width:1320px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #334155;padding-bottom:10px;margin-bottom:14px;">
          <span style="color:#f87171;font-weight:800;font-size:24px;">🔥 RETRY STORM — LỜI TIÊN TRI TỰ ỨNG NGHIỆM</span>
          <span style="background:#dc2626;color:#fff;padding:4px 14px;border-radius:8px;font-size:19px;font-weight:800;">503 SYSTEM CRASH</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:20px;font-size:20px;">
          <div style="flex:1;background:#0f172a;border:2px solid #facc15;border-radius:12px;padding:14px;text-align:center;">
            <b style="color:#facc15;">CLIENT (Nỗi sợ quá tải)</b><br/>Gửi RETRY liên tục:<br/><span style="color:#f87171;">RETRY ×10 → ×100 → ×1000</span>
          </div>
          <div style="font-size:36px;color:#f87171;font-weight:900;">⇒⇒⇒</div>
          <div style="flex:1;background:#2a1215;border:2px solid #f87171;border-radius:12px;padding:14px;text-align:center;">
            <b style="color:#f87171;">SERVER (Hùng Bá)</b><br/>CPU 100% — Quá tải thật!<br/><span style="color:#fde047;">Nỗi sợ tạo ra đúng thứ mình sợ</span>
          </div>
        </div>
      </div>`,

    "three-gen-cycle": () => `
      <div class="gfx-card parchment" style="left:360px;top:165px;width:1200px;text-align:center;">
        <div class="gfx-title" style="color:#8a2424;">VÒNG LẶP BA THẾ HỆ — VÀ CÚ ĐẨY PHÁ VỠ NÓ</div>
        <div style="display:flex;justify-content:space-between;gap:14px;margin-top:10px;font-size:19px;font-weight:700;">
          <div style="flex:1;background:#fbf5e6;border:2px solid ${INK};border-radius:12px;padding:12px;">1. Hùng Bá dùng Khổng Từ chia rẽ Phong Vân</div>
          <div style="flex:1;background:#fbf5e6;border:2px solid ${INK};border-radius:12px;padding:12px;">2. Chuyện cha mẹ làm Đoạn Lãng ghen cả đời</div>
          <div style="flex:1;background:#fbf5e6;border:2px solid ${INK};border-radius:12px;padding:12px;">3. Dịch Phong giết Bộ Thiên</div>
        </div>
      </div>`,

    "movie-1998-card": () => `
      <div class="gfx-card parchment" style="left:350px;top:165px;width:1220px;text-align:center;">
        <div class="gfx-title" style="color:#8a2424;">🎬 PHONG VÂN: HÙNG BÁ THIÊN HẠ (1998) — Đạo diễn Lưu Vĩ Cường</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:10px;font-size:21px;font-weight:800;">
          <div style="background:#f5e4e4;border:2px solid #9e2a2b;border-radius:12px;padding:12px;">Bộ Kinh Vân<br/><span style="font-weight:600;color:#5c4534;">Trịnh Y Kiện</span></div>
          <div style="background:#e6f2f8;border:2px solid #4a7c9b;border-radius:12px;padding:12px;">Nhiếp Phong<br/><span style="font-weight:600;color:#5c4534;">Quách Phú Thành</span></div>
          <div style="background:#efe6f5;border:2px solid #3b2645;border-radius:12px;padding:12px;">Hùng Bá<br/><span style="font-weight:600;color:#5c4534;">Thiên Diệp Chân Nhất</span></div>
        </div>
      </div>`,

    "movie-vs-comic-size": () => `
      <div class="gfx-card" style="left:380px;top:165px;width:1160px;text-align:center;">
        <div class="gfx-title">VÌ SAO PHIM KHÁC XA TRUYỆN GỐC?</div>
        <div style="display:flex;align-items:center;justify-content:center;gap:34px;margin-top:12px;">
          <div style="background:#fef3c7;border:3px solid #b45309;border-radius:16px;padding:18px 28px;font-size:24px;font-weight:900;">🎬 PHIM ĐIỆN ẢNH<br/><span style="font-size:20px;font-weight:700;">~2 tiếng (Phải cắt • gộp • đổi)</span></div>
          <div style="font-size:40px;font-weight:900;color:#8a2424;">≪</div>
          <div style="background:#dbeafe;border:3px solid #1d4ed8;border-radius:16px;padding:18px 28px;font-size:24px;font-weight:900;">📚 TRUYỆN TRANH GỐC<br/><span style="font-size:20px;font-weight:700;">Phần 1: 114 kỳ • Cả 3 phần: 600+ kỳ</span></div>
        </div>
      </div>`,

    "outro-questions": () => `
      <div style="position:absolute;left:220px;top:194px;width:1480px;display:grid;grid-template-columns:1fr 1fr;gap:28px;">
        <div class="gfx-card parchment" style="position:relative;">
          <div class="gfx-title" style="color:#8a2424;">💬 CÂU HỎI 1</div>
          <div class="gfx-body">Nếu Hùng Bá chưa bao giờ nghe lời tiên tri và không nghi ngờ, <b>Phong & Vân có quay lại đánh thầy không?</b></div>
        </div>
        <div class="gfx-card" style="position:relative;background:#fffaf0;">
          <div class="gfx-title" style="color:#233d4d;">⚔️ CÂU HỎI 2</div>
          <div class="gfx-body">Ngày xưa các bác đứng <b>PHE PHONG</b> hay <b>PHE VÂN</b>? Bình luận ở dưới nhé!</div>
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
      return `<svg viewBox="0 0 80 80" width="80" height="80"><circle cx="40" cy="40" r="32" fill="#e0f2fe" stroke="${INK}" stroke-width="5"/><text x="40" y="55" text-anchor="middle" font-family="Outfit,sans-serif" font-size="44" font-weight="900" fill="#1d4ed8">?</text></svg>`;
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
