# Bộ 14 Prompt Ảnh Nền Bối Cảnh 2D — Dự Án Phong Vân

> Dùng file này khi muốn sinh lại hoặc nâng cấp bất kỳ nền nào bằng AI (Codex Desktop, Nano Banana, Imagen, Midjourney...).  
> **Quy tắc ghi đè:** Lưu ảnh xuất ra (16:9, ≥ 1920×1080 hoặc 2560×1440, PNG 8-bit RGB không alpha) đè đúng tên `boi-canh/<slug>.png` rồi chạy `node .agents/skills/scene-background-creator/scripts/kiem-tra-nen.mjs` — toàn bộ video HyperFrames sẽ tự cập nhật mà không cần sửa code.  
> **Ảnh mẫu tham chiếu phong cách đã đạt chuẩn:** `boi-canh/thien-ha-hoi-san-dien.png`.

---

## Khối Prompt Phủ Định Dùng Chung (Negative Prompt)
```text
people, characters, silhouettes, animals, text, Chinese calligraphy, letters, watermark, signature, photo, 3D render, realistic lighting, heavy shadows, pure black outlines, cluttered foreground, rocks or water in the foreground, stairs in the foreground, tilted camera, dynamic Dutch angle
```

---

## 1. `thien-ha-hoi-san-dien.png` *(Đã có ảnh AI chuẩn)*
```text
2D wuxia storybook illustration for an animated explainer series, flat warm colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: Grand daytime courtyard of an ancient Chinese martial arts sect headquarters (Tianxia Hui) high in the mountains.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by muted vermilion wooden pillars and curved antique teal-green tiled eaves.
In the distant center: a majestic tiered-roof Chinese palace hall pushed far back. Horizon at about 62% of the image height.
Bottom 40% of the image is a wide, empty, flat warm-ochre stone-tiled courtyard floor with faint minimal tile lines, completely clear of objects, rocks, stairs, plants, and water, as open stage space for characters.
Sky: soft warm cream-blue sky with stylized pale flat clouds. Palette: warm parchment cream, muted ochre, antique teal-green, muted vermilion, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 2. `thien-ha-hoi-chieu-toi.png` *(Biến thể bão tối của nền #1)*
```text
2D wuxia storybook illustration in moody muted dusk and ink-wash tones, flat layered colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded shapes, atmospheric low-contrast background, no 3D gradients.
Scene: The same grand Tianxia Hui martial arts sect courtyard under heavy dark storm clouds at dusk, matching the architecture and layout of thien-ha-hoi-san-dien.png.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges framed by dark burgundy pillars and curved dark slate-teal eaves.
In the distant center: silhouetted Chinese palace hall with tiny warm amber lantern glows in distant windows. Horizon at about 62%.
Bottom 40% is a wide, empty, flat muted slate-taupe stone-tiled courtyard, completely clear of objects, stairs, puddles, and clutter.
Sky: moody layered slate-blue and dusty plum storm clouds with a narrow pale amber horizon strip. Palette: slate-blue, smoky plum, dark burgundy, muted taupe, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 3. `dinh-nui-vo-lam.png`
```text
2D wuxia storybook illustration for an animated explainer series, flat warm colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: A serene mountaintop stone terrace overlooking misty ancient Chinese wuxia mountain peaks and swirling cloud sea.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by gnarled pine tree branches and weathered sandstone outcrop boulders.
In the distant center: layered misty teal-blue mountain ridges and tiny distant pagodas peeking through clouds. Horizon at about 62%.
Bottom 40% is a wide, empty, flat pale sandstone mountain plateau floor, completely clear of rocks, grass tufts, stairs, and objects.
Sky: soft golden-cream sky with stylized curling wuxia clouds. Palette: warm cream, misty jade-blue, pine green, pale sandstone, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 4. `tuyet-son-quyet-dau.png`
```text
2D wuxia storybook illustration for an animated explainer series, flat colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: A crisp snow-covered mountain clearing surrounded by winter pines and distant jagged snowy peaks.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by snow-laden pine trees and pale blue-grey winter rocks.
In the distant center: majestic snow-capped Chinese mountain peaks beneath pale winter mist. Horizon at about 62%.
Bottom 40% is a wide, empty, flat smooth packed-snow ground plane with very faint soft drifts, completely clear of rocks, footprints, bushes, and obstacles.
Sky: pale icy cream-blue sky with soft winter clouds. Palette: snow cream-white, ice blue, muted slate-pine, warm #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 5. `ho-truc-an-cu.png`
```text
2D wuxia storybook illustration for an animated explainer series, flat warm colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: A peaceful secluded wooden hermit cottage beside a calm mountain pond and green bamboo grove in warm late-afternoon sunlight.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by tall slender green bamboo stalks and warm golden afternoon foliage.
In the distant center: a humble thatched wooden cottage across a small calm lotus pond far in the background. Horizon at about 62%.
Bottom 40% is a wide, empty, flat warm packed-earth garden path clearing, completely clear of water, stones, bushes, and clutter.
Sky: soft golden-apricot late afternoon sky. Palette: warm apricot-cream, bamboo sage green, warm wood brown, ochre earth, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 6. `lang-van-quat-hang-da.png`
```text
2D wuxia storybook illustration in moody muted dusk and ink-wash tones, flat layered colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded shapes, atmospheric low-contrast background, no 3D gradients.
Scene: The cavernous stone entrance chamber of the ancient Lăng Vân Quật mountain cave with faint warm torch glow deep inside.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by rough layered cavern rock walls and hanging stone stalactites.
In the distant center: a deep arched dark cave passage with a subtle faint muted-amber mystic glow far inside. Horizon at about 62%.
Bottom 40% is a wide, empty, flat smooth dusty charcoal-brown cavern stone floor, completely clear of boulders, rubble, puddles, and cracks.
Sky/Ceiling: dark muted umber-slate vaulted cave ceiling. Palette: muted umber, smoky charcoal, dusty ochre-amber, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 7. `vach-nui-bien-may.png`
```text
2D wuxia storybook illustration in moody dramatic muted tones, flat layered colors on subtle paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded shapes, minimal cel-shading, no 3D gradients.
Scene: The dramatic high flat rocky ledge of a towering cliff overlooking an endless sea of churning white and slate-grey clouds.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by windswept weathered cliff rocks and lone twisted cliffside pine branches.
In the distant center: vast ocean of swirling misty white-grey clouds and distant shadowy mountain spires. Horizon at about 62%.
Bottom 40% is a wide, empty, flat pale grey-ochre stone cliff plateau floor extending cleanly to the bottom, completely clear of loose rocks, cracks, and debris.
Sky: dramatic pale silver-cream and dusty slate windswept sky. Palette: misty silver-white, muted slate grey, dusty ochre rock, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 8. `bo-song-ngu-dan.png`
```text
2D wuxia storybook illustration for an animated explainer series, flat warm colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: A tranquil sunlit riverbank near a small wooden fishing pier and willow trees in peaceful rural China.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by drooping soft-green willow branches and tall river reeds at the outer margins.
In the distant center: a calm pale blue-green river with distant rolling hills and a tiny empty wooden fishing boat moored far away. Horizon at about 62%.
Bottom 40% is a wide, empty, flat warm sandy-ochre dirt riverbank clearing, completely clear of water, rocks, grass, nets, and objects.
Sky: serene pale cream-sky blue with wispy fair-weather clouds. Palette: sandy warm beige, willow green, soft river teal, pale cream, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 9. `thien-mon-bang-tuyet.png`
```text
2D wuxia storybook illustration in moody cool frost tones, flat layered colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded shapes, atmospheric low-contrast background, no 3D gradients.
Scene: The majestic frozen ice palace courtyard of Tianmen (Thiên Môn) high in an eternal icy mountain realm.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by translucent pale-cyan carved ice pillars and frosted eaves.
In the distant center: an imposing ancient Chinese ice-blue temple gate set far back amid cold pale mist. Horizon at about 62%.
Bottom 40% is a wide, empty, flat pale frost-blue stone courtyard floor, completely clear of ice spikes, snow piles, stairs, and obstacles.
Sky: cold muted indigo-slate sky with pale icy aurora bands. Palette: frost cyan, muted glacier blue, cool slate, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 10. `kiem-phong-nut-troi.png`
```text
2D wuxia storybook illustration in moody dramatic ink-wash tones, flat layered colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded shapes, atmospheric low-contrast background, no 3D gradients.
Scene: The razor-sharp summit arena of Sword Peak (Kiếm Phong) under an eerie twilight violet sky.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by steep dark jagged stone crags leaning outward at the very margins.
In the distant center: distant needle-like dark mountain spires rising through lavender-grey mist. Horizon at about 62%.
Bottom 40% is a wide, empty, flat smooth dark slate-stone peak platform, completely clear of swords, boulders, cracks, and debris.
Sky: deep muted plum-indigo sky with soft glowing pale violet cloud streaks. Palette: muted plum, cool dark slate, pale lavender mist, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 11. `ho-luan-khuyen-dem.png`
```text
2D wuxia storybook illustration in moody night tones, flat layered colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded shapes, atmospheric low-contrast background, no 3D gradients.
Scene: A quiet moonlit shore overlooking the misty Lake Luan Khuyen at night with a soft pale full moon above.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by dark silhouetted weeping willow trees and lakeside stones at the outer edges.
In the distant center: a still midnight-blue lake reflecting pale moonlight with distant mist-shrouded hills. Horizon at about 62%.
Bottom 40% is a wide, empty, flat dark cool-grey earthen shore clearing, completely clear of water, reeds, stones, and clutter.
Sky: deep muted midnight teal-indigo sky with a soft flat pale cream moon. Palette: midnight teal, soft moonlit cream, cool grey-slate, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 12. `chien-truong-u-toi.png`
```text
2D wuxia storybook illustration in moody sombre war-torn tones, flat layered colors on subtle paper grain, clean even dark-brown ink outlines (#3A2418), soft rounded shapes, atmospheric low-contrast background, no 3D gradients.
Scene: A desolate ancient wuxia battlefield plain under a hazy crimson-grey overcast sky.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by bare weathered dead trees and distant tattered blank crimson-brown banners at the margins.
In the distant center: low misty grey mountain ruins and hazy drifting smoke far on the horizon. Horizon at about 62%.
Bottom 40% is a wide, empty, flat muted ash-taupe dirt plain, completely clear of weapons, rubble, rocks, and obstacles.
Sky: sombre dusty ash-grey sky tinted with muted brick-red horizon haze. Palette: ash grey, dusty taupe, muted dried-crimson, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 13. `bach-long-khe-thien-lac.png`
```text
2D wuxia storybook illustration for an animated explainer series, flat warm colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: A serene peaceful sunrise meadow near White Dragon Stream and Tianle Village with blossoming white peach trees.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by gentle blossoming white-flower tree branches and soft green hills at the outer edges.
In the distant center: a quiet sparkling mountain stream winding past tiny distant village roofs bathed in soft golden dawn light. Horizon at about 62%.
Bottom 40% is a wide, empty, flat warm pale-sage and beige meadow path clearing, completely clear of rocks, tall grass, water, and clutter.
Sky: luminous soft dawn gold and pale peach-cream sky. Palette: dawn gold, soft peach cream, gentle sage green, warm white blossom, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```

## 14. `tiem-truyen-van-phong.png`
```text
2D cozy storybook illustration for an animated explainer series, flat warm colors on subtle vintage paper texture, clean even warm dark-brown ink outlines (#3A2418), soft rounded painterly shapes, minimal cel-shading, no 3D gradients.
Scene: A nostalgic cozy Vietnamese retro comic-rental shop / study room interior with wooden bookshelves in the background.
Composition: symmetrical stage set, straight-on view, one-point perspective.
Left and right edges (outer 12-15%) framed by warm wooden wall bookshelves filled with simple blank colorful comic book spines (no text).
In the distant center: a clean cream-plaster back wall with a simple sunlit rectangular window looking out onto soft blue sky. Horizon/floor line at about 65%.
Bottom 35-40% is a wide, empty, flat light warm wooden-plank floor with faint minimal seams, completely clear of desks, chairs, rugs, and clutter.
Palette: warm cream plaster, honey wood brown, soft muted teal, pastel accents, #3A2418 outlines.
16:9, 2560x1440, no people, no animals, no text, no signature.
```
