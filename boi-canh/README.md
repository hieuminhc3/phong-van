# Hồ Sơ Phong Cách Bối Cảnh 2D — Dự Án Phong Vân (Coder Kể Chuyện)

## 1. Khối `<PHONG CÁCH>` chuẩn dùng trong prompt (tiếng Anh)

```text
2D wuxia storybook illustration for an animated explainer series, flat warm colors
on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418),
soft rounded painterly shapes, minimal cel-shading, no 3D gradients
```

**Biến thể tông tối / bi tráng (dùng cho các cảnh đêm, bão tố, hang động, Phần 3):**
```text
2D wuxia storybook illustration in moody muted dusk and ink-wash tones, flat layered
colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded
shapes, atmospheric low-contrast background, no realistic lighting or 3D gradients
```

**Prompt phủ định bắt buộc:**
```text
people, characters, silhouettes, animals, text, Chinese calligraphy, letters, watermark,
signature, photo, 3D render, realistic lighting, heavy shadows, pure black outlines,
cluttered foreground, rocks or water in the foreground, stairs in the foreground,
tilted camera, dynamic Dutch angle
```

## 2. Nguyên tắc đồng bộ với nhân vật chibi
- Viền nét nền cùng họ màu nâu mực ấm `#3A2418` (độ dày mảnh hơn viền nhân vật để nhân vật nổi bật).
- Bố cục sân khấu đối xứng 1 điểm tụ: hai cánh gà ≤ 15% hai bên mép, chân trời ở **60–68%** chiều cao ảnh, **35–40% đáy ảnh là mặt đất trống phẳng** (`x: 15–85%`, `y: 75–95%`, tỉ lệ nét ≤ 6%) để 2–4 chibi đứng trên `groundY = 950` không bị chìm hay đè vật cản.
- Khổ ảnh đầu ra: **16:9**, rộng ≥ 1920px (ưu tiên `2560×1440` hoặc `1920×1080` PNG 8-bit không alpha).

## 3. Danh mục 17 Nền Bối Cảnh & Nhóm Hiệu Ứng Môi Trường

| # | Slug (`boi-canh/<slug>.png`) | Nguồn tạo | Tông | Địa điểm & Cảnh sử dụng | Nhóm Ambient VFX |
|---|---|---|---|---|---|
| 1 | `giay-ke-o-kem` | Code/Canvas | Sáng ấm | Nền sổ tay kẻ ô kem `#FBF8F0`, sàn `#EFE7D6` — dẫn chuyện, giải thích, outro (S03–06, S09, S14–15, S18, S35, S42, S46–47) | `none` |
| 2 | `co-thu-tien-tri` | Code/Canvas | Sáng cổ | Nền giấy tuyên chỉ vàng cổ `#F3E2BE`, sàn `#E3CCA0` — lời sấm, bản đồ, tích sử (S01–02, S08, S23–24, S32, S44) | `dust-gold` |
| 3 | `dark-ide-coder` | Code/Canvas | Tối tech | Nền IDE lập trình `#121724`, sàn `#0C101A` — chia repo, Retry Storm (S13, S43) | `code-grid` |
| 4 | `thien-ha-hoi-san-dien` | Ảnh AI 2D | Sáng uy nghiêm | Sân đại điện Thiên Hạ Hội ban ngày (S07, S12, S15, S27) | `clouds-slow` |
| 5 | `thien-ha-hoi-chieu-toi` | Ảnh AI 2D | Tối bão | Sân Thiên Hạ Hội u ám mây đen (S16, S17, S19, S20) | `storm-mist` |
| 6 | `dinh-nui-vo-lam` | Ảnh AI 2D | Sáng-mờ | Đỉnh núi cao nhìn ra núi non mây phủ (S01, S02, S08) | `clouds-slow` |
| 7 | `tuyet-son-quyet-dau` | Ảnh AI 2D | Lạnh sáng | Bãi tuyết phẳng giữa núi tuyết (S10, S11, S36) | `snow-drift` |
| 8 | `ho-truc-an-cu` | Ảnh AI 2D | Chiều ấm | Khoảng sân đất phẳng cạnh rừng trúc & nhà gỗ xa (S21, S22) | `leaves-fall` |
| 9 | `lang-van-quat-hang-da` | Ảnh AI 2D | Tối hang | Sàn đá phẳng cửa hang Lăng Vân Quật (S25, S26, S28) | `embers-dark` |
| 10 | `vach-nui-bien-may` | Ảnh AI 2D | Bi tráng | Mặt đá phẳng sát đỉnh vách núi trên biển mây (S29, S30, S44) | `wind-clouds` |
| 11 | `bo-song-ngu-dan` | Ảnh AI 2D | Sáng dịu | Bờ đất cát phẳng cạnh sông yên bình xa xa (S31) | `water-shimmer` |
| 12 | `thien-mon-bang-tuyet` | Ảnh AI 2D | Lạnh tối | Điện Thiên Môn băng giá (S32, S33, S34) | `snow-drift` |
| 13 | `kiem-phong-nut-troi` | Ảnh AI 2D | Tối tím | Đỉnh Kiếm Phong phẳng dưới bầu trời tím sẫm (S38) | `mystic-sparks` |
| 14 | `ho-luan-khuyen-dem` | Ảnh AI 2D | Đêm sương | Bờ đất phẳng đêm trăng mờ trước hồ Luân Khuyên xa (S39) | `mist-low` |
| 15 | `chien-truong-u-toi` | Ảnh AI 2D | Tối trầm | Bình nguyên tro xám đỏ trầm Phần 3 (S37, S40) | `ash-dark` |
| 16 | `bach-long-khe-thien-lac` | Ảnh AI 2D | Bình minh | Khoảng đất phẳng bình minh ấm cạnh cây cổ thụ & suối xa (S41) | `petals-light` |
| 17 | `tiem-truyen-van-phong` | Ảnh AI 2D | Sáng đời thường | Sàn gỗ phẳng phòng học / tiệm truyện 2D ấm (S03, S09, S15, S18, S35, S45) | `none` |
