# Hồ Sơ Nhân Vật Chibi — Dự Án Phong Vân (Coder Kể Chuyện)

- **Màu viền dự án (`characters.outline`):** `#3A2418` (nâu mực ấm)
- **Tỉ lệ xuất (`characters.exportScale`):** `2` (`D = 386px` trên khổ chuẩn `193px`)
- **Mô-đun vẽ riêng:** `ve-nhan-vat/phong-van-cast.mjs`
- **Manifest cho HyperFrames:** `video/assets/data/characters-meta.json`

## 1. Quy chuẩn chung & Nhân vật ngoại lệ
- Toàn bộ nhân vật võ hiệp tuân thủ nghiêm quy chuẩn `chibi-character-creator`: đầu tròn `1D`, thân viên đạn `1,17D`, mặt lệch phải 3/4, không cánh tay, bàn tay tròn chỉ hiện khi cầm đạo cụ/thao tác, sheet không vẽ miệng (các lớp miệng nằm rời trong `layers/mieng-*.png` để rig bật khi cần).
- **Nhân vật ngoại lệ:**
  - `coder-ke-chuyen`: Người dẫn kênh hiện đại (hoodie xanh, kính gọng mảnh, que chỉ bảng/cốc trà). Vẫn giữ nguyên khung đầu `1D` và thân viên đạn `1,17D` để đồng bộ với toàn dàn nhân vật, nhưng được phép đeo kính.

## 2. Danh sách nhân vật lõi (Nhóm 1 — 12 slug gồm cả biến thể lớn)

| Slug | Tên hiển thị | Vai trò | Bảng màu chủ đạo (Áo / Đai / Gấu / Tóc / Đạo cụ) | Đặc điểm nhận diện | Đạo cụ & Biến thể |
|---|---|---|---|---|---|
| `coder-ke-chuyen` | Coder Kể Chuyện | Người dẫn kênh | `#2c4969` / `#e8b931` / `#1c3047` / `#262322` / `#c88a4b` | Kính tròn gọng nâu mực, mái tóc chéo, áo hoodie có dây mũ | Que chỉ bảng gỗ |
| `hung-ba` | Hùng Bá | Bang chủ Thiên Hạ Hội | `#3b2645` / `#d4a441` / `#211528` / `#c7c9ce` / `#d4a441` | Râu quai nón + chòm râu bạc dài, mũ/trâm vàng kim, áo bào tím-vàng uy quyền | Quyền trượng/không vũ khí khi đấu quyền cước |
| `hung-ba-an-cu` | Hùng Bá (Ẩn cư) | Ông già phế võ sống cùng U Nhược | `#8e8980` / `#5c574f` / `#524e47` / `#dcdfe4` / — | Tóc xõa bạc trắng, râu bạc dài, áo vải thô xám, không mũ vàng | Không vũ khí (`noHand`) |
| `nhiep-phong` | Nhiếp Phong | Nhị đệ tử – Gió (Thần Phong Đường) | `#4a7c9b` / `#dce7ef` / `#233d4d` / `#23262e` / `#7fd0f0` | Tóc dài buông hai lọn mái bay, áo lam thanh thoát | **Tuyết Ẩm Đao** (lưỡi đao cong xanh băng) |
| `nhiep-phong-nhap-ma` | Nhiếp Phong (Nhập Ma) | Phong bị Ma Đao + Phong Huyết chiếm | `#3a1e2e` / `#c9313b` / `#1c0e17` / `#1a1620` / `#6e2236` | Tóc dựng tung, hào quang tím-đỏ phía sau (`phia-sau`), mắt ánh đỏ | **Ma Đao** (lưỡi đao tối viền đỏ) |
| `bo-kinh-van` | Bộ Kinh Vân | Tam đệ tử – Mây (Phi Vân Đường) | `#282b33` / `#9e2a2b` / `#17191f` / `#203242` / `#39424e` | Tóc xoăn dựng xanh đen, áo choàng đỏ sẫm phía sau (`phia-sau`) | **Tuyệt Thế Hảo Kiếm** (kiếm đen-bạc bản rộng) |
| `trac-son` | Trác Sơn (Ngư dân) | Bộ Kinh Vân mất trí nhớ (Phần 2) | `#8c7051` / `#594632` / `#4a3a29` / `#203242` / `#c7a76c` | Nón lá tre rộng vành, áo vải nâu ngư dân | Sào/lưới đánh cá |
| `tan-suong` | Tần Sương | Đại đệ tử – Thiên Sương Quyền | `#cfd9e2` / `#526d82` / `#364958` / `#262830` / — | Búi tóc cao chỉnh tề, băng trán bạc | Không vũ khí (`noHand`) |
| `khong-tu` | Khổng Từ | Con gái nuôi Hùng Bá | `#e8a5b0` / `#f5e3c6` / `#a86c7d` / `#2b2422` / — | Búi tóc hai bên cài hoa hồng phấn, áo lụa mềm | Không vũ khí (`noHand`) |
| `vo-danh` | Vô Danh | Thiên hạ đệ nhất kiếm | `#d8dce0` / `#6c757d` / `#495057` / `#2b2d34` / `#c9a23b` | Búi tóc nửa đầu, râu mép mảnh thanh tao, áo khoác trắng-xám | **Anh Hùng Kiếm** (kiếm cổ chuôi đỏ-vàng) |
| `vo-danh-gia` | Vô Danh (Phần 3) | Người gác cổng về già | `#cfd4d8` / `#7d858c` / `#545a60` / `#e3e6ea` / `#c9a23b` | Tóc và râu bạc trắng hoàn toàn | **Anh Hùng Kiếm** |
| `doan-lang` | Đoạn Lãng | Con Đoạn Soái – Kẻ đứng thứ hai | `#b83b2a` / `#d49a38` / `#5c1c16` / `#1e1c1e` / `#ff6b35` | Mái nhọn lệch sắc, áo đỏ-cam cháy viền vàng đồng | **Hỏa Lân Kiếm** (lưỡi kiếm đỏ lửa) |

## 3. Danh sách nhân vật phụ & Thế hệ sau (Nhóm 2 — 17 slug)

| Slug | Tên hiển thị | Vai trò | Bảng màu chủ đạo | Đạo cụ / Đặc điểm |
|---|---|---|---|---|
| `ne-bo-tat` | Nê Bồ Tát | Thầy tướng số tiên tri | `#7a624a` / `#4d3e2e` / `#3d3024` / `#e0dfd8` | Nón tre, râu trắng dài, gậy trúc |
| `nhiep-nhan-vuong` | Nhiếp Nhân Vương | Bắc Ẩm Cuồng Đao (Cha Phong) | `#284b63` / `#8fc7de` / `#182e3d` / `#242830` | Râu ngắn, Tuyết Ẩm Đao |
| `doan-soai` | Đoạn Soái | Nam Lân Kiếm Thủ (Cha Lãng) | `#7a2222` / `#c99238` / `#421212` / `#262121` | Búi tóc chiến binh, Hỏa Lân Kiếm |
| `van-suu-suu` | Văn Sửu Sửu | Hầu cận Thiên Hạ Hội | `#e0a82e` / `#7c3f8c` / `#4f275c` / `#2b2422` | Mũ quan nhỏ lệch, quạt xếp |
| `u-nhuoc` | U Nhược | Con gái ruột Hùng Bá | `#7fb8a6` / `#f0d98c` / `#4c7a6b` / `#2b2422` | Búi tóc cài dải lụa vàng |
| `tuyet-vo-than` | Tuyệt Vô Thần | Chủ Vô Thần Tuyệt Cung | `#2a2a30` / `#d4a441` / `#18181c` / `#242428` | Giáp vàng-đen Đông Doanh, mũ sừng |
| `tuyet-tam` | Tuyệt Tâm | Con Tuyệt Vô Thần ("Chủ Công") | `#442b52` / `#b38b4d` / `#26182e` / `#1d1a21` | Áo tím-đen sắc lạnh |
| `thien-hoang` | Thiên Hoàng Đông Doanh | Vua Đông Doanh mưu đoạt Long Cốt | `#a61c1c` / `#e6b800` / `#5e1010` / `#242020` | Mũ miện vàng-đỏ, kiếm Nhật dài |
| `hoai-khong` | Hoài Không | Thiếu niên mở đầu Phần 2 | `#3f6a52` / `#d6c29c` / `#264232` / `#242220` | Khăn buộc đầu trẻ trung |
| `de-thich-thien` | Đế Thích Thiên (Từ Phúc) | Chủ Thiên Môn bất tử | `#dce8f2` / `#73a9c9` / `#4c748f` / `#e8f1f8` | Mặt nạ băng trắng-xanh, mũ cao |
| `than-phong` | Thần Phong | Con Đoạn Lãng (F2) | `#8f2d28` / `#c98a2e` / `#451513` / `#1f1d20` | Kinh Tịch Đao |
| `bo-thien` | Bộ Thiên | Con Bộ Kinh Vân (F2) | `#3a4f6b` / `#a33b3b` / `#202d3d` / `#222a33` | Vô Lượng Thần Chưởng (không vũ khí) |
| `dich-phong` | Dịch Phong | Con Nhiếp Phong (F2) | `#4d5c7d` / `#c49a52` / `#2a3347` / `#22242b` | Tóc mái buông tinh quái |
| `mo-ung-hung` | Mộ Ứng Hùng | Cao thủ quyết đấu Kiếm Phong | `#323842` / `#9aa5b1` / `#1d2026` / `#2b2e34` | Kiếm cổ bạc |
| `lien-thanh-chi` | Liên Thành Chí | Hoàng đế Thiên Thu Đại Kiếp | `#2e261f` / `#d4a441` / `#1a1511` / `#241f1c` | Mũ hoàng đế vàng-đen |
| `hoc-sinh-doc-truyen` | Học sinh / Độc giả 8x–9x | Quần chúng tiệm truyện & trường học | `#d9e4ec` / `#3b5998` / `#2b3f6b` / `#262322` | Quyển truyện tranh |
| `dong-nghiep-van-phong` | Nhân viên công sở / Dev | Quần chúng ví von văn phòng | `#64748b` / `#334155` / `#1e293b` / `#262322` | Cốc cà phê / thẻ nhân viên |
| `sat-thu-bong-den` | Sát thủ / Thập Ma | Quần chúng bóng đen (12 Sát & Thập Ma) | `#26232b` / `#522732` / `#141217` / `#141217` | Đao ngắn tối màu |

## 4. Quy tắc bật/tắt lớp theo mốc cốt truyện
- **Hùng Bá ở S01–S19:** không cần cầm đạo cụ (`showProp: false` khi đánh quyền cước), từ S21 chuyển sang slug `hung-ba-an-cu`.
- **Bộ Kinh Vân ở S12–S19:** chưa có Tuyệt Thế Hảo Kiếm (`showProp: false`); từ S22 trở đi bật `showProp: true`.
- **Nhiếp Phong ở S25–S29 (đầu cảnh):** dùng slug `nhiep-phong-nhap-ma`; ngay khi Vân đánh tan tâm ma ở S29 chuyển cắt thẳng về `nhiep-phong`.
- **Vô Danh ở S20–S23:** dùng `vo-danh`; Phần 3 (`S38–S41`) chuyển sang `vo-danh-gia`.
