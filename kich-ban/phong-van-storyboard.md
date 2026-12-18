# STORYBOARD CHI TIẾT — PHONG VÂN (CODER KỂ CHUYỆN)

> **Kịch bản nguồn:** `kich-ban/phong-van-loi-doc.txt` (142 đoạn / 364 câu)  
> **Audio nguồn:** `giong-doc/1.mp3` → `giong-doc/364.mp3` (tổng thời lượng thoại gốc: **19:03.98**)  
> **Thời lượng thành phẩm dự kiến:** ~19:30 – 20:00 (sau khi thêm khoảng nghỉ chuyển hồi 0,5–1,5s và nhịp nhấn kịch tính)  
> **Phong cách hình ảnh:** Hoạt hình 2D Chibi phẳng tối giản chuẩn bộ quy tắc `chibi-character-creator` kết hợp đồ họa giải thích (motion graphics / diagram / tranh chữ Hán – Việt / khung IDE lập trình).

---

## 1. QUY CHUẨN KỸ THUẬT & NGÔN NGỮ HÌNH ẢNH

### 1.1 Thông số khung hình & Chuyển động (24 fps)
- **Khổ khung hình:** 1920×1080 (16:9), **24 fps**.
- **Hệ quy chiếu nhân vật (`chibi-character-creator`):**
  - Đường kính đầu chuẩn $D = 193\text{px}$ (phóng to/thu nhỏ theo cận/trung/toàn cảnh).
  - Tỉ lệ tổng ~2,1D (đầu tròn + thân "viên đạn" không chân).
  - **Không vẽ miệng.** Mọi cảm xúc truyền đạt qua **6 biểu cảm chuẩn** (1: Bình thường, 2: Vui, 3: Giận, 4: Buồn, 5: Ngạc nhiên, 6: Nhắm/thanh thản) + má hồng/mồ hôi/ký hiệu cảm xúc tối giản.
  - **Không vẽ cánh tay.** Bàn tay tròn không ngón ($\varnothing \approx 0{,}28D$) chỉ xuất hiện khi nhân vật cầm vũ khí/đạo cụ, đẩy, chỉ bảng hoặc ra chưởng.
  - Nhiều nhân vật đứng chung hàng: tâm cách tâm $2{,}7D$, cùng một đường mặt đất (bóng elip $0{,}8 \times 0{,}15D$).
  - Diễn hoạt: thở 48 frame (`scaleY` 1 → 1,03), chớp mắt 60–96 frame, đầu trễ thân 2 frame, tóc/gấu áo/vạt choàng trễ 3–4 frame, đổi biểu cảm **cắt thẳng** (giữ tối thiểu 8 frame), squash & stretch bảo toàn diện tích (thường 0,92–1,08; va chạm mạnh 0,78–1,25).

### 1.2 Bốn chế độ nền & Bảng màu không khí (Visual Modes)
| Mã chế độ | Tên chế độ | Màu nền & Kết cấu | Khi nào sử dụng |
|---|---|---|---|
| **M1 – Giấy Kẻ Ô** | Kể chuyện chuẩn | Kem nhạt `#f7f6f1` + lưới mờ `#ecebe6` | Coder Kể Chuyện dẫn chuyện, giải thích chữ nghĩa, tóm tắt mạch thường, ví dụ đời thường |
| **M2 – Cổ Thư** | Tiên tri & Lịch sử | Tuyên chỉ vàng cũ `#efe4cc` + vân giấy + mực nâu `#3c2f23` | Lời sấm Nê Bồ Tát, Long Mạch, tích Từ Phúc – Tần Thủy Hoàng, bìa truyện cổ |
| **M3 – Mực Tàu / Bi Tráng** | Hành động & Bi kịch | Xám khói `#2a2c33` hoặc đỏ sẫm `#2c1619` (chuyển dần theo độ căng) + nét bút lông | Giao đấu võ công, cái chết Khổng Từ, Phong nhập ma, vách núi Kỳ Lân Ma, Phần 3 u tối |
| **M4 – Dark IDE** | Góc nhìn Coder | Tối xanh than `#1b1f2a` + lưới code `#262c3d` + chữ monospace | So sánh chia source code/repo, môi trường công ty, hiện tượng Retry Storm |

---

## 2. DANH SÁCH TÀI SẢN NHÂN VẬT CHIBI & ĐẠO CỤ (ASSET ROSTER)

### 2.1 Tuyến nhân vật chính (Full rig 6 biểu cảm + tách lớp animate)
| # | Nhân vật | Vai trò | Bảng màu chủ đạo (3–6 màu) | Đặc điểm nhận diện (2–4 điểm) | Đạo cụ / Biến thể |
|---|---|---|---|---|---|
| 1 | **Coder Kể Chuyện** | Host / Người dẫn | Áo hoodie xanh đậm `#2c4969`, gấu tối `#1c3047`, gọng kính `#1e1e1e`, da `#fde4dc` | Tóc ngắn mái chéo đen, đeo kính gọng tròn/vuông, tai nghe choàng cổ hoặc cốc trà nóng | Que chỉ bảng, ấm/chén trà, laptop |
| 2 | **Hùng Bá** | Bang chủ Thiên Hạ Hội | Áo bào đen-tím `#261c2e`, viền vàng kim `#d4a441`, đai đỏ thẫm `#8a2424`, râu/tóc bạc xám `#c7c9ce` | Mày rậm xếch, râu quai nón + chòm râu dài sóng vỏ sò, vương miện/trâm kim loại trên búi tóc | Ngai bang chủ; **Biến thể Ẩn cư:** áo vải xám `#7a7872`, tóc xõa bạc trắng |
| 3 | **Nhiếp Phong** | Nhị đệ tử – Gió | Áo dài xanh lam nhạt `#4a7c9b`, gấu xanh đen `#233d4d`, khăn/vạt bay trắng `#f0f4f8`, tóc đen dài `#1c1e24` | Tóc dài buông 2 bên mái bay nhẹ theo gió, nét hiền | **Tuyết Ẩm Đao** (lưỡi xanh băng `#88d4f2`), **Biến thể Nhập Ma:** mắt phát sáng đỏ `#e03131`, luồng khí tím-đỏ đen `#5c1328`, Ma Đao |
| 4 | **Bộ Kinh Vân** | Tam đệ tử – Mây | Áo choàng đỏ sẫm `#9e2a2b`, giáp/áo trong đen `#1e2024`, tóc xoăn xanh đen `#22303c` | Tóc xoăn dựng kiểu đặc trưng, **mặc định biểu cảm Giận/Lạnh**, áo choàng đỏ bay nặng | **Tuyệt Thế Hảo Kiếm** (kiếm đen-bạc `#2b2d34` có rãnh xanh); **Biến thể Trác Sơn:** nón lá, áo nâu ngư dân `#8c7051`, lưới cá |
| 5 | **Tần Sương** | Đại đệ tử – Sương | Áo trắng xám `#d7dde3`, đai lam lạnh `#526d82`, gấu `#334554`, tóc búi gọn `#1c1e24` | Búi tóc cao chỉnh tề, băng trán bạc, dáng vẻ điềm đạm | Quả cầu khí sương giá xanh nhạt |
| 6 | **Khổng Từ** | Con gái nuôi Hùng Bá | Áo hồng phấn `#e8a5b0`, gấu tím nhạt `#a86c7d`, đai kem `#f7e6cf` | Tóc búi hai bên có hoa/trâm cài hồng, má hồng mặc định | Khăn lụa, chén trà |
| 7 | **Vô Danh** | Thiên hạ đệ nhất kiếm | Áo dài xám tro `#6c757d`, áo khoác ngoài trắng ngà `#e9ecef`, tóc búi nửa đầu `#2b2d34` | Râu mép mảnh điềm đạm, **hay dùng biểu cảm Nhắm/thanh thản** | **Anh Hùng Kiếm** (vỏ đỏ-vàng), đàn nhị/cầm; **Biến thể Phần 3:** tóc và râu bạc trắng `#d8dce0` |
| 8 | **Đoạn Lãng** | Con Đoạn Soái / Kẻ đứng thứ hai | Áo đỏ-cam cháy `#b83b2a`, viền đen `#1f1d1d`, đai vàng đồng `#c98a2e`, tóc dài vuốt ngược `#1c1c1c` | Mái nhọn lệch sắc, ánh mắt thường ở biểu cảm Giận/Buồn ghen tị | **Hỏa Lân Kiếm** (lưỡi đỏ lửa `#ff5a26`), 2 mảnh Long Nguyên tím-vàng |

### 2.2 Tuyến nhân vật phụ & Thế hệ sau (Rig rút gọn 2–3 biểu cảm)
| # | Nhân vật | Bảng màu & Đặc điểm nhận diện | Đạo cụ | Xuất hiện tại |
|---|---|---|---|---|
| 9 | **Nê Bồ Tát** | Áo choàng nâu rách `#6e5a47`, nón tre che nửa đầu, râu trắng dài, vài đốm đỏ nhỏ trên má (lời nguyền tiết lộ thiên cơ) | Cuộn giấy thơ 2 câu, gậy trúc | S01, S08 |
| 10 | **Nhiếp Nhân Vương** | Áo xanh cổ vịt đậm `#284b63`, tóc dài xõa, chòm râu ngắn (phiên bản lớn hơn của Phong) | Tuyết Ẩm Đao | S10, S11, S26 |
| 11 | **Đoạn Soái** | Áo đỏ đô `#7a1f1f`, giáp vai đồng, tóc búi chiến binh | Hỏa Lân Kiếm | S11 |
| 12 | **Văn Sửu Sửu** | Áo vàng-tím lòe loẹt `#e0a82e` + `#7c3f8c`, mũ quan nhỏ lệch, má đánh phấn tròn hồng | Quạt giấy xếp | S18 |
| 13 | **U Nhược** | Áo xanh ngọc nhạt `#7fb8a6`, tóc buộc dải lụa vàng, nét hiền | Quạt nhỏ / giỏ hoa | S21, S22 |
| 14 | **Tuyệt Vô Thần & Tuyệt Tâm** | Giáp đen-vàng kiểu Nhật (`#242428` + `#c9a227`), mũ sừng/băng trán; Tuyệt Tâm mảnh hơn, áo tím đen `#3d2645` | Giáp Kim Chung Tráo (vòng sáng vàng) | S23, S24, S38 |
| 15 | **Thiên Hoàng Đông Doanh** | Hoàng bào đỏ-vàng kim `#a61c1c` + `#e6b800`, mũ miện Đông Doanh, râu mảnh | Kiếm Nhật dài (Hoàn Mỹ Nhất Chiêu) | S24, S28 |
| 16 | **Hoài Không** | Áo xanh lá đậm `#3f6a52`, đầu buộc khăn, vẻ trẻ trung tò mò | Tay không / bao tay sắt | S31 |
| 17 | **Đế Thích Thiên (Từ Phúc)** | Áo bào trắng băng `#e6eef5`, mặt nạ băng nửa mặt/toàn mặt màu trắng xanh `#a9d6e5`, mũ cao; bản Từ Phúc: áo đạo sĩ thời Tần `#5c5243` | Băng tinh, 7 món vũ khí (biểu tượng), Long Nguyên | S32, S33, S34 |
| 18 | **Thế hệ F2: Thần Phong, Bộ Thiên, Dịch Phong** | Dựng lại khung chibi trẻ: Thần Phong (tông đỏ-đen giống Đoạn Lãng, cầm **Kinh Tịch Đao**), Bộ Thiên (áo lam-đỏ giống Vân, tay chưởng), Dịch Phong (áo lam-tím giống Phong, nét tinh quái) | Kinh Tịch Đao, kiếm/chưởng | S37, S39, S40 |
| 19 | **Mộ Ứng Hùng & Liên Thành Chí** | Mộ Ứng Hùng: áo đen bạc gần giống Vô Danh nhưng sắc lạnh; Liên Thành Chí: long bào vàng-đen `#29231d` + `#d4a441`, mũ hoàng đế | Kiếm cổ, ngai vàng | S38, S40, S41 |
| 20 | **Quần chúng / Silhouette** | 12 bóng đen Thiên Trì Thập Nhị Sát, bóng Thập Ma (tím đen mắt trắng), nhóm học sinh / đồng nghiệp văn phòng / khán giả tiệm truyện | Sách truyện, laptop, tách cà phê | S03, S15, S18, S20, S35, S39 |

### 2.3 Đạo cụ, VFX & Đồ họa tái sử dụng
- **Cá chép vàng → Rồng vàng** (chuyển hóa 2D tối giản nét đậm `#060503`, vảy vàng `#e8b931`).
- **Tuyết Ẩm Đao / Hỏa Lân Kiếm / Tuyệt Thế Hảo Kiếm / Anh Hùng Kiếm / Kinh Tịch Đao** (nghiêng chuẩn 12°, tách lớp riêng).
- **Cuộn thơ Nê Bồ Tát** (thư pháp Hán – Việt 2 câu).
- **VFX 2D phẳng:** luồng gió xanh trắng (Phong Thần Cước), mây đen sấm chớp (Bài Vân Chưởng), tinh thể băng (Thiên Sương Quyền), vòng xoáy âm dương gió-mây (Ma Ha Vô Lượng), hào quang đỏ-tím (Phong Huyết / Nhập Ma), Long Cốt & Long Nguyên (7 mảnh phát sáng).
- **Đồ họa Coder:** Sơ đồ chia 3 nhánh Git/Repo (S13), biểu đồ Retry Storm quá tải server (S43), so sánh panel Manga Nhật vs Manhua Hồng Kông (S04), phim 1998 vs 600 kỳ truyện (S45–S46).

---

## 3. BẢN ĐỒ NHỊP ĐỘ & CẤU TRÚC 9 HỒI (47 CẢNH)

| Hồi | Chủ đề | Thời gian (Audio gốc) | Thời lượng | Đoạn | File MP3 | Số cảnh |
|---|---|---:|---:|---|---|---:|
| **Hồi 0** | Hook & Mở đầu | 00:00.00 – 01:21.93 | 01:21.93 | P001 – P010 | `1` – `21` | 5 (S01–S05) |
| **Hồi 1** | Nghĩa chữ "Phong Vân" & Sấm truyền Hùng Bá | 01:21.93 – 03:12.39 | 01:50.46 | P011 – P023 | `22` – `50` | 4 (S06–S09) |
| **Hồi 2** | Ba đồ đệ & Chiến thuật "chia source code" | 03:12.39 – 05:35.90 | 02:23.51 | P024 – P038 | `51` – `98` | 6 (S10–S15) |
| **Hồi 3** | Âm mưu Khổng Từ, Văn Sửu Sửu & Cái kết Hùng Bá | 05:35.90 – 08:41.84 | 03:05.94 | P039 – P065 | `99` – `165` | 7 (S16–S22) |
| **Hồi 4** | Tuyệt Vô Thần, Long Cốt, Phong Nhập Ma & Kết Phần 1 | 08:41.84 – 11:47.99 | 03:06.15 | P066 – P090 | `166` – `230` | 8 (S23–S30) |
| **Hồi 5** | Phần 2: Trác Sơn, Đế Thích Thiên & Bi kịch Đoạn Lãng | 11:47.99 – 14:14.57 | 02:26.58 | P091 – P108 | `231` – `277` | 6 (S31–S36) |
| **Hồi 6** | Phần 3: Thế hệ con cái, Kiếm Giới & Kết 20 năm | 14:14.57 – 16:09.30 | 01:54.73 | P109 – P124 | `278` – `315` | 5 (S37–S41) |
| **Hồi 7** | Giải đáp câu hỏi: Lời tiên tri tự ứng nghiệm | 16:09.30 – 17:47.65 | 01:38.35 | P125 – P133 | `316` – `346` | 3 (S42–S44) |
| **Hồi 8** | Phim 1998, Câu hỏi bình luận & Kết thúc | 17:47.65 – 19:03.98 | 01:16.33 | P134 – P142 | `347` – `364` | 3 (S45–S47) |
| **TỔNG** | **Toàn bộ video** | **00:00.00 – 19:03.98** | **19:03.98** | **P001 – P142** | **`1` – `364`** | **47 cảnh** |

---

## 4. STORYBOARD CHI TIẾT TỪNG CẢNH

---

### HỒI 0 — HOOK & MỞ ĐẦU (`00:00.00 – 01:21.93` | P001–P010 | MP3 `1–21`)

#### S01 | Hook – Tham vọng & Thầy tướng số
- **Thời gian:** `00:00.00 – 00:10.02` (`10.02s`) | **Đoạn:** `P001–P002` | **MP3:** `1–3` | **Nền:** M2 Cổ Thư
- **Mốc thoại:** *"Có một người đàn ông muốn làm chủ cả võ lâm... Câu thứ nhất nói: cá chép vàng đâu phải vật trong ao, gặp gió mây là hóa rồng."*
- **Bố cục & Nhân vật:**
  - `00:00`: Bóng lưng/bóng đen chibi **Hùng Bá** đứng trên đỉnh núi nhỏ ở giữa khung, hướng ra bản đồ võ lâm rộng lớn (chấm đỏ các bang phái).
  - `00:03`: Chuyển sang khung ngang: **Hùng Bá** (trái, biểu cảm *Bình thường → Ngạc nhiên*) đối diện **Nê Bồ Tát** (phải, biểu cảm *Nhắm/thanh thản*, cầm 2 cuộn giấy).
  - `00:05` (MP3 3): Cuộn giấy thứ nhất mở bung giữa màn hình: hình vẽ 2D **cá chép vàng** trong ao nhỏ nhảy vọt qua luồng gió xanh và đám mây trắng, biến hình thành **rồng vàng** bay lên.
- **Diễn hoạt & Chữ màn hình:** Nét mực loang mở đầu; chữ thư pháp hiện dần: *"Cá chép vàng → Gặp Gió Mây → Hóa Rồng"*. Cá nhảy có nhịp squash (0,85) rồi stretch (1,2) khi hóa rồng.
- **Âm thanh & Chuyển cảnh:** Tiếng trống trầm + đàn cổ tranh huyền bí; SFX nước vỗ + rồng gầm nhẹ. **Chuyển:** Luồng mây quét ngang sang S02.

#### S02 | Hook – Tìm Gió Mây hóa rồng & Cú ngắt câu thứ hai
- **Thời gian:** `00:10.02 – 00:24.64` (`14.62s`) | **Đoạn:** `P003–P004` | **MP3:** `4–9` | **Nền:** M2 Cổ Thư → M3 Mực Tàu (ngắt đột ngột)
- **Mốc thoại:** *"Ông ta mừng lắm... Tìm được thật. Hai đứa trẻ... Nhưng ông ta quên mất câu thơ thứ hai."*
- **Bố cục & Nhân vật:**
  - `00:10`: **Hùng Bá** (giữa, cắt thẳng sang biểu cảm *Vui* hiếm hoi, mắt `^ ^`, má ửng nhẹ).
  - `00:13`: Hai chibi nhỏ **Nhiếp Phong (nhỏ)** (trái, bảng chữ **"PHONG"** màu xanh lam) và **Bộ Kinh Vân (nhỏ)** (phải, bảng chữ **"VÂN"** màu đỏ-xám) trượt vào cạnh Hùng Bá (khoảng cách 2,7D).
  - `00:17`: Montage nhanh 2 nhịp: hai đứa lớn vọt lên (scale pop) luyện quyền cước → đứng hai bên khi **Hùng Bá** đứng trên đỉnh ngai vàng, bóng rồng vàng cuộn sau lưng.
  - `00:22.62` (MP3 9 – **Cú ngắt Hook**): Đèn tắt sầm sang nền đen-mực tàu M3; cuộn giấy thứ hai rơi xuống đất, đóng dấu đỏ **"?"**, mắt Hùng Bá phóng cận cắt thẳng sang *Ngạc nhiên*.
- **Diễn hoạt & Chữ màn hình:** Chữ đỏ lớn hiện đúng nhịp câu 9: *"NHƯNG ÔNG TA QUÊN MẤT CÂU THƠ THỨ HAI"*.
- **Âm thanh & Chuyển cảnh:** Nhạc nền cao trào rồi **cắt im phăng phắc (hard cut)** kèm tiếng *thud* trầm ở `00:22.62`. **Chuyển:** Lật trang giấy bật sáng sang S03.

#### S03 | Chào khán giả – Ký ức tiệm truyện & Mã Vinh Thành
- **Thời gian:** `00:24.64 – 00:45.54` (`20.90s`) | **Đoạn:** `P005–P007` | **MP3:** `10–13` | **Nền:** M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Xin chào các bác, lại là tôi, Coder Kể Chuyện đây... thuê ở tiệm truyện đầu ngõ... Tác giả là Mã Vinh Thành. 1989... hơn 20 năm... 3 phần... hơn 600 kỳ."*
- **Bố cục & Nhân vật:**
  - `00:24.64`: **Coder Kể Chuyện** (giữa, biểu cảm *Vui*, tay tròn vẫy/chỉ nhẹ bảng tiêu đề kênh).
  - `00:27.50`: Khung hình chia cảnh nhỏ minh họa hoài niệm: một chibi học sinh kẹp cuốn truyện **Phong Vân** dưới ngăn bàn đọc lén (biểu cảm *Vui*), bóng cô giáo tiến lại từ bên phải → học sinh cắt sang *Ngạc nhiên*, cuốn truyện bay mất.
  - `00:37.38`: Timeline ngang sạch kiểu infographic hiện ra dưới chân Coder: mốc **1989** → **20+ năm** → **3 Phần** → **600+ kỳ**; thẻ tên tác giả **Mã Vinh Thành**.
- **Diễn hoạt & Chữ màn hình:** Pop-in kiểu sổ tay, chữ đóng dấu gọn: *"PHONG VÂN (1989)"*, *"Mã Vinh Thành"*, *"3 Phần • 600+ Kỳ"*.
- **Âm thanh & Chuyển cảnh:** BGM lo-fi võ hiệp nhẹ nhàng, vui tươi; SFX lật trang giấy, tiếng trống trường nhẹ. **Chuyển:** Kéo rèm chia đôi màn hình sang S04.

#### S04 | Manhua Hồng Kông vs Manga Nhật
- **Thời gian:** `00:45.54 – 01:02.65` (`17.11s`) | **Đoạn:** `P008` | **MP3:** `14–17` | **Nền:** M1 Giấy Kẻ Ô (chia đôi)
- **Mốc thoại:** *"Truyện tranh Hồng Kông thời ấy khác hẳn truyện tranh Nhật... đen trắng, nét mảnh, mắt to... in màu, nét đậm, cơ bắp cuồn cuộn... chiếm trọn cả trang giấy."*
- **Bố cục & Nhân vật:**
  - Chia màn hình 50/50:
    - **Trái (Truyện Nhật – Manga):** Trang giấy đen trắng, ô nhỏ, nhân vật chibi nét mảnh, mắt cực to lấp lánh (kiểu parody dễ thương).
    - **Phải (Truyện Hồng Kông – Manhua):** Trang giấy in màu rực rỡ, nét đậm `#060503`, chibi giả lập vai u thịt bắp (đệm vai phóng đại hài hước), hiệu ứng tia sét & chữ chiêu thức cực đại **"BÀI VÂN CHƯỞNG!"** choán kín cả trang.
  - `00:57`: Trang Manhua bên phải phình to tràn toàn màn hình khi có một cú đấm 2D làm rung nhẹ camera (`shake` 6 frame).
- **Diễn hoạt & Chữ màn hình:** Nhãn so sánh trên đầu: `MANGA NHẬT` vs `MANHUA HỒNG KÔNG`; tag nhỏ nổi theo lời đọc: *Đen trắng • Nét mảnh* / *In màu • Nét đậm • Cả trang 1 chiêu*.
- **Âm thanh & Chuyển cảnh:** SFX quẹt bút chì (trái) vs tiếng nổ võ công ầm vang (phải). **Chuyển:** Thu trang truyện lại thành quyển sách, đẩy sang S05.

#### S05 | Pha trà ngồi nghe & Câu hỏi trung tâm
- **Thời gian:** `01:02.65 – 01:21.93` (`19.28s`) | **Đoạn:** `P009–P010` | **MP3:** `18–21` | **Nền:** M1 Giấy Kẻ Ô → M2 Cổ Thư nhẹ
- **Mốc thoại:** *"Video hôm nay khá dài, các bác cứ pha ấm trà... Phần một thật kỹ... Phần hai và ba gọn hơn... Câu hỏi: lời tiên tri ấy là định mệnh, hay do chính Hùng Bá tự làm cho nó thành sự thật?"*
- **Bố cục & Nhân vật:**
  - `01:02.65`: **Coder Kể Chuyện** (trái, biểu cảm *Nhắm/thanh thản* rồi *Vui*), đặt ấm trà bốc khói lên bàn. Bên phải hiện thanh tiến độ 3 phần video: `[PHẦN 1 — Kể kỹ (to)]` | `[PHẦN 2 — Gọn]` | `[PHẦN 3 — Gọn]`.
  - `01:15.19` (MP3 21): Nền dịu tối nhẹ; **Hùng Bá** hiện ở giữa trên một chiếc cân hai đĩa: bên trái ghi **"ĐỊNH MỆNH"** (cuộn thơ), bên phải ghi **"TỰ TẠO RA"** (bàn tay Hùng Bá).
- **Diễn hoạt & Chữ màn hình:** Khói trà uốn lượn nhẹ 24fps; chữ câu hỏi trung tâm đóng khung rõ nét: *"ĐỊNH MỆNH hay TỰ HÙNG BÁ TẠO RA?"*.
- **Âm thanh & Chuyển cảnh:** SFX rót nước trà róc rách, sau đó nốt đàn trầm tạo dư vị suy ngẫm. **Chuyển:** Xóa mờ (cross-dissolve) sang Hồi 1 (S06).

---

### HỒI 1 — GIẢI NGHĨA "PHONG VÂN" & LỜI TIÊN TRI HÙNG BÁ (`01:21.93 – 03:12.39` | P011–P023 | MP3 `22–50`)

#### S06 | Giải nghĩa chữ "Phong Vân" & Chơi chữ Mã Vinh Thành
- **Thời gian:** `01:21.93 – 01:54.87` (`32.93s`) | **Đoạn:** `P011–P014` | **MP3:** `22–31` | **Nền:** M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Trước khi vào truyện, tôi nói một chút về cái tên. Phong là gió, Vân là mây... phong vân tế hội... Mã Vinh Thành chơi chữ... Gió và mây là hai con người thật... gặp thời thì cũng có lúc hết thời."*
- **Bố cục & Nhân vật:**
  - `01:24`: Hai chữ Hán lớn ở trung tâm: **風 (PHONG – Gió)** với vệt gió xanh lượn quanh, và **雲 (VÂN – Mây)** với đám mây xám-trắng bồng bềnh.
  - `01:30`: Ghép thành cụm **風雲際會 — PHONG VÂN TẾ HỘI** = *Gặp đúng thời, đúng người*.
  - `01:39`: Chữ **風** biến hình (morph/pop) thành chibi **Nhiếp Phong** (biểu cảm *Bình thường*), chữ **雲** biến hình thành chibi **Bộ Kinh Vân** (biểu cảm *Giận/Lạnh*), đứng cách nhau 2,7D.
  - `01:50` (MP3 30–31): Mũi tên đồ thị đi lên cao vút (*Gặp thời*) rồi gãy chúc xuống (*Hết thời*).
- **Diễn hoạt & Chữ màn hình:** Animation chuyển đổi trực quan: *Nghĩa bóng (Thành ngữ)* → *Nghĩa đen (2 con người thật)*.
- **Âm thanh & Chuyển cảnh:** Tiếng gió thổi + tiếng sấm xa nhẹ. **Chuyển:** Zoom vào biểu tượng Thiên Hạ Hội sang S07.

#### S07 | Hùng Bá – Thiên Hạ Hội & Ba môn tuyệt kỹ
- **Thời gian:** `01:54.87 – 02:14.65` (`19.78s`) | **Đoạn:** `P015–P016` | **MP3:** `32–36` | **Nền:** M3 Mực Tàu (tông tím-vàng uy quyền)
- **Mốc thoại:** *"Hùng Bá là bang chủ Thiên Hạ Hội... Ba môn tuyệt kỹ: Thiên Sương Quyền, Bài Vân Chưởng và Phong Thần Cước. Gộp lại thành Tam Phân Thần Chỉ... Tam Phân Quy Nguyên Khí."*
- **Bố cục & Nhân vật:**
  - `01:54.87`: **Hùng Bá** đứng chính giữa trên bậc thềm cao, phía sau là lá cờ/biển hiệu lớn **"THIÊN HẠ HỘI"** áp đảo các cờ bang phái nhỏ xung quanh.
  - `02:03.18`: Quanh Hùng Bá hiện 3 vòng tròn kỹ năng đối xứng tam giác:
    1. **Thiên Sương Quyền** (biểu tượng nắm đấm băng trắng xanh)
    2. **Bài Vân Chưởng** (biểu tượng bàn tay mây xám-đỏ)
    3. **Phong Thần Cước** (biểu tượng lốc gió xanh lam)
  - `02:09`: Ba vòng tròn kéo tụ vào tâm ngực Hùng Bá thành một quả cầu năng lượng vàng-tím sáng rực: **Tam Phân Thần Chỉ → Tam Phân Quy Nguyên Khí** (hình vẽ 3 mũi tên quy về 1 gốc).
- **Diễn hoạt & Chữ màn hình:** Sơ đồ tam giác hợp nhất rất gọn, giúp người xem nhớ luôn cơ chế "3 mảnh ghép" sẽ dùng lại ở S13.
- **Âm thanh & Chuyển cảnh:** Nhạc võ hiệp hào hùng; SFX băng vỡ, gió rít, sấm rền. **Chuyển:** Quả cầu năng lượng thu nhỏ thành bóng mờ, nền chuyển vàng cổ sang S08.

#### S08 | Gặp Nê Bồ Tát – Hai câu sấm truyền
- **Thời gian:** `02:14.65 – 02:47.00` (`32.35s`) | **Đoạn:** `P017–P020` | **MP3:** `37–41` | **Nền:** M2 Cổ Thư
- **Mốc thoại:** *"Một người như vậy vẫn chưa thấy đủ. Ông ta tìm đến Nê Bồ Tát... Câu đầu: Kim lân khởi thị trì trung vật, nhất ngộ phong vân tiện hóa long... Câu sau: Cửu tiêu long ngâm kinh thiên biến, phong vân tế hội thiển thủy du."*
- **Bố cục & Nhân vật:**
  - `02:14`: **Hùng Bá** (trái, biểu cảm *Giận/Tham vọng*, đứng trước ngai nhưng vẫn nhìn ra khoảng trống có chữ *"CHƯA ĐỦ"*) bước sang gặp **Nê Bồ Tát** (phải, biểu cảm *Nhắm/thanh thản*, nón tre che mắt).
  - `02:24.59` (MP3 40 – Câu 1): Nửa trên màn hình trải cuộn giấy vàng sáng:
    > *Kim lân khởi thị trì trung vật, nhất ngộ phong vân tiện hóa long*  
    Minh họa dưới dòng chữ: cá chép vàng gặp gió mây bay thẳng lên trời hóa rồng rực rỡ.
  - `02:34.92` (MP3 41 – Câu 2): Nửa dưới màn hình trải cuộn giấy màu tro sẫm hơn:
    > *Cửu tiêu long ngâm kinh thiên biến, phong vân tế hội thiển thủy du*  
    Minh họa: con rồng vàng khổng lồ kêu vang trên mây, rồi gió và mây xoắn lại kéo rồng rơi xuống vũng **nước nông** cạn trơ đáy, giãy giụa.
- **Diễn hoạt & Chữ màn hình:** Highlight màu đỏ cụm chữ **"phong vân tế hội"** và **"thiển thủy du (nước nông)"**.
- **Âm thanh & Chuyển cảnh:** Đàn tranh căng dần; tiếng sấm rồng ngâm rồi chuyển thành tiếng nước nhỏ giọt khô khốc. **Chuyển:** Cắt thẳng sang S09.

#### S09 | Bóc tách câu thứ hai & Ví dụ đi khám sức khỏe
- **Thời gian:** `02:47.00 – 03:12.39` (`25.39s`) | **Đoạn:** `P021–P023` | **MP3:** `42–50` | **Nền:** M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Nói dễ hiểu hơn: gió mây giúp ông lên. Gió mây cũng kéo ông xuống... Bình thường là điềm lành... Giống như đi khám sức khỏe, bác sĩ bảo tim khỏe nhưng gan có vấn đề, về nhà kể với vợ là bác sĩ khen tim khỏe."*
- **Bố cục & Nhân vật:**
  - `02:47`: Sơ đồ 2 cột đơn giản: mũi tên xanh đi lên (*Gió mây đưa lên*) đối xứng mũi tên đỏ đi xuống (*Gió mây kéo xuống*). **Coder Kể Chuyện** đứng góc trái cầm que chỉ vào chữ *"phong vân tế hội"* bị tô đỏ gạch chân.
  - `03:00.79` (MP3 48–50 – **Gag hài đời thường**): Chuyển nhanh sang tiểu phẩm chibi 2 khung:
    - Khung 1 (Phòng khám): Chibi bác sĩ đeo ống nghe (trái, biểu cảm *Buồn/Lo*) chỉ tờ giấy bệnh án có **Tim: OK (xanh)** + **Gan: CẢNH BÁO (đỏ)**. Chibi bệnh nhân nghe xong chỉ thấy chữ **Tim: OK** sáng chói, phần Gan bị làm mờ/che mất.
    - Khung 2 (Ở nhà): Bệnh nhân mặt *Vui* (`^ ^`) khoe vợ chibi: bóng thoại chỉ hiện hình trái tim xanh to đùng!
- **Diễn hoạt & Chữ màn hình:** Đổi biểu cảm cắt thẳng sắc gọn để đánh đúng nhịp hài của Coder.
- **Âm thanh & Chuyển cảnh:** BGM vui nhẹ kiểu sitcom; SFX *ding!* khi chữ Tim OK bật sáng. **Chuyển:** Xóa trang giấy sang Hồi 2 (S10).

---

### HỒI 2 — BA ĐỒ ĐỆ & CHIẾN THUẬT "CHIA SOURCE CODE" (`03:12.39 – 05:35.90` | P024–P038 | MP3 `51–98`)

#### S10 | Nhiếp Phong – Bắc Ẩm Cuồng Đao & Bệnh máu điên
- **Thời gian:** `03:12.39 – 03:27.83` (`15.44s`) | **Đoạn:** `P024–P025` | **MP3:** `51–54` | **Nền:** M1 Giấy Kẻ Ô → ánh đỏ cảnh báo nhẹ
- **Mốc thoại:** *"Đứa thứ nhất là Nhiếp Phong. Cha của Phong là Nhiếp Nhân Vương, cầm thanh Tuyết Ẩm Đao... căn bệnh truyền đời gọi là 'phong huyết', máu điên... mạnh lên gấp bội nhưng mất hết lý trí."*
- **Bố cục & Nhân vật:**
  - `03:12.39`: Thẻ nhân vật bật ra: **Nhiếp Phong (nhỏ)** (biểu cảm *Bình thường*, nhãn `#1: NHIẾP PHONG`).
  - `03:14`: Phía sau hiện **Nhiếp Nhân Vương** (biểu cảm *Bình thường*), tay tròn cầm **Tuyết Ẩm Đao** (nghiêng 12°, tỏa sương lạnh xanh).
  - `03:20`: Minh họa **"Phong Huyết (Máu điên)"**: thanh đo cơn giận bên cạnh tăng vọt lên mức đỏ → mắt Nhiếp Nhân Vương cắt thẳng sang *Giận* + viền đỏ rực, luồng khí điên cuồng bật ra (`scale` nhân vật nhích lớn 1,15x, biểu tượng thanh "Lý trí" tụt về 0%).
- **Diễn hoạt & Chữ màn hình:** Thanh UI game: `Sức mạnh: x200%` (đỏ) | `Lý trí: 0%` (xám).
- **Âm thanh & Chuyển cảnh:** Tiếng rút đao kim loại lạnh + nhịp tim đập dồn. **Chuyển:** Lưỡi đao băng chém xéo mở sang S11.

#### S11 | Đao Băng đấu Kiếm Lửa – Hai lời dặn ghi nhớ
- **Thời gian:** `03:27.83 – 03:48.66` (`20.83s`) | **Đoạn:** `P026–P027` | **MP3:** `55–60` | **Nền:** M3 Mực Tàu → M1 Giấy Kẻ Ô (nhắc nhớ)
- **Mốc thoại:** *"Mẹ của Phong bỏ đi theo Đoạn Soái, cầm thanh Hỏa Lân Kiếm. Một bên là đao băng, một bên là kiếm lửa... Hùng Bá đưa Nhiếp Phong về... dạy Phong Thần Cước. Các bác nhớ giúp tôi hai thứ: căn bệnh máu điên, và cái tên Đoạn Soái."*
- **Bố cục & Nhân vật:**
  - `03:27.83`: Khung đối đầu kinh điển: trái là **Nhiếp Nhân Vương** (tông xanh băng, **Tuyết Ẩm Đao**), phải là **Đoạn Soái** (tông đỏ lửa, **Hỏa Lân Kiếm**). Ở giữa vệt va chạm chia đôi khung hình thành Băng (xanh) và Lửa (đỏ-cam).
  - `03:36`: Khói tan → **Hùng Bá** bước tới đặt tay/dẫn **Nhiếp Phong (nhỏ)** (biểu cảm *Buồn*) về phía cổng Thiên Hạ Hội; biểu tượng **Phong Thần Cước** gắn vào Phong.
  - `03:41.79` (MP3 59–60 – **Foreshadowing Pin**): **Coder Kể Chuyện** ghim hai tờ giấy note màu vàng lên bảng kẻ ô:
    - 📌 **NOTE 1: Bệnh máu điên (Phong Huyết)**
    - 📌 **NOTE 2: Cái tên Đoạn Soái**
- **Diễn hoạt & Chữ màn hình:** Hiệu ứng ghim giấy *cạch! cạch!* rõ ràng để sau này ở S25 và S27 kéo chính 2 tờ note này ra lại (callback hình ảnh!).
- **Âm thanh & Chuyển cảnh:** SFX đao kiếm giao nhau vang lớn; SFX ghim giấy. **Chuyển:** Lật thẻ sang S12.

#### S12 | Bộ Kinh Vân (Hoắc Kinh Giác) & Đại sư huynh Tần Sương
- **Thời gian:** `03:48.66 – 04:16.69` (`28.03s`) | **Đoạn:** `P028–P030` | **MP3:** `61–71` | **Nền:** M3 Mực Tàu (Vân) → M1 Giấy Kẻ Ô (Tần Sương)
- **Mốc thoại:** *"Đứa thứ hai là Bộ Kinh Vân. Tên thật là Hoắc Kinh Giác. Gia đình tan nát... để ở gần kẻ thù. Hùng Bá dạy Bài Vân Chưởng. Còn một người nữa, hay bị quên nhất. Đó là Tần Sương, đại đệ tử, học Thiên Sương Quyền..."*
- **Bố cục & Nhân vật:**
  - `03:48.66`: Thẻ `#2: BỘ KINH VÂN` (gạch ngang tên cũ *Hoắc Kinh Giác*). Phía sau là bóng ngôi nhà cháy đỏ rực; **Bộ Kinh Vân (nhỏ)** đứng giữa tàn tro, biểu cảm *Giận* (không khóc), mắt nhìn thẳng về phía bóng Hùng Bá.
  - `04:00`: Biểu tượng **Bài Vân Chưởng** (mây xám-đỏ) gắn vào Vân.
  - `04:02.59` (MP3 67–71): Nền sáng lại thành M1. **Tần Sương** (biểu cảm *Bình thường/Hiền*, gắn biểu tượng **Thiên Sương Quyền**) bước vào đứng **chính giữa** Nhiếp Phong và Bộ Kinh Vân. Một cuộn thơ Nê Bồ Tát hiện mờ phía trên: có đánh dấu xanh cho Phong & Vân, còn Tần Sương có nhãn mờ *"Không có tên trong lời tiên tri"*.
- **Diễn hoạt & Chữ màn hình:** Ba đồ đệ đứng thành hàng ngang chuẩn (tâm cách tâm 2,7D): Phong (trái) – Tần Sương (giữa) – Vân (phải).
- **Âm thanh & Chuyển cảnh:** Tiếng lửa cháy (Vân) dịu sang nhạc nhẹ có chút thương cảm (Tần Sương). **Chuyển:** Đổi nền tối lập trình sang S13.

#### S13 | Chia võ công như chia source code / repo
- **Thời gian:** `04:16.69 – 04:42.40` (`25.71s`) | **Đoạn:** `P031–P032` | **MP3:** `72–80` | **Nền:** M4 Dark IDE
- **Mốc thoại:** *"Hùng Bá có ba môn tuyệt kỹ, có ba đồ đệ, nhưng không dạy cho ai đủ cả ba. Mỗi người một mảnh... Giống như chia quyền cho cấp dưới... Mỗi người giữ một mảnh source code, không ai được xem cả repo. Sếp an toàn. Cho đến ngày cả team ngồi lại với nhau..."*
- **Bố cục & Nhân vật:**
  - `04:16.69`: Trên cùng là **Hùng Bá** (gắn nhãn `ADMIN / SẾP`) giữ toàn bộ khối hộp lớn `tam-phan-quy-nguyen-khi.repo` gồm 3 module màu: `[Sương]`, `[Vân]`, `[Phong]`.
  - `04:21`: Hùng Bá kéo thả 3 dây nối xuống 3 đồ đệ: mỗi người chỉ có quyền đọc 1 module (`🔒 Locked` với 2 module kia).
  - `04:30.12` (MP3 77–80): Khung đổi thành giao diện **Git / Code Editor** tối giản! Ba đồ đệ (đeo thẻ nhân viên dev nhỏ hài hước) cầm 3 mảnh file: `suong.ts`, `van.ts`, `phong.ts`. Hùng Bá ngồi rung đùi biểu cảm *Vui* ở góc trên (`Status: Safe`).
  - `04:37`: Ba chibi lén kéo ghế ngồi chụm lại, đẩy 3 mảnh ghép vào nhau → màn hình bật thông báo xanh **`MERGE COMPLETE! Full Repo Revealed`**. Hùng Bá ở góc trên cắt thẳng sang *Ngạc nhiên* rơi cốc cà phê!
- **Diễn hoạt & Chữ màn hình:** Nhấn mạnh bản sắc kênh "Coder Kể Chuyện" — hiệu ứng gõ phím, khóa ổ khóa bật mở, khối code ghép khớp.
- **Âm thanh & Chuyển cảnh:** SFX gõ bàn phím, thông báo Slack/Git *pop!*, còi cảnh báo nhẹ. **Chuyển:** Quét ngang về M1 Giấy Kẻ Ô sang S14.

#### S14 | Phong và Vân trưởng thành – Đối lập hai mặt đồng xu
- **Thời gian:** `04:42.40 – 05:03.29` (`20.89s`) | **Đoạn:** `P033–P035` | **MP3:** `81–87` | **Nền:** M1 Giấy Kẻ Ô (chia đôi Xanh / Đỏ-Xám)
- **Mốc thoại:** *"Hai đứa lớn lên, tính cách trái ngược hẳn nhau. Nhiếp Phong hiền, trọng tình... đôi chân, đánh nhau như gió... Bộ Kinh Vân ít nói, lạnh lùng... 'Bất Khốc Tử'... bàn tay, nặng như mây đen trước bão."*
- **Bố cục & Nhân vật:**
  - Khung chia đôi sắc nét:
    - **Trái (`04:45`):** **Nhiếp Phong trưởng thành** (tóc dài bay nhẹ, biểu cảm *Vui/Hiền*). Nhấn hiệu ứng luồng gió trắng-xanh dưới chân khi lướt nhanh qua lại (squash nhẹ, tốc độ mượt). Tag: *Hiền • Trọng tình • Nhanh như gió*.
    - **Phải (`04:54`):** **Bộ Kinh Vân trưởng thành** (áo choàng đỏ sẫm, biểu cảm *Giận/Lạnh*, giọt nước mắt gạch chéo ❌ kèm nhãn **"Bất Khốc Tử"**). Tay tròn đẩy một luồng chưởng nặng làm mây đen tích tụ, sấm chớp lóe. Tag: *Lạnh • Ít nói • Nặng như bão*.
- **Diễn hoạt & Chữ màn hình:** Chuyển động hai bên đối lập rõ rệt: bên trái lướt cong nhẹ (ease-out bay bổng), bên phải giật mạnh dứt khoát (impact nặng).
- **Âm thanh & Chuyển cảnh:** Tiếng gió lùa thanh thoát (trái) vs tiếng sấm trầm rền (phải). **Chuyển:** Hai khung chập lại thành bản đồ mở rộng ở S15.

#### S15 | Đỉnh cao Thiên Hạ Hội & Tranh cãi phe Phong – phe Vân
- **Thời gian:** `05:03.29 – 05:35.90` (`32.62s`) | **Đoạn:** `P036–P038` | **MP3:** `88–98` | **Nền:** M2 Cổ Thư → M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Phong làm đường chủ Thần Phong Đường, Vân làm đường chủ Phi Vân Đường... Thiên Hạ Hội lên như diều gặp gió... Hai người giống hai mặt của một đồng xu... phe thích Phong và phe thích Vân, cãi nhau ở tiệm thuê truyện không dứt."*
- **Bố cục & Nhân vật:**
  - `05:03`: **Hùng Bá** đứng giữa trên cao, **Nhiếp Phong** (biển *Thần Phong Đường*) bên trái, **Bộ Kinh Vân** (biển *Phi Vân Đường*) bên phải.
  - `05:10`: Bản đồ võ lâm: lá cờ Thiên Hạ Hội mọc liên tiếp san phẳng các chấm đối thủ (hiệu ứng đóng dấu *bộp! bộp! bộp!*).
  - `05:18`: Một đồng xu lớn quay 3D giả lập 2D giữa khung: mặt trước là chibi **Nhiếp Phong** (*Hiền ≠ Yếu*), mặt sau là chibi **Bộ Kinh Vân** (*Lạnh ≠ Ác*).
  - `05:29`: Khung tiệm thuê truyện 8x/9x: 2 nhóm chibi độc giả ngồi đối diện nhau giữa kệ truyện, một bên giơ poster xanh **"TEAM PHONG"**, một bên giơ poster đỏ **"TEAM VÂN"**, bong bóng tranh cãi nổi liên tục.
- **Diễn hoạt & Chữ màn hình:** Nhịp nhanh, vui ở cuối Hồi 2 trước khi rẽ sang bi kịch ở Hồi 3.
- **Âm thanh & Chuyển cảnh:** BGM sôi nổi, tiếng đóng dấu, tiếng xì xào hài hước. **Chuyển:** Đèn sầm tối đột ngột, zoom vào đôi mắt lo âu của Hùng Bá sang S16.

---

### HỒI 3 — ÂM MƯU KHỔNG TỪ, VĂN SỬU SỬU & CÁI KẾT HÙNG BÁ (`05:35.90 – 08:41.84` | P039–P065 | MP3 `99–165`)

#### S16 | Nỗi sợ của Hùng Bá & Quân cờ Khổng Từ
- **Thời gian:** `05:35.90 – 06:00.44` (`24.54s`) | **Đoạn:** `P039–P042` | **MP3:** `99–107` | **Nền:** M3 Mực Tàu (u tối) → điểm hồng ấm khi Khổng Từ xuất hiện
- **Mốc thoại:** *"Nhưng Hùng Bá vẫn sợ. Vì ông ta nhớ ra câu thơ thứ hai... Hai đứa mà hợp lại, đó chính là 'phong vân tế hội'... Công cụ ông ta chọn là Khổng Từ... người duy nhất Bộ Kinh Vân thật lòng thương."*
- **Bố cục & Nhân vật:**
  - `05:35.90`: Cận mặt **Hùng Bá** (biểu cảm *Lo/Buồn → Giận*), phía sau hiện bóng mờ dòng chữ đỏ **"PHONG VÂN TẾ HỘI – THIỂN THỦY DU"**.
  - `05:40`: Cảnh xa: **Phong** và **Vân** đứng gần nhau trò chuyện → Hùng Bá dùng tay (bóng tay lớn) đặt một quân cờ hình **Khổng Từ** chen thẳng vào giữa hai người.
  - `05:51`: Khung sáng dịu lên: **Khổng Từ** (áo hồng phấn, biểu cảm *Vui* hiền hậu). **Bộ Kinh Vân** đứng cạnh, lần duy nhất ánh mắt *Giận/Lạnh* hạ xuống thành *Bình thường/Nhắm thanh thản* với chấm sáng nhỏ ấm áp.
- **Diễn hoạt & Chữ màn hình:** Tương phản mạnh giữa sự ấm áp mong manh của Khổng Từ và bàn tay điều khiển như quân cờ của Hùng Bá.
- **Âm thanh & Chuyển cảnh:** Đàn nhị trầm buồn, tiếng quân cờ đặt xuống bàn gỗ *cạch!*. **Chuyển:** Xoáy giọt thuốc vào chén trà sang S17.

#### S17 | Đổ thuốc độc vào chén trà & Bi kịch Khổng Từ
- **Thời gian:** `06:00.44 – 06:31.31` (`30.87s`) | **Đoạn:** `P043–P046` | **MP3:** `108–118` | **Nền:** M3 Mực Tàu (tông đỏ sẫm – đen)
- **Mốc thoại:** *"Hùng Bá biết điều đó. Ông đem cô gả cho Tần Sương... như người ta nhỏ từng giọt thuốc độc vào chén trà. Cuối cùng, Bộ Kinh Vân ra tay, và Khổng Từ lao ra đỡ đòn cho Nhiếp Phong. Cô chết... ba sư huynh đệ quay lưng với nhau."*
- **Bố cục & Nhân vật:**
  - `06:00`: Sơ đồ tam giác giữa **Tần Sương** (cưới Khổng Từ), **Nhiếp Phong** và **Bộ Kinh Vân**; từng giọt mực đen từ trên nhỏ xuống chén trà ở giữa, lan ra chữ: *Ghen tuông • Nghi ngờ • Hiểu lầm*.
  - `06:12` (MP3 112–113 – **Đỉnh bi kịch**): **Bộ Kinh Vân** (trái, *Giận*, chưởng lực đỏ-đen bùng phát) tung chưởng về phía **Nhiếp Phong** (phải, *Ngạc nhiên*). Đúng lúc luồng chưởng sắp chạm, **Khổng Từ** lao chắn vào giữa! Khung hình đóng băng (freeze-frame trắng-đỏ 12 frame), biểu cảm Vân cắt thẳng sang *Ngạc nhiên → Buồn* tột độ.
  - `06:19`: Khổng Từ ngã xuống trong vòng tay (gợi tả bằng dáng cúi ôm sát), cánh hoa hồng rơi chậm.
  - `06:27`: Ba bóng chibi **Tần Sương – Nhiếp Phong – Bộ Kinh Vân** quay lưng bước về ba hướng khác nhau, đường nứt xé toạc mặt đất. Ở góc trên bóng tối, **Hùng Bá** đứng khoanh sau bức rèm, biểu cảm *Vui* lạnh lùng.
- **Diễn hoạt & Chữ màn hình:** Làm chậm thời gian (slow-motion) ngay cú đỡ đòn, cắt trắng sáng chói rồi chìm vào im lặng nặng nề.
- **Âm thanh & Chuyển cảnh:** SFX nhỏ giọt nước, chưởng nổ bị bóp nghẹt (muffled), tiếng đàn dây kéo dài đau đớn. **Chuyển:** Cắt bất ngờ sang tiếng quạt giấy phành phạch ở S18.

#### S18 | Văn Sửu Sửu phản chủ – Lương tâm của gã hề
- **Thời gian:** `06:31.31 – 07:09.07` (`37.76s`) | **Đoạn:** `P047–P051` | **MP3:** `119–131` | **Nền:** M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Nhưng có một người không chịu được nữa. Đó là Văn Sửu Sửu... gã hầu cận lố bịch nhất... Vậy mà chính gã này lại phản chủ. Gã kể hết sự thật cho Tần Sương... Trong đời thật cũng vậy... người ngồi ở phòng sếp, nói năng điềm đạm..."*
- **Bố cục & Nhân vật:**
  - `06:34`: **Văn Sửu Sửu** nhảy vào khung, áo vàng-tím lòe loẹt, quạt phe phẩy, biểu cảm *Vui* nịnh hót bên cạnh Hùng Bá (nhãn hài hước: *"Nhân vật tấu hài"*).
  - `06:43`: Tông màu dịu nghiêm túc lại: **Văn Sửu Sửu** hạ quạt xuống, biểu cảm cắt thẳng sang *Buồn/Nghiêm*, lén chạy sang gặp **Tần Sương** (biểu cảm *Ngạc nhiên*), mở cuộn bằng chứng có hình Hùng Bá giật dây quân cờ Khổng Từ.
  - `06:57` (MP3 128–131 – **So sánh đời thực công sở**): Chia đôi màn hình kiểu văn phòng hiện đại:
    - Trái: Anh đồng nghiệp chibi áo lòe loẹt hay nói to, hay pha trò (biểu cảm *Vui*) — gắn dấu tim nhỏ ẩn bên trong ngực.
    - Phải: Cửa kính mờ *"PHÒNG SẾP"*, một nhân vật mặc vest chỉnh tề nói năng điềm đạm, nhưng bóng đổ phía sau hình quân cờ/dao găm.
- **Diễn hoạt & Chữ màn hình:** Chữ nhấn: *"Lương tâm đôi khi ở nơi ta ít ngờ nhất"*.
- **Âm thanh & Chuyển cảnh:** Nhạc châm biếm nhẹ rồi chuyển sang âm hưởng trân trọng. **Chuyển:** Cuộn bằng chứng mở thành chiến trường ở S19.

#### S19 | Ba anh em tái hợp & Ma Ha Vô Lượng hạ Hùng Bá
- **Thời gian:** `07:09.07 – 07:35.78` (`26.70s`) | **Đoạn:** `P052–P056` | **MP3:** `132–143` | **Nền:** M3 Mực Tàu (bão tố)
- **Mốc thoại:** *"Biết sự thật rồi, ba người làm lành. Họ cùng quay lại đối đầu Hùng Bá... Nhưng có một thứ ông không biết: Ma Ha Vô Lượng... Ma ha là lớn, Vô lượng là không đo đếm được. Hùng Bá thua. Đúng câu thơ thứ hai."*
- **Bố cục & Nhân vật:**
  - `07:09`: **Tần Sương – Nhiếp Phong – Bộ Kinh Vân** quay mặt lại, đứng chung hàng đối diện **Hùng Bá** bên phải.
  - `07:13`: Hùng Bá phóng **Tam Phân Quy Nguyên Khí** đẩy lùi từng người khi đánh lẻ.
  - `07:18`: **Phong** (luồng gió xanh) và **Vân** (luồng mây đỏ-xám) lao tới hợp lực: hai vòng xoáy cuộn vào nhau thành cột lốc khổng lồ **MA HA VÔ LƯỢNG** choán gần kín khung hình!
  - `07:23`: Chú thích chữ gọn góc trên trong lúc lốc xoáy tích năng lượng: **Ma Ha (Tiếng Phạn) = Lớn** | **Vô Lượng = Không đo được**.
  - `07:30.89` (MP3 140 – **Cú chốt 1 giây**): Cột lốc đập trúng — **Hùng Bá** văng ra, mũ rơi, biểu cảm *Ngạc nhiên → Buồn*. Chữ hiện lớn: **"HÙNG BÁ THUA"**.
  - `07:31.92`: Hình con rồng vàng mắc cạn dưới vũng nước nông hiện đè mờ phía sau Hùng Bá.
- **Diễn hoạt & Chữ màn hình:** Squash & stretch cực đại (0,78–1,25) + rung khung 10 frame đúng khoảnh khắc MP3 140.
- **Âm thanh & Chuyển cảnh:** Nhạc chiến đấu dồn dập → tiếng nổ chấn động → im bặt ở *"Hùng Bá thua."* **Chuyển:** Bóng đen ập vào từ hai mép màn hình sang S20.

#### S20 | Thiên Trì Thập Nhị Sát & Người gác cổng Vô Danh
- **Thời gian:** `07:35.78 – 08:01.95` (`26.17s`) | **Đoạn:** `P057–P060` | **MP3:** `144–152` | **Nền:** M3 Mực Tàu → ánh sáng trắng thanh khiết
- **Mốc thoại:** *"Hùng Bá vừa yếu đi thì Thiên Trì Thập Nhị Sát kéo đến đòi mạng. Lúc ấy một người xuất hiện. Đó là Vô Danh... thiên hạ đệ nhất kiếm... giống như người gác cổng của võ lâm... điều kiện: Hùng Bá phải tự phế võ công."*
- **Bố cục & Nhân vật:**
  - `07:35`: **Hùng Bá** gục giữa khung; 12 bóng chibi đen mắt trắng (**Thiên Trì Thập Nhị Sát**) bao vây tứ phía với vũ khí đủ loại.
  - `07:41`: Một vệt kiếm khí trắng mảnh cắt ngang không gian — **Vô Danh** bước vào giữa (áo trắng-xám, biểu cảm *Nhắm/thanh thản*, tay giữ nhẹ **Anh Hùng Kiếm**). 12 sát thủ lập tức dừng khựng, văng dạt ra ngoài.
  - `07:48`: Hình ẩn dụ trực quan: **Vô Danh** đứng thanh thản trước một cánh cổng lớn ghi chữ **"VÕ LÂM"**; mỗi khi mặt đất bên sau rung lắc nứt vỡ, ông nhẹ nhàng đưa tay chắn lại.
  - `07:57`: Vô Danh quay sang Hùng Bá, biểu tượng quả cầu *Tam Phân Quy Nguyên Khí* trên người Hùng Bá bị gạch chéo vỡ vụn (*Tự phế võ công*).
- **Diễn hoạt & Chữ màn hình:** Nhịp của Vô Danh cực kỳ chậm, tĩnh, ít động tác thừa — đối lập hoàn toàn với sự ồn ào của 12 sát thủ.
- **Âm thanh & Chuyển cảnh:** Tiếng sáo/đàn nhị tĩnh lặng, 1 tiếng kiếm ngân *keng!* duy nhất. **Chuyển:** Mờ sang ánh nắng chiều ấm ở S21.

#### S21 | Hùng Bá phế võ ẩn cư cùng U Nhược
- **Thời gian:** `08:01.95 – 08:11.99` (`10.04s`) | **Đoạn:** `P061` | **MP3:** `153–155` | **Nền:** M1 Giấy Kẻ Ô (tông chiều vàng ấm)
- **Mốc thoại:** *"Hùng Bá làm theo. Ông ta lui về ẩn cư, sống cùng U Nhược, con gái ruột của mình. Lần đầu tiên trong đời, người muốn làm chủ thiên hạ chỉ còn là một ông già với một đứa con gái."*
- **Bố cục & Nhân vật:**
  - Ngôi nhà gỗ nhỏ giữa hồ/vườn trúc vẽ nét tối giản.
  - **Hùng Bá (biến thể Ẩn cư)**: không còn áo bào tím-vàng hay vương miện, chỉ mặc áo vải xám giản dị, tóc xõa bạc, biểu cảm *Nhắm/thanh thản*. Bên cạnh là **U Nhược** (áo xanh ngọc, biểu cảm *Vui*), rót trà cho cha.
- **Diễn hoạt & Chữ màn hình:** Lá trúc rơi chậm; camera zoom ra xa nhẹ để tạo cảm giác bình yên ngắn ngủi trước cơn bão.
- **Âm thanh & Chuyển cảnh:** Tiếng chim hót, nước suối nhẹ. **Chuyển:** Một vệt bóng đen cùng mũi kiếm đen cắt ngang khung sang S22.

#### S22 | Tuyệt Thế Hảo Kiếm – Cái chết của U Nhược và Hùng Bá
- **Thời gian:** `08:11.99 – 08:41.84` (`29.85s`) | **Đoạn:** `P062–P065` | **MP3:** `156–165` | **Nền:** M3 Mực Tàu (xám lạnh – đỏ sẫm)
- **Mốc thoại:** *"Rồi một ngày, Bộ Kinh Vân tìm đến, tay cầm Tuyệt Thế Hảo Kiếm. U Nhược đỡ đòn cho cha, chết. Còn Hùng Bá... tự lao vào mũi kiếm của Bộ Kinh Vân. Người cả đời dùng con gái nuôi làm quân cờ, cuối cùng có con gái ruột chết thay mình... Hai người con gái, một nuôi, một ruột, cùng một số phận."*
- **Bố cục & Nhân vật:**
  - `08:11.99`: **Bộ Kinh Vân** bước vào từ trái, áo choàng đỏ bay ngược, tay tròn nắm **Tuyệt Thế Hảo Kiếm** (nghiêng 12°, lưỡi đen tỏa sát khí).
  - `08:16`: Lặp lại bố cục đối xứng đầy ám ảnh của S17: mũi kiếm lao tới → **U Nhược** lao chắn trước mặt Hùng Bá! Mắt Hùng Bá cắt thẳng sang *Ngạc nhiên → Buồn* (giọt lệ đầu tiên và duy nhất của Hùng Bá).
  - `08:20`: Hùng Bá nhắm mắt (*Nhắm/thanh thản*), chủ động bước thẳng về phía mũi kiếm đen. Khung hình chuyển thành silhouette trắng-đen tĩnh lặng.
  - `08:27` (MP3 160–165 – **Khung đối chiếu song song**): Màn hình chia đôi mờ ảo trên nền xám:
    - Trái: **Khổng Từ** (*Con gái nuôi — Quân cờ*)
    - Phải: **U Nhược** (*Con gái ruột — Chết thay cha*)
    Ở giữa là bóng quân cờ vỡ làm đôi.
- **Diễn hoạt & Chữ màn hình:** Không vẽ máu me trực diện (giữ đúng tinh thần chibi tinh tế); dùng dải lụa hồng (Khổng Từ) và dải lụa xanh ngọc (U Nhược) rơi xuống mặt đất.
- **Âm thanh & Chuyển cảnh:** Tiếng kiếm xuyên gió rồi im bặt; nhạc nền piano/cổ cầm chậm buồn kết thúc chương Hùng Bá. **Chuyển:** Tối dần (fade to black 0,5s) sang Hồi 4 (S23).

---

### HỒI 4 — TUYỆT VÔ THẦN, LONG CỐT, PHONG NHẬP MA & KẾT PHẦN 1 (`08:41.84 – 11:47.99` | P066–P090 | MP3 `166–230`)

#### S23 | Rắn mất đầu – Tuyệt Vô Thần & Nâng tầm hai quốc gia
- **Thời gian:** `08:41.84 – 09:09.67` (`27.83s`) | **Đoạn:** `P066–P068` | **MP3:** `166–173` | **Nền:** M2 Cổ Thư (Bản đồ Đông Á)
- **Mốc thoại:** *"Hùng Bá chết, Thiên Hạ Hội như con rắn mất đầu. Rơi vào tay Thiên Trì Thập Nhị Sát, rồi Tuyệt Vô Thần, chủ Vô Thần Tuyệt Cung ở Đông Doanh (Nhật Bản)... Đổi hẳn quy mô... chuyện hai quốc gia. Tuyệt Tâm mưu đưa cha lên ngôi vua Trung Nguyên..."*
- **Bố cục & Nhân vật:**
  - `08:41.84`: Biển hiệu **Thiên Hạ Hội** rơi gãy làm đôi; lá cờ đen của 12 sát thủ cắm lên rồi bị bàn tay giáp vàng khổng lồ của **Tuyệt Vô Thần** nhổ phăng thay bằng cờ **Vô Thần Tuyệt Cung**.
  - `08:52`: Camera **zoom out** mạnh từ một ngôi nhà bang phái ra cả bản đồ biển rộng: mũi tên đỏ lớn bắn từ **Đông Doanh (Nhật Bản)** sang **Trung Nguyên**.
  - `09:00`: Bên phải là **Tuyệt Vô Thần** (giáp vàng-đen, biểu cảm *Giận/Ngạo*) và con trai **Tuyệt Tâm** (biểu cảm *Bình thường/Thâm hiểm*, tay chỉ vào chiếc ngai vàng Trung Nguyên). Bên trái, 4 nhân vật **Vô Danh – Phong – Vân – Tần Sương** đồng loạt bước ra chặn mũi tên đỏ.
- **Diễn hoạt & Chữ màn hình:** Thanh quy mô nhảy cấp: `CẤP ĐỘ: Nội bộ bang phái` → `CHIẾN TRANH HAI QUỐC GIA`.
- **Âm thanh & Chuyển cảnh:** Trống trận taiko kiểu Nhật vang dồn. **Chuyển:** Zoom xuyên qua bóng Tuyệt Vô Thần ra bóng lớn phía sau sang S24.

#### S24 | Thiên Hoàng Đông Doanh & Âm mưu chặt Long Mạch
- **Thời gian:** `09:09.67 – 09:35.43` (`25.75s`) | **Đoạn:** `P069–P070` | **MP3:** `174–180` | **Nền:** M2 Cổ Thư → Mặt cắt địa chất 2D
- **Mốc thoại:** *"Nhưng Tuyệt Vô Thần chỉ là quân tiên phong. Kẻ đứng sau là Thiên Hoàng Đông Doanh. Mục tiêu là lấy Long Cốt để 'chặt đứt long mạch'... Theo quan niệm phong thủy xưa, long mạch là mạch đất nuôi khí vận của một quốc gia... chiến tranh đánh vào tận gốc."*
- **Bố cục & Nhân vật:**
  - `09:09`: **Thiên Hoàng Đông Doanh** (hoàng bào đỏ-vàng, biểu cảm *Giận/Lạnh*) hiện lên cao lớn phía sau Tuyệt Vô Thần.
  - `09:16`: Minh họa mặt cắt lòng đất Trung Nguyên: bên dưới các dãy núi chạy một đường mạch phát sáng vàng hình **xương rồng khổng lồ (Long Cốt / Long Mạch)**, dẫn luồng khí vàng lên nuôi dưỡng đất nước trên mặt đất.
  - `09:26`: Một thanh kiếm Nhật chém bổ thẳng xuống đường mạch vàng (chú thích: *"CHẶT LONG MẠCH = CẮT TẬN GỐC KHÍ VẬN"*), đất phía trên tối sầm đi.
- **Diễn hoạt & Chữ màn hình:** Sơ đồ phong thủy cực dễ hiểu bằng đường sáng phát quang chảy như mạch điện trong lòng đất.
- **Âm thanh & Chuyển cảnh:** Tiếng rung địa chấn sâu dưới lòng đất. **Chuyển:** Xé khung xuống hang tối sang S25.

#### S25 | Học Ma Đao – Cú lật Nhiếp Phong Nhập Ma
- **Thời gian:** `09:35.43 – 09:52.42` (`17.00s`) | **Đoạn:** `P071–P074` | **MP3:** `181–186` | **Nền:** M3 Mực Tàu (đỏ-tím rực)
- **Mốc thoại:** *"Tuyệt Vô Thần quá mạnh. Nhiếp Phong tìm đến Đệ Nhất Tà Hoàng để học Ma Đao. Các bác còn nhớ căn bệnh máu điên mà tôi dặn nhớ chứ? Ma Đao cộng với máu điên. Nhiếp Phong nhập ma. Cậu bé hiền nhất truyện, giờ quay sang giúp Thiên Hoàng đoạt Long Cốt."*
- **Bố cục & Nhân vật:**
  - `09:35`: **Tuyệt Vô Thần** bật giáp vàng Kim Chung Tráo đánh bật Phong và Vân. **Nhiếp Phong** (biểu cảm *Buồn/Quyết tâm*) bước vào bóng tối gặp bóng **Đệ Nhất Tà Hoàng**, nhận thanh **Ma Đao** đen-tím.
  - `09:42.59` (MP3 183 – **Callback tờ Note #1 từ S11!**): Tờ giấy note vàng từ S11 bay vút ra giữa màn hình: `📌 NOTE 1: BỆNH MÁU ĐIÊN` + `⚔️ MA ĐAO` = **`NHẬP MA!`**
  - `09:46`: Biến hình cận cảnh **Nhiếp Phong**: mắt chuyển đỏ rực, tóc dựng tung, luồng khí tím-đỏ bùng nổ rung khung!
  - `09:49`: Cú lật đội hình: **Nhiếp Phong (Nhập Ma)** đứng hẳn sang phía bên phải, kề vai cùng **Thiên Hoàng** quay mặt đối đầu với phe chính nghĩa.
- **Diễn hoạt & Chữ màn hình:** Cắt màu đỏ-đen chớp nhanh (flash 3 frame) đúng chữ *"Nhiếp Phong nhập ma"*.
- **Âm thanh & Chuyển cảnh:** Tiếng kim loại gầm rú, nhịp tim đập nhanh rồi vỡ thành âm thanh méo (distortion) nhẹ. **Chuyển:** Dịu ánh sáng sang S26.

#### S26 | Giải mã tâm lý Phong – Nỗi sợ giống cha mình
- **Thời gian:** `09:52.42 – 10:26.36` (`33.94s`) | **Đoạn:** `P075–P077` | **MP3:** `187–198` | **Nền:** M1 Giấy Kẻ Ô → M3 xám lạnh (chiếc gương)
- **Mốc thoại:** *"Đây là một trong những cú lật đẹp nhất của Phong Vân. Suốt phần một, độc giả lo Bộ Kinh Vân sẽ thành ác nhân... Cuối cùng người sa ngã lại là Nhiếp Phong... Phong lớn lên trong sợ hãi... Giống như một người cả đời thề không bao giờ giống bố mình. Rồi một ngày nhìn vào gương, giật mình."*
- **Bố cục & Nhân vật:**
  - `09:52`: Bảng dự đoán của độc giả: thanh đo "Nguy cơ hóa ác" — **Bộ Kinh Vân** đầy 95% đỏ chót, **Nhiếp Phong** chỉ 5% xanh lá. Rồi dấu mũi tên đỏ đột ngột đảo ngược chỉ thẳng vào Phong!
  - `10:06`: **Nhiếp Phong** bước đi phía trước, luôn ngoái nhìn chiếc bóng lớn đằng sau mình là hình bóng **Nhiếp Nhân Vương** phát cuồng. Phong giữ biểu cảm *Buồn/Gồng*, cố gắng sống hiền để chạy trốn chiếc bóng.
  - `10:20.94` (MP3 197–198 – **Hình ảnh đắt giá**): **Nhiếp Phong** đứng trước một tấm gương thẳng đứng giữa màn hình. Bên ngoài gương là Phong hiền lành (biểu cảm *Ngạc nhiên* giật mình), còn trong gương phản chiếu lại chính hình ảnh **Nhiếp Nhân Vương / Phong Nhập Ma** mắt đỏ!
- **Diễn hoạt & Chữ màn hình:** Góc nhìn tinh tế, ít chuyển động thừa ở đoạn chiếc gương để lời bình của Coder thấm sâu.
- **Âm thanh & Chuyển cảnh:** Piano đơn âm trầm lắng; SFX kính nứt rất khẽ ở giây cuối. **Chuyển:** Tờ note thứ 2 bay ra cắt ngang sang S27.

#### S27 | Đoạn Lãng xuất hiện – Cái bóng thuở nhỏ
- **Thời gian:** `10:26.36 – 10:49.76` (`23.40s`) | **Đoạn:** `P078–P080` | **MP3:** `199–207` | **Nền:** M1 Giấy Kẻ Ô → chia sáng/tối
- **Mốc thoại:** *"Rồi có thêm một nhân vật nhảy vào tranh Long Cốt. Đó là Đoạn Lãng. Các bác còn nhớ cái tên Đoạn Soái tôi dặn chứ? Đoạn Lãng là bạn thuở nhỏ của Nhiếp Phong... Phong được Hùng Bá trọng dụng... Còn Lãng thì không. Lãng ghen tị với Phong cả một đời."*
- **Bố cục & Nhân vật:**
  - `10:26`: Một bóng áo đỏ-cam lao cắt ngang cướp ánh sáng từ Long Cốt: thẻ tên **`ĐOẠN LÃNG`**.
  - `10:30.10` (MP3 201–202 – **Callback tờ Note #2 từ S11!**): Tờ note vàng `📌 NOTE 2: ĐOẠN SOÁI` bay ra, nối đường phả hệ xuống **Đoạn Lãng** cầm **Hỏa Lân Kiếm**.
  - `10:37`: Flashback hai khung nhỏ cạnh nhau: **Nhiếp Phong (nhỏ)** và **Đoạn Lãng (nhỏ)** cùng bước vào cổng Thiên Hạ Hội. Đèn sân khấu (spotlight) chiếu rực vào **Phong** (đeo biển *Đường chủ*, xung quanh nhiều trái tim/vỗ tay), còn **Đoạn Lãng** đứng ngay bên cạnh nhưng bị chìm hoàn toàn vào vùng bóng râm xám, biểu cảm *Buồn → Giận*.
- **Diễn hoạt & Chữ màn hình:** Visual storytelling rõ ràng về nỗi ấm ức của "người đứng ngoài ánh đèn".
- **Âm thanh & Chuyển cảnh:** Tiếng lửa cháy lách tách từ Hỏa Lân Kiếm. **Chuyển:** Luồng lửa quét ngang sang S28.

#### S28 | Phá hủy Long Cốt & Thiên Hoàng tử trận Lăng Vân Quật
- **Thời gian:** `10:49.76 – 11:01.88` (`12.12s`) | **Đoạn:** `P081–P082` | **MP3:** `208–210` | **Nền:** M3 Mực Tàu (hang động Lăng Vân Quật)
- **Mốc thoại:** *"Đoạn Lãng cướp được Long Cốt. Phong, Vân và Tần Sương cùng ra tay đánh hắn, và Long Cốt bị phá hủy. Thiên Hoàng thì chết ở Lăng Vân Quật, sau khi chiêu 'hoàn mỹ nhất chiêu' của hắn bị phá."*
- **Bố cục & Nhân vật:**
  - `10:49`: **Đoạn Lãng** ôm bộ **Long Cốt** phát sáng chạy sang phải; ba luồng khí từ **Phong – Vân – Tần Sương** đồng loạt ập tới → bộ Long Cốt nổ vỡ thành hàng trăm mảnh sáng bay tan (hiệu ứng burst 2D).
  - `10:55`: Nền hang **Lăng Vân Quật** (có bóng Phật Lạc Sơn mờ). **Thiên Hoàng** vẽ một đường kiếm hoàn mỹ trắng chói (chữ: *"HOÀN MỸ NHẤT CHIÊU"*), lập tức bị một đường kiếm/chưởng cắt gãy đôi → Thiên Hoàng đổ gục, mũ miện lăn xuống đất.
- **Diễn hoạt & Chữ màn hình:** Nhịp dựng nhanh, gọn, dứt khoát như highlight cuối chiến dịch.
- **Âm thanh & Chuyển cảnh:** Tiếng vỡ giòn tan + tiếng kiếm gãy. **Chuyển:** Tiếng gió rít trên đỉnh vách núi sang S29.

#### S29 | Kỳ Lân Ma & Cú đẩy trên vách núi (Kết Phần 1 – Kỳ 114)
- **Thời gian:** `11:01.88 – 11:24.36` (`22.48s`) | **Đoạn:** `P083–P087` | **MP3:** `211–221` | **Nền:** M3 Mực Tàu (đỉnh vách núi mây mù)
- **Mốc thoại:** *"Long Cốt mất... Nhưng Nhiếp Phong vẫn chưa tỉnh lại. Kỳ Lân Ma đang chiếm dần thân xác Phong... Lúc này Bộ Kinh Vân, đứa không bao giờ khóc, làm một việc. Hắn đánh tan tâm ma trong người Phong, đẩy Phong trở lại lên vách núi. Còn chính hắn thì rơi xuống. Và biến mất. Phần một kết thúc ở đây. Kỳ thứ 114."*
- **Bố cục & Nhân vật:**
  - `11:01`: Mép vách núi dựng đứng bên phải, vực sâu mây trắng cuộn bên dưới. **Nhiếp Phong (Nhập Ma)** quỳ gục, bóng **Kỳ Lân Ma** đen-đỏ bao trùm gần kín 80% cơ thể Phong.
  - `11:11`: **Bộ Kinh Vân** (áo choàng đỏ rách tả tơi) lao tới, tay tròn đặt mạnh phát luồng ánh sáng trắng đánh tan bóng đen Kỳ Lân Ma khỏi người Phong → mắt Phong trở lại bình thường (*Ngạc nhiên → Buồn*).
  - `11:15` (**Khung hình biểu tượng nhất video**): Hai người trượt sát mép vực. Vân dùng hết sức **đẩy Phong ngược lên bờ đá an toàn**, còn chính Vân buông mình rơi ngửa xuống biển mây! Biểu cảm Vân khi rơi cắt từ *Giận/Gồng* sang *Nhắm/thanh thản* — nhẹ nhõm lần đầu tiên.
  - `11:20.85`: Màn hình chìm dần vào sương mây trắng, dòng chữ nhỏ hiện thanh lịch: **`HẾT PHẦN 1 — KỲ 114`**.
- **Diễn hoạt & Chữ màn hình:** Làm chậm khung rơi (slow-mo), áo choàng đỏ của Vân là đốm màu duy nhất chìm vào nền mây trắng xám (trễ 4 frame theo gió).
- **Âm thanh & Chuyển cảnh:** Tiếng gió rít chuyển thành nhạc dây cao trào đầy xúc động rồi lắng hẳn khi Vân chìm vào mây. **Chuyển:** Giữ nguyên khung mây trắng tan dần sang S30.

#### S30 | Mây che cho gió rồi tan đi – Cái kết trong lòng độc giả
- **Thời gian:** `11:24.36 – 11:47.99` (`23.62s`) | **Đoạn:** `P088–P090` | **MP3:** `222–230` | **Nền:** M1 Giấy Kẻ Ô (tông dịu sáng)
- **Mốc thoại:** *"Các bác nhớ lại đầu truyện giúp tôi. Bộ Kinh Vân vào Thiên Hạ Hội vì hận... Vậy mà người cuối cùng hắn liều mạng cứu lại là đứa em... Hùng Bá chia rẽ suốt bao năm... Không thành. Mây che cho gió, rồi tan đi."*
- **Bố cục & Nhân vật:**
  - `11:24`: Cắt ghép đối chiếu nhanh: **Vân (nhỏ)** đứng giữa tàn tro hận thù (S12) ↔ **Vân (lớn)** đẩy cứu **Phong** (S29).
  - `11:35`: Bóng **Hùng Bá** giăng lưới chia rẽ và quân cờ Khổng Từ bị một luồng gió và mây cuốn bay sạch; đóng dấu chữ gọn: *"KHÔNG THÀNH"*.
  - `11:41` (MP3 229–230): Hình ẩn dụ thơ mộng tối giản: một đám **Mây trắng (Vân)** ôm che lấy luồng **Gió xanh (Phong)** khỏi tia sét, rồi đám mây từ từ tan thành hạt sáng bay đi. Chữ đẹp giữa khung: *"Mây che cho gió, rồi tan đi."*
- **Diễn hoạt & Chữ màn hình:** Dừng nhịp 0,5s cuối cảnh tạo dấu chấm lặng trước khi mở sang Phần 2.
- **Âm thanh & Chuyển cảnh:** Cổ cầm lắng đọng. **Chuyển:** Tiếng nước sông vỗ bờ kéo sang Hồi 5 (S31).

---

### HỒI 5 — PHẦN 2: TRÁC SƠN, ĐẾ THÍCH THIÊN & BI KỊCH ĐOẠN LÃNG (`11:47.99 – 14:14.57` | P091–P108 | MP3 `231–277`)

#### S31 | Mở Phần 2 – Hoài Không gặp ngư dân Trác Sơn
- **Thời gian:** `11:47.99 – 12:28.48` (`40.49s`) | **Đoạn:** `P091–P094` | **MP3:** `231–242` | **Nền:** M1 Giấy Kẻ Ô (bờ sông yên bình)
- **Mốc thoại:** *"Nhưng truyện vẫn tiếp tục. Phần hai mở đầu bằng Hoài Không, đi tìm Tuyệt Thế Hảo Kiếm. Gặp người đánh cá tên Trác Sơn... mặt giống hệt Bộ Kinh Vân... Bộ Kinh Vân chưa chết... Truyện còn bán chạy thì nhân vật còn sống... Người cả đời sống vì thù hận, cuối cùng chỉ yên bình được khi quên."*
- **Bố cục & Nhân vật:**
  - `11:47`: Tiêu đề chuyển phần bật nhẹ: **`PHẦN 2`**. **Hoài Không** (trái, biểu cảm *Bình thường/Tò mò*) bước tới bờ sông vẽ nét mảnh, tay cầm tờ giấy vẽ hình *Tuyệt Thế Hảo Kiếm*.
  - `11:55`: Bên phải bờ sông, một người đánh cá đội nón lá (**Trác Sơn** — biến thể ngư dân của Bộ Kinh Vân, áo nâu, cầm lưới cá, biểu cảm *Nhắm/thanh thản* rồi *Vui* nhẹ). Nón lá khẽ nhấc lên: khuôn mặt y hệt Bộ Kinh Vân! Hoài Không cắt sang *Ngạc nhiên*.
  - `12:05`: Bong bóng ký ức mờ (hình áo choàng đỏ, kiếm đen, Nhiếp Phong) dần hiện lại quanh đầu Trác Sơn → chuyển về **Bộ Kinh Vân** đứng cạnh **Nhiếp Phong** tái xuất.
  - `12:11` (MP3 239–242): **Coder Kể Chuyện** ló vào góc trái cười hóm hỉnh bên biểu đồ *"Doanh số truyện tranh ↑ = Nhân vật còn sống"*, rồi biểu cảm lắng lại về *Buồn/Suy tư* khi hiện lại hình ngư dân Trác Sơn bình yên kéo lưới bên sông kèm câu chữ: *"Chỉ yên bình được khi quên."*
- **Diễn hoạt & Chữ màn hình:** Nhịp đầu nhẹ nhàng, có chút dí dỏm kiểu Coder, kết cảnh sâu lắng.
- **Âm thanh & Chuyển cảnh:** Tiếng nước sông êm ả; SFX *ka-ching!* nhẹ lúc đùa về truyện bán chạy. **Chuyển:** Luồng băng tuyết thổi lạnh đóng băng mặt sông sang S32.

#### S32 | Đế Thích Thiên – Thân phận thật Từ Phúc bất tử
- **Thời gian:** `12:28.48 – 13:05.58` (`37.10s`) | **Đoạn:** `P095–P098` | **MP3:** `243–252` | **Nền:** M3 Mực Tàu (trắng-xanh băng) → M2 Cổ Thư
- **Mốc thoại:** *"Phản diện lớn của phần hai là Đế Thích Thiên, chủ Thiên Môn. Thân phận thật là Từ Phúc... người được Tần Thủy Hoàng sai ra biển tìm thuốc trường sinh... uống máu phượng hoàng, sống mãi hơn một nghìn năm... Người đi tìm sự bất tử cho vua, cuối cùng giữ sự bất tử cho riêng mình."*
- **Bố cục & Nhân vật:**
  - `12:28`: **Đế Thích Thiên** (áo trắng băng, mặt nạ lạnh lùng, biểu cảm *Nhắm/Vui bí ẩn*) hiện trên cổng mây **Thiên Môn**.
  - `12:32`: Mặt nạ băng trượt tách sang bên, chuyển cảnh về nền cổ thư M2: **Tần Thủy Hoàng** (chibi đội mũ miện nhà Tần) chỉ tay ra biển; **Từ Phúc** (áo đạo sĩ) chèo thuyền buồm lớn cùng dòng chấm nhỏ *"hàng nghìn đồng nam đồng nữ"* hướng về phía đảo Nhật Bản trên bản đồ cổ.
  - `12:46`: Một con **Phượng Hoàng lửa** rực rỡ bay qua; Từ Phúc uống một giọt sáng đỏ-vàng → dòng thời gian phía dưới chạy vùn vụt từ `210 TCN` → `+1000 năm` → `Thời Phong Vân`, Từ Phúc vẫn đứng yên không già, đổi sang bộ đồ Đế Thích Thiên!
  - `12:59`: Tần Thủy Hoàng phía sau mờ dần vào cát bụi, còn Từ Phúc nắm chặt giọt sáng bất tử vào ngực mình.
- **Diễn hoạt & Chữ màn hình:** Thanh đếm năm chạy nhanh (odometer counter) tạo cảm giác sống qua nghìn năm cực ấn tượng.
- **Âm thanh & Chuyển cảnh:** Nhạc cổ sử hùng vĩ; tiếng sóng biển + tiếng phượng hoàng ngân. **Chuyển:** Ngọn lửa phượng hoàng hóa thành vòng tròn 7 vũ khí sang S33.

#### S33 | Thất vũ khí đồ long & Long Nguyên vỡ 7 mảnh
- **Thời gian:** `13:05.58 – 13:20.71` (`15.13s`) | **Đoạn:** `P099–P100` | **MP3:** `253–257` | **Nền:** M3 Mực Tàu (xanh thẫm – vàng chói)
- **Mốc thoại:** *"Hắn gom bảy món vũ khí, bảy cao thủ, để giết rồng, lấy Long Nguyên. Long Nguyên vỡ ra làm bảy mảnh. Phong Vân đánh với Đế Thích Thiên. Nhờ một chiêu mới của Lâu Sáng, họ thắng. Nhưng đúng lúc ấy, có người từ sau lưng ra tay..."*
- **Bố cục & Nhân vật:**
  - `13:05`: Một con **Thần Long** khổng lồ ở giữa bị bao vây bởi vòng tròn **7 món thần binh** (Tuyết Ẩm Đao, Tuyệt Thế Hảo Kiếm, Hỏa Lân Kiếm, Kinh Tịch Đao... vẽ biểu tượng tối giản). Ánh sáng bùng lên → quả cầu **Long Nguyên** ở giữa nứt vỡ văng thành **7 mảnh sáng**.
  - `13:11`: **Phong** và **Vân** hợp lực tung chiêu mới (*Lâu Sáng*) đánh vỡ mặt nạ **Đế Thích Thiên** (biểu cảm *Ngạc nhiên*, lùi lại suy yếu).
  - `13:17`: Từ phía sau lưng Đế Thích Thiên, một bóng đen cầm kiếm đỏ lửa lặng lẽ trồi lên giơ cao mũi kiếm!
- **Diễn hoạt & Chữ màn hình:** Dừng ngay khoảnh khắc bóng đen sắp đâm để nối mượt vào câu hỏi ở S34.
- **Âm thanh & Chuyển cảnh:** Tiếng rồng gầm, pha lê vỡ 7 mảnh, tiếng rút kiếm rợn người. **Chuyển:** Cắt tối đột ngột sang S34.

#### S34 | Cú đâm sau lưng – Đoạn Lãng đoạt Long Nguyên & tử trận
- **Thời gian:** `13:20.71 – 13:32.84` (`12.12s`) | **Đoạn:** `P101–P104` | **MP3:** `258–262` | **Nền:** M3 Mực Tàu (đỏ lửa – đen)
- **Mốc thoại:** *"Các bác đoán xem là ai? Đoạn Lãng. Kẻ cả đời đứng sau cái bóng của Nhiếp Phong, cuối cùng cũng có sức mạnh mình muốn. Và hắn dùng nó để giết người thân của Phong và Vân. Phong và Vân hợp sức giết Đoạn Lãng."*
- **Bố cục & Nhân vật:**
  - `13:20.71` (MP3 258): Bóng đen mang dấu chấm hỏi lớn `?`.
  - `13:22.14` (MP3 259 – **Reveal 0.73s**): Đèn bật sáng rực đỏ: **Đoạn Lãng** (biểu cảm *Vui* điên dại / *Giận*), trên tay ôm **2 mảnh Long Nguyên** phát sáng chói lòa sau lưng Đế Thích Thiên đã gục.
  - `13:26`: Đoạn Lãng tỏa hào quang quái dị lao sang hai bóng người thân mờ của Phong và Vân (hiệu ứng vệt chém tắt đèn, không vẽ bạo lực thô).
  - `13:30`: **Phong** và **Vân** mắt *Giận* tột độ, cùng lao từ hai bên kẹp đánh — Đoạn Lãng văng ngã, thanh Hỏa Lân Kiếm rơi xuống đất tắt lửa.
- **Diễn hoạt & Chữ màn hình:** Cắt nhịp cực nhanh khớp đúng nhịp câu ngắn `0.73s` *"Đoạn Lãng."*
- **Âm thanh & Chuyển cảnh:** Tiếng chiêng đánh mạnh ở câu reveal; tiếng kiếm rơi leng keng. **Chuyển:** Nền hạ về giấy kẻ ô trầm tư sang S35.

#### S35 | Nhân vật đáng thương nhất – Hội chứng luôn đứng thứ hai
- **Thời gian:** `13:32.84 – 14:09.78` (`36.94s`) | **Đoạn:** `P105–P107` | **MP3:** `263–275` | **Nền:** M1 Giấy Kẻ Ô → M4 / Văn phòng hiện đại
- **Mốc thoại:** *"Theo tôi thấy, Đoạn Lãng là nhân vật đáng thương nhất Phong Vân. Hắn không sinh ra đã ác. Hắn chỉ là đứa luôn đứng thứ hai... Ngay cả chuyện cha mẹ cũng vậy... Ai từng đi làm cùng một đồng nghiệp xuất sắc hơn mình chắc hiểu... Chỉ có điều, phần lớn chúng ta không đi cướp Long Nguyên."*
- **Bố cục & Nhân vật:**
  - `13:32`: Bục trao giải 3 bậc: **Nhiếp Phong** đứng bậc `#1` đầy hoa và ánh sáng; **Đoạn Lãng** đứng bậc `#2` ngay bên dưới, biểu cảm *Buồn*, mắt liếc nhìn lên bậc #1.
  - `13:43`: Sơ đồ 2 đứa trẻ chung một bi kịch người lớn: mũi tên đứt gãy từ cha mẹ → **Phong** có cánh tay Hùng Bá nâng lên (*Trọng dụng*), **Đoạn Lãng** đứng một mình trong ô trống (*Không ai để ý*).
  - `13:59` (MP3 272–275 – **Gag công sở đặc sản Coder**): Phòng họp công ty hiện đại: sếp chibi vỗ tay khen anh đồng nghiệp xuất sắc (biển *Dự án xịn*), còn nhân vật chibi ngồi ghế bên cạnh mặt *Buồn/Gượng* ôm đống việc vặt.
  - `14:06` (Punchline): Trong bóng suy nghĩ của anh nhân viên hiện hình viên **Long Nguyên** rực lửa... rồi một dấu gạch chéo lớn ❌ đập xuống: *"Không đi cướp Long Nguyên nhé!"* (**Coder Kể Chuyện** ló mặt cười *Vui*).
- **Diễn hoạt & Chữ màn hình:** Chuyển tông mượt từ cảm thông sâu sắc sang cái cười đồng cảm rất duyên.
- **Âm thanh & Chuyển cảnh:** Nhạc nhẹ đồng cảm → SFX *boing/ding* ở câu punchline. **Chuyển:** Luồng tuyết trắng tràn khung sang S36.

#### S36 | Kết Phần 2 – Băng phong 10 năm yên bình
- **Thời gian:** `14:09.78 – 14:14.57` (`4.79s`) | **Đoạn:** `P108` | **MP3:** `276–277` | **Nền:** M3 Mực Tàu (xanh băng tĩnh lặng)
- **Mốc thoại:** *"Phần hai kết thúc khi Phong và Vân bị vùi dưới băng. Võ lâm yên bình được chừng mười năm."*
- **Bố cục & Nhân vật:**
  - Khối băng trong suốt lớn giữa màn hình bọc lấy **Nhiếp Phong** và **Bộ Kinh Vân** (cả hai biểu cảm *Nhắm/thanh thản*).
  - Bên ngoài khối băng, mặt trời và mặt trăng xoay nhanh vài vòng kèm đồng hồ đếm: **`+10 NĂM YÊN BÌNH`** → **`HẾT PHẦN 2`**.
- **Diễn hoạt & Chữ màn hình:** Nhắn gọn, thanh tĩnh để chuyển giao thế hệ.
- **Âm thanh & Chuyển cảnh:** Tiếng gió tuyết đóng băng *crackle*, chuông gió nhẹ. **Chuyển:** Khối băng tan thành 3 thẻ nhân vật mới mở Hồi 6 (S37).

---

### HỒI 6 — PHẦN 3: THẾ HỆ CON CÁI, KIẾM GIỚI & HỒI KẾT 20 NĂM (`14:14.57 – 16:09.30` | P109–P124 | MP3 `278–315`)

#### S37 | Thế hệ con cái – Vòng lặp mới đẫm máu cha ông
- **Thời gian:** `14:14.57 – 14:42.82` (`28.25s`) | **Đoạn:** `P109–P112` | **MP3:** `278–288` | **Nền:** M1 Giấy Kẻ Ô → viền tối dần
- **Mốc thoại:** *"Phần ba chuyển sang thế hệ con cái. Thần Phong là con trai Đoạn Lãng, cầm Kinh Tịch Đao. Bộ Thiên là con trai Bộ Kinh Vân, dùng Vô Lượng Thần Chưởng. Dịch Phong là con trai Nhiếp Phong... Lại là ba đứa trẻ... Giống hệt thế ba anh em phần một. Chỉ có điều, lần này giữa họ còn có máu của cha mẹ."*
- **Bố cục & Nhân vật:**
  - `14:14`: Tiêu đề **`PHẦN 3 — THẾ HỆ SAU`**.
  - `14:16`: Cây phả hệ 2 tầng hiện rõ:
    - Hàng trên (mờ): **Đoạn Lãng** → mũi tên xuống **Thần Phong** (cầm *Kinh Tịch Đao*) | **Bộ Kinh Vân** → **Bộ Thiên** (*Vô Lượng Thần Chưởng*) | **Nhiếp Phong** → **Dịch Phong**.
  - `14:25`: Ba chibi thế hệ mới đứng ngang hàng (2,7D), phía sau hiện bóng mờ chồng lên hình 3 anh em **Phong – Vân – Tần Sương** ở Phần 1 (hiệu ứng đối xứng vòng lặp). Tuy nhiên giữa 3 đứa trẻ lần này có những đường nối đỏ rạn nứt (*Máu của cha mẹ*).
  - `14:36`: **Coder Kể Chuyện** hiện ra trước một bảng sơ đồ mạch truyện Phần 3 rối như mạng nhện (hàng chục sợi dây nối), Coder gạt bớt chỉ giữ lại **3–4 mốc lớn** sáng rõ.
- **Diễn hoạt & Chữ màn hình:** Gạt bỏ sự rối rắm bằng đồ họa "lọc mốc chính", giúp khán giả không bị ngợp trước Phần 3.
- **Âm thanh & Chuyển cảnh:** Tiếng giấy xếp chồng, nhịp trống trầm báo hiệu không khí nặng nề hơn. **Chuyển:** Zoom vào mốc #1 sang S38.

#### S38 | Tuyệt Tâm "Chủ Công" & Quyết đấu Kiếm Phong mở Kiếm Giới
- **Thời gian:** `14:42.82 – 15:03.28` (`20.46s`) | **Đoạn:** `P113–P115` | **MP3:** `289–296` | **Nền:** M3 Mực Tàu (tím đen siêu nhiên)
- **Mốc thoại:** *"Tuyệt Tâm, con trai Tuyệt Vô Thần ở phần một, quay lại... được gọi là 'Chủ Công'. Vô Danh và Mộ Ứng Hùng quyết đấu trên Kiếm Phong... Mộ Ứng Hùng chết. Vô Danh biến mất. Trận đấu mạnh đến mức mở ra Kiếm Giới... Thập Ma thoát ra."*
- **Bố cục & Nhân vật:**
  - `14:42`: Mốc #1: Bóng bàn tay giật dây các con rối từ phía sau rèm kéo ra — lộ mặt **Tuyệt Tâm** (biểu cảm *Vui* nham hiểm, gắn thẻ **`"CHỦ CÔNG"`**).
  - `14:50`: Mốc #2: Hai đỉnh núi nhọn (**Kiếm Phong**): **Vô Danh** (trái) và **Mộ Ứng Hùng** (phải) lao vào nhau, hàng trăm nét kiếm khí chém dọc ngang màn hình! Mộ Ứng Hùng gục xuống, Vô Danh tan vào khói sáng.
  - `14:56`: Dư chấn hai đường kiếm xé toạc bầu trời thành một vết nứt tím rực (**`KIẾM GIỚI`**), từ vết nứt trào ra 10 bóng ma đen mắt trắng phát sáng (**`THẬP MA`**).
- **Diễn hoạt & Chữ màn hình:** Vết nứt không gian vẽ bằng đường cắt răng cưa phát sáng tím-trắng, chuyển động rất ấn tượng mà vẫn giữ đúng style 2D phẳng.
- **Âm thanh & Chuyển cảnh:** Tiếng kiếm vang rền trời, tiếng không gian xé toạc + tiếng hú ma quái nhẹ. **Chuyển:** Cánh cổng Kiếm Giới mở sang mặt hồ ở S39.

#### S39 | Thập Ma ở hồ Luân Khuyên – Người gác cổng đã già
- **Thời gian:** `15:03.28 – 15:21.23` (`17.95s`) | **Đoạn:** `P116–P117` | **MP3:** `297–303` | **Nền:** M3 Mực Tàu (xanh đêm – bạc)
- **Mốc thoại:** *"Vô Danh lại xuất hiện. Cùng Phong Vân đánh Thập Ma ở hồ Luân Khuyên. Cửa Kiếm Giới bị đóng lại, rồi lại được Dịch Phong mở ra. Vô Danh lại đúng vai người gác cổng... Có điều ở phần ba, người gác cổng ấy đã già. Và ngay cả ông cũng không giữ được mọi thứ nữa."*
- **Bố cục & Nhân vật:**
  - `15:03`: Mặt nước **Hồ Luân Khuyên**: **Vô Danh (biến thể Già — tóc và râu bạc trắng)** đứng cùng **Phong** và **Vân** đẩy lùi 10 bóng Thập Ma trở lại vết nứt. Cửa Kiếm Giới vừa khép lại → tay tròn tinh quái của **Dịch Phong** từ mép khung lại kéo hé nó ra!
  - `15:11`: Lặp lại hình ẩn dụ cánh cổng **"VÕ LÂM"** từ S20 — nhưng lần này **Vô Danh** tóc đã bạc trắng, dáng hơi chùng xuống, biểu cảm *Buồn/Mệt mỏi*; cánh cổng sau lưng xuất hiện nhiều vết nứt mới mà một mình ông không thể che hết được nữa.
- **Diễn hoạt & Chữ màn hình:** Callback trực tiếp tới hình ảnh "Người gác cổng" ở S20 để người xem cảm nhận rõ sức nặng thời gian.
- **Âm thanh & Chuyển cảnh:** Tiếng đàn nhị già nua, chậm rãi. **Chuyển:** Cánh cổng vỡ chia màn hình làm 3 mảng sang S40.

#### S40 | Võ lâm chia ba phe & Bi kịch u tối nhất (Dịch Phong – Bộ Thiên)
- **Thời gian:** `15:21.23 – 15:55.93` (`34.70s`) | **Đoạn:** `P118–P122` | **MP3:** `304–312` | **Nền:** M3 Mực Tàu (tông tối nhất video: than đen – đỏ máu sẫm)
- **Mốc thoại:** *"Võ lâm chia ba phe: Xích Tuyệt Thần Cung, Kinh Vân Đạo và Thần Phong Minh. Phía sau là Thiên Thu Đại Kiếp, và hoàng đế Liên Thành Chí. Phần ba tối hơn hẳn hai phần trước. Dịch Phong, con trai Nhiếp Phong, giết Bộ Thiên, con trai Bộ Kinh Vân. Bộ Kinh Vân báo thù... giết đứa con trong bụng vợ hắn... Lần này người mất con lại là Vân."*
- **Bố cục & Nhân vật:**
  - `15:21`: Bản đồ võ lâm bị xé làm 3 mảnh cờ: **Xích Tuyệt Thần Cung** | **Kinh Vân Đạo** | **Thần Phong Minh**. Phía trên phủ bóng đen lớn: **Liên Thành Chí** (long bào vàng-đen, dòng chữ **`THIÊN THU ĐẠI KIẾP`**).
  - `15:31`: Độ sáng toàn màn hình hạ thêm 25% — nhấn mạnh *"Phần ba tối hơn hẳn hai phần trước"*.
  - `15:33`: **Dịch Phong** (đứng cạnh Liên Thành Chí) vung vệt sáng tối về phía **Bộ Thiên** — chiếc bóng Bộ Thiên tắt lịm rơi xuống (thể hiện bằng biểu tượng tối giản, tuyệt đối không tả cảnh máu me rùng rợn).
  - `15:38`: **Bộ Kinh Vân** mắt *Giận* tối sầm, áp sát **Liên Thành Chí**; biểu tượng chiếc nôi/mầm sống nhỏ bị bóng tối nuốt chửng — nhấn mạnh sự tàn khốc đến tận cùng của vòng xoáy trả thù.
  - `15:43` (MP3 309–312): Khung vòng tròn định mệnh xoay lại: phía trên là **Hùng Bá** cầm quân cờ (Phần 1), phía dưới là **Phong – Vân** bị kéo đúng vào bàn cờ ấy (Phần 3), **Bộ Kinh Vân** đứng lặng biểu cảm *Buồn* trước khoảng trống mất con.
- **Diễn hoạt & Chữ màn hình:** Tiết chế tối đa màu sắc (chỉ còn đen, tro, và vài vệt đỏ trầm) để giữ sự nghiêm trang trước bi kịch nặng nhất truyện.
- **Âm thanh & Chuyển cảnh:** Tiếng gió rít trầm, trống chậm như nhịp tang. **Chuyển:** Ánh sáng bình minh le lói cắt ngang bóng tối sang S41.

#### S41 | Trận Bạch Long Khê – Vô Danh qua đời & Khép lại 20 năm
- **Thời gian:** `15:55.93 – 16:09.30` (`13.37s`) | **Đoạn:** `P123–P124` | **MP3:** `313–315` | **Nền:** M3 Mực Tàu → M2 Cổ Thư sáng ấm
- **Mốc thoại:** *"Cuối cùng, ở trận Bạch Long Khê, Phong Vân hạ Liên Thành Chí bằng Anh Hùng Kiếm và kiếm ý của cả võ lâm. Vô Danh về sau qua đời ở thôn Thiên Lạc. Bộ truyện khép lại sau hơn hai mươi năm."*
- **Bố cục & Nhân vật:**
  - `15:55`: Dòng suối trắng **Bạch Long Khê**: hàng trăm tia sáng nhỏ (kiếm ý võ lâm) từ khắp màn hình hội tụ vào thanh **Anh Hùng Kiếm** trong tay **Phong & Vân** — một nhát sáng trắng rực rỡ quét tan bóng đen **Liên Thành Chí**!
  - `16:02`: Chuyển sang **Thôn Thiên Lạc** thanh bình: **Vô Danh (tóc bạc)** ngồi yên dưới gốc cây, biểu cảm *Nhắm/thanh thản*, cây đàn và thanh kiếm đặt ngay ngắn bên cạnh; cánh hoa trắng bay lên trời.
  - `16:07`: Quyển truyện tranh **Phong Vân** dày cộp khép lại êm ái trên bàn gỗ. Chữ hiện gọn: **`PHONG VÂN (1989 – 2014) • HƠN 20 NĂM`**.
- **Diễn hoạt & Chữ màn hình:** Cảm giác giải tỏa, trang trọng và khép kín một kỷ nguyên.
- **Âm thanh & Chuyển cảnh:** Nhạc cao trào hào sảng rồi dịu xuống tiếng sáo thanh thoát; tiếng khép sách *bộp* êm. **Chuyển:** Lật về chiếc cân câu hỏi đầu video mở Hồi 7 (S42).

---

### HỒI 7 — GIẢI ĐÁP CÂU HỎI TRUNG TÂM: LỜI TIÊN TRI TỰ ỨNG NGHIỆM (`16:09.30 – 17:47.65` | P125–P133 | MP3 `316–346`)

#### S42 | Trả lời câu hỏi – Lời tiên tri hay chính Hùng Bá?
- **Thời gian:** `16:09.30 – 16:42.64` (`33.34s`) | **Đoạn:** `P125–P128` | **MP3:** `316–327` | **Nền:** M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Giờ quay lại câu hỏi đầu video. Lời tiên tri là định mệnh, hay Hùng Bá tự làm cho nó thành sự thật? Theo tôi thấy là cái thứ hai. Phong coi Hùng Bá như cha. Vân vẫn ở lại vì Khổng Từ. Còn Tần Sương trung thành nhất vẫn bị đem vợ làm quân cờ... Vấn đề là ông ta không tin bất kỳ ai."*
- **Bố cục & Nhân vật:**
  - `16:09`: Chiếc cân từ S05 quay lại: đĩa bên phải (**"TỰ HÙNG BÁ TẠO RA"**) nghiêng hẳn xuống, đóng dấu chọn màu xanh/đỏ rõ rệt!
  - `16:16`: Bảng kiểm chứng 3 cột cho 3 đệ tử (kiểu checklist phân tích của Coder):
    - **Nhiếp Phong:** `Coi Hùng Bá như cha` ✅ Trung thành
    - **Bộ Kinh Vân:** `Ở lại làm đường chủ vì Khổng Từ` ✅ Chưa hề phản
    - **Tần Sương:** `Không có tên trong thơ • Trung thành 100%` ✅ — nhưng vẫn bị **Hùng Bá** lôi vợ (Khổng Từ) ra làm quân cờ!
  - `16:36`: Cả 3 cột bị gạch ngang bởi một dòng kết luận lớn dưới chân **Hùng Bá** (đứng cô độc trong khung kính đóng kín): **`VẤN ĐỀ KHÔNG PHẢI GIÓ HAY MÂY — MÀ LÀ KHÔNG TIN AI`**.
- **Diễn hoạt & Chữ màn hình:** Bố cục bảng lập luận mạch lạc, cực dễ theo dõi.
- **Âm thanh & Chuyển cảnh:** BGM suy ngẫm, tiết tấu chắc chắn; SFX *tick* kiểm chứng. **Chuyển:** Chuyển sang nền tối công nghệ M4 ở S43.

#### S43 | Nỗi sợ tạo ra sự phản bội & Hiện tượng Retry Storm
- **Thời gian:** `16:42.64 – 17:17.52` (`34.89s`) | **Đoạn:** `P129–P131` | **MP3:** `328–338` | **Nền:** M1 Giấy Kẻ Ô → M4 Dark IDE
- **Mốc thoại:** *"Thứ làm ba sư huynh đệ quay lại đánh Hùng Bá không phải lời tiên tri. Mà là cái chết của Khổng Từ... Chính việc chia rẽ ấy lại đẩy gió mây về một phía... Bên dân lập trình chúng tôi có hiện tượng rất giống thế: retry... Retry nhiều quá, chính nó tạo ra quá tải, và hệ thống sập thật. Lời tiên tri tự ứng nghiệm."*
- **Bố cục & Nhân vật:**
  - `16:42`: Sơ đồ nhân quả mũi tên vòng tròn: `Hùng Bá sợ Phong Vân hợp lại` → `Dùng Khổng Từ chia rẽ` → `Khổng Từ chết` → `Phong Vân hợp lại đánh Hùng Bá`! (Gạch chéo yếu tố "Lời tiên tri").
  - `17:01` (MP3 334–338 – **Khoảnh khắc Signature của Coder Kể Chuyện!**): Nền lật sang **M4 Dark IDE**:
    - Bên trái là Client chibi đeo kính lo lắng (biểu cảm *Ngạc nhiên/Lo*), bên phải là Server (gắn mặt **Hùng Bá**).
    - Server hơi chậm → Client sợ quá tải nên gửi liên tiếp mũi tên `RETRY` → `RETRY x10` → `RETRY x1000` (cả màn hình tràn ngập các gói tin màu đỏ!).
    - Thanh CPU Server vọt lên **100%** → nổ khói **`503 SYSTEM CRASH!`**
    - Chữ lớn nổi gọn giữa khung: **`SELF-FULFILLING PROPHECY — LỜI TIÊN TRI TỰ ỨNG NGHIỆM`**.
- **Diễn hoạt & Chữ màn hình:** Minh họa kỹ thuật biến khái niệm lập trình (Retry Storm) thành ẩn dụ đời sống cực dễ hiểu cho cả người không làm IT.
- **Âm thanh & Chuyển cảnh:** Tiếng ping mạng tăng tốc dần rồi *bùm!* tắt nguồn. **Chuyển:** Màn hình code mờ dần nhường chỗ cho 3 khung tranh thế hệ ở S44.

#### S44 | Vòng lặp ba thế hệ & Khoảnh khắc duy nhất phá vỡ nó
- **Thời gian:** `17:17.52 – 17:47.65` (`30.13s`) | **Đoạn:** `P132–P133` | **MP3:** `339–346` | **Nền:** M2 Cổ Thư / M3 ấm áp
- **Mốc thoại:** *"Và nếu nhìn cả ba phần, Phong Vân thật ra kể đi kể lại một chuyện. Hùng Bá dùng con gái nuôi... Chuyện cha mẹ làm Đoạn Lãng ghen với Phong... Con của Phong giết con của Vân... Lần nào cái giá cũng là một thế hệ. Có lẽ vì vậy cảnh nhiều người nhớ nhất là Bộ Kinh Vân đẩy Nhiếp Phong lên vách núi... Lần duy nhất có người chọn phá cái vòng ấy."*
- **Bố cục & Nhân vật:**
  - `17:17`: Một **vòng tròn xoay chậm** gồm 3 khung ảnh thu nhỏ lần lượt sáng lên:
    1. *Thế hệ 1:* Hùng Bá – Khổng Từ – Phong & Vân.
    2. *Thế hệ 2:* Cha mẹ bỏ đi – Đoạn Lãng đứng trong bóng tối.
    3. *Thế hệ 3:* Dịch Phong – Bộ Thiên.
    Ở tâm vòng tròn hiện dòng chữ: *"NGƯỜI LỚN DÙNG CON TRẺ LÀM QUÂN CỜ"*.
  - `17:34.65` (MP3 344–346 – **Đỉnh cảm xúc toàn video**): Vòng tròn đó **nứt vỡ thành ánh sáng** khi cảnh **Bộ Kinh Vân đẩy Nhiếp Phong lên vách núi rồi tự rơi xuống** (từ S29) hiện trở lại sáng rõ, ấm áp, toàn màn hình! Chữ tinh gọn: *"PHÁ VỠ VÒNG LẶP"*.
- **Diễn hoạt & Chữ màn hình:** Đây là cao trào tư tưởng của toàn video — giữ khung vách núi trọn vẹn 10 giây cuối cùng thật lắng đọng.
- **Âm thanh & Chuyển cảnh:** Nhạc nền dâng lên đầy xúc cảm rồi dịu về không khí trò chuyện gần gũi. **Chuyển:** Dải phim điện ảnh (film strip) cuộn ngang sang Hồi 8 (S45).

---

### HỒI 8 — PHIM 1998, CÂU HỎI BÌNH LUẬN & KẾT THÚC (`17:47.65 – 19:03.98` | P134–P142 | MP3 `347–364`)

#### S45 | Phim điện ảnh 1998 – CGI đột phá & Phần 2 năm 2009
- **Thời gian:** `17:47.65 – 18:24.77` (`37.12s`) | **Đoạn:** `P134–P136` | **MP3:** `347–354` | **Nền:** M1 Giấy Kẻ Ô (viền cuộn phim cinema)
- **Mốc thoại:** *"Trước khi kết, tôi nói thêm một chút về phim... Năm 1998, Phong Vân: Hùng Bá Thiên Hạ, đạo diễn Lưu Vĩ Cường. Trịnh Y Kiện đóng Bộ Kinh Vân, Quách Phú Thành đóng Nhiếp Phong, Thiên Diệp Chân Nhất đóng Hùng Bá... nổi vì dùng kỹ xảo máy tính... Năm 2009 có Phong Vân hai... phim truyền hình, hoạt hình, trò chơi điện tử."*
- **Bố cục & Nhân vật:**
  - `17:47`: **Coder Kể Chuyện** cầm chiếc bảng clapperboard điện ảnh gõ *cạch!* → mở tấm poster phong cách tối giản **`PHONG VÂN: HÙNG BÁ THIÊN HẠ (1998)`** (Đạo diễn: *Lưu Vĩ Cường*).
  - `17:58`: Ba chibi đóng vai 3 nhân vật kèm bảng tên diễn viên tương ứng bên dưới:
    - **Bộ Kinh Vân** — *Trịnh Y Kiện*
    - **Nhiếp Phong** — *Quách Phú Thành*
    - **Hùng Bá** — *Thiên Diệp Chân Nhất*
  - `18:07`: Hiệu ứng đối chiếu thú vị: một trang truyện tĩnh 2D đột ngột "bật" luồng tia sáng kỹ xảo CGI (mây, rồng lửa, nước bay) chuyển động mượt ra ngoài khung giấy!
  - `18:16`: Hàng biểu tượng mở rộng trượt ra: `🎬 Phong Vân 2 (2009)` • `📺 Phim truyền hình` • `🎞️ Hoạt hình` • `🎮 Game`.
- **Diễn hoạt & Chữ màn hình:** Không khí hoài niệm, sinh động, rộn ràng.
- **Âm thanh & Chuyển cảnh:** Tiếng máy chiếu phim cổ + âm thanh kỹ xảo whoosh nhẹ. **Chuyển:** Thu tấm poster vào đối chiếu kích thước ở S46.

#### S46 | Vì sao phim 2 tiếng khác xa bộ truyện 600 kỳ
- **Thời gian:** `18:24.77 – 18:41.95` (`17.18s`) | **Đoạn:** `P137` | **MP3:** `355–358` | **Nền:** M1 Giấy Kẻ Ô
- **Mốc thoại:** *"Nhưng các bác lưu ý, một bộ phim chừng hai tiếng thì không thể kể hết hơn một trăm kỳ của phần một, chứ đừng nói cả ba phần. Phim phải gộp, phải cắt, phải đổi khá nhiều... Đó không phải tôi kể sai, mà là truyện vốn dài và rộng hơn phim rất nhiều."*
- **Bố cục & Nhân vật:**
  - So sánh trực quan hài hước bằng hình khối:
    - Bên trái: Một chiếc hộp nhỏ ghi **`PHIM (2 TIẾNG)`**.
    - Bên phải: Một chồng sách truyện khổng lồ cao ngất ghi **`TRUYỆN (PHẦN 1: 114 KỲ | CẢ BỘ: 600+ KỲ)`**.
  - Một bàn tay/cái kéo cắt gọn và nhồi chồng sách khổng lồ vào chiếc hộp 2 tiếng — các mảnh thừa (*gộp / cắt / đổi*) bắn tung ra ngoài!
  - **Coder Kể Chuyện** đứng bên cạnh nhún vai biểu cảm *Vui/Bình thường* kèm bảng nhỏ: *"Truyện gốc rộng hơn phim rất nhiều!"*.
- **Diễn hoạt & Chữ màn hình:** Nhịp hài hước, giải thích cực sáng rõ để tránh hiểu lầm của khán giả chỉ từng xem phim.
- **Âm thanh & Chuyển cảnh:** SFX kéo cắt *xoẹt xoẹt*, nhồi đồ *bộp*. **Chuyển:** Xóa gọn sang màn hình tương tác cuối ở S47.

#### S47 | Câu hỏi thảo luận & Outro Coder Kể Chuyện
- **Thời gian:** `18:41.95 – 19:03.98` (`22.03s`) | **Đoạn:** `P138–P142` | **MP3:** `359–364` | **Nền:** M1 Giấy Kẻ Ô (ấm áp)
- **Mốc thoại:** *"Giờ tôi hỏi các bác một câu để bình luận. Nếu Hùng Bá chưa bao giờ nghe lời tiên tri... hai đứa có quay lại đánh thầy không? Và các bác ngày xưa đứng phe Phong hay phe Vân? ... Đăng ký kênh Coder Kể Chuyện, bật chuông thông báo... Xin chào và hẹn gặp lại các bác!"*
- **Bố cục & Nhân vật:**
  - `18:41.95`: **Coder Kể Chuyện** đứng giữa, biểu cảm *Bình thường → Vui*. Hai thẻ câu hỏi thảo luận bật rõ hai bên:
    - **Câu 1 (`18:44`):** Hình **Hùng Bá** đứng vui vẻ cạnh **Phong & Vân** (cuộn thơ Nê Bồ Tát bị gạch chéo ❌): *"Không có lời tiên tri, Phong Vân có đánh thầy không?"*
    - **Câu 2 (`18:52`):** Hai nút đối lập sáng rực — 🟢 **`PHE PHONG`** vs 🔴 **`PHE VÂN`** (với chibi Phong và Vân đứng hai đầu nhìn nhau).
  - `18:57`: Khung **Outro chuẩn YouTube** hiện ra gọn gàng: nút **Đăng ký (Subscribe)** màu đỏ có tay tròn chibi bấm *click!* + biểu tượng **Chuông thông báo** rung lắc; chừa 2 ô trống cho *End Screen* (Video gợi ý & Playlist).
  - `19:02`: **Coder Kể Chuyện** vẫy tay tròn, cắt sang biểu cảm *Vui* (`^ ^`) má hồng, ấm trà bên cạnh vẫn tỏa khói nhẹ.
- **Diễn hoạt & Chữ màn hình:** Chữ to dễ đọc để khuyến khích comment ngay dưới video.
- **Âm thanh & Chuyển cảnh:** BGM lo-fi võ hiệp ấm áp (lặp lại chủ đề S03 tạo vòng tròn khép kín), SFX bấm nút + chuông *keng!*, fade out nhẹ 1,5s sau câu cuối.

---

## 5. KẾ HOẠCH SẢN XUẤT & CHECKLIST THỰC THI

Để tránh quá tải khi sản xuất video dài gần 20 phút, nên chia quy trình thành **5 đợt (Batch)** theo thứ tự ưu tiên:

1. **Batch 1 — Bộ tài sản lõi (Core Chibi Kit):** Dùng skill `chibi-character-creator` tạo 8 nhân vật tuyến chính (Coder Kể Chuyện, Hùng Bá + bản Ẩn cư, Nhiếp Phong + bản Nhập Ma, Bộ Kinh Vân + bản Trác Sơn, Tần Sương, Khổng Từ, Vô Danh + bản Già, Đoạn Lãng) và 5 thần binh chính.
2. **Batch 2 — Dựng Hồi 0 & Hồi 1 (`S01–S09`, 00:00–03:12):** Chốt phong cách hình ảnh, tốc độ chữ, hệ 4 nền M1–M4 và nhịp hài/bi của kênh.
3. **Batch 3 — Dựng Hồi 2 & Hồi 3 (`S10–S22`, 03:12–08:41):** Hoàn thiện nhánh truyện hay nhất Phần 1 (chia source code, Khổng Từ, Văn Sửu Sửu, Ma Ha Vô Lượng, cái chết Hùng Bá).
4. **Batch 4 — Dựng Hồi 4 (`S23–S30`, 08:41–11:47):** Hoàn thiện cao trào Tuyệt Vô Thần, Long Cốt, Phong Nhập Ma và cảnh vách núi Kỳ Lân Ma.
5. **Batch 5 — Dựng Hồi 5, 6, 7, 8 (`S31–S47`, 11:47–19:04):** Tạo bộ rig rút gọn tuyến phụ (Đế Thích Thiên, F2, Liên Thành Chí), đồ họa Retry Storm, phim 1998 và Outro.

### Kiểm chứng kỹ thuật trước khi dựng Timeline
- **Độ phủ lời đọc:** 47 cảnh (`S01–S47`) phủ đủ **142/142 đoạn** (`P001–P142`) và **364/364 file audio** (`1.mp3–364.mp3`), không sót, không trùng.
- **Khoảng nghỉ khuyến nghị khi ghép audio:**
  - Giữa các câu cùng đoạn: `0,15s – 0,25s`
  - Giữa các đoạn cùng cảnh: `0,35s – 0,50s`
  - Chuyển hồi / điểm lặng cảm xúc mạnh (`S02→S03`, `S17`, `S22→S23`, `S29→S30`, `S36→S37`, `S41→S42`): `0,80s – 1,50s`
- **Các cặp Callback hình ảnh cần đồng bộ xuyên suốt video:**
  - `S01 / S08` (Cá chép hóa rồng & Rồng mắc nước nông) ↔ `S19` (Hùng Bá thua)
  - `S05` (Chiếc cân Định mệnh vs Tự tạo ra) ↔ `S42` (Chốt đáp án)
  - `S11` (2 tờ Note vàng: Máu điên & Đoạn Soái) ↔ `S25` (Máu điên + Ma Đao) & `S27` (Đoạn Lãng)
  - `S17` (Khổng Từ đỡ đòn cho Phong) ↔ `S22` (U Nhược đỡ đòn cho Hùng Bá)
  - `S20` (Vô Danh gác cổng võ lâm) ↔ `S39` (Người gác cổng đã già)
  - `S29` (Vân đẩy Phong lên vách núi) ↔ `S44` (Phá vỡ vòng lặp 3 thế hệ)
