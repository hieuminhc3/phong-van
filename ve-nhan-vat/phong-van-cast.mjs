/**
 * Mô-đun vẽ riêng cho dàn nhân vật lõi dự án Phong Vân (Coder Kể Chuyện).
 * Khai báo trong video-project.json -> characters.renderers.
 */
import {
  createMask,
  createRgba,
  compositeRgba,
  drawCapsuleStroke,
  drawFilledCircle,
  drawFilledEllipse,
  drawQuadBezierStroke,
  drawSoftRadialGlow,
  hexToRgba,
  mixRgba,
  paintSdfToMask,
  sdCircle,
  sdEllipse,
  sdRotatedEllipse,
  sdRoundedBox,
  sdSegment,
  smin,
  warmShade,
  warmTint
} from "../.agents/skills/chibi-character-creator/scripts/chibi-engine.mjs";

export const costumeStyles = {
  "coder-ke-chuyen": "folk",
  "hung-ba": "imperial",
  "hung-ba-an-cu": "folk",
  "nhiep-phong": "silk",
  "nhiep-phong-nhap-ma": "armor-light",
  "bo-kinh-van": "armor-light",
  "trac-son": "folk",
  "tan-suong": "silk",
  "khong-tu": "silk",
  "vo-danh": "daoist",
  "vo-danh-gia": "daoist",
  "doan-lang": "armor-light",
  "ne-bo-tat": "daoist",
  "nhiep-nhan-vuong": "armor-light",
  "doan-soai": "armor",
  "van-suu-suu": "silk",
  "u-nhuoc": "silk",
  "tuyet-vo-than": "armor",
  "tuyet-tam": "armor-light",
  "thien-hoang": "imperial",
  "hoai-khong": "folk",
  "de-thich-thien": "daoist",
  "than-phong": "armor-light",
  "bo-thien": "silk",
  "dich-phong": "silk",
  "mo-ung-hung": "daoist",
  "lien-thanh-chi": "imperial",
  "hoc-sinh-doc-truyen": "folk",
  "dong-nghiep-van-phong": "folk",
  "sat-thu-bong-den": "armor-light"
};

export const costumeSkip = {
  "coder-ke-chuyen": ["scroll"],
  "hung-ba-an-cu": ["scroll"],
  "trac-son": ["scroll"],
  "hoc-sinh-doc-truyen": ["scroll"],
  "dong-nghiep-van-phong": ["scroll"],
  "sat-thu-bong-den": ["scroll"]
};

function renderBulletBody(ctx, primary, secondary, hemDark, accent, drawBeltAndHemSeams) {
  const { D, P, CHAR_W, CHAR_H, bodyTopY, bodyBottomY, OUTLINE_W, renderOutlinedMask, sdBulletBody, applyBodyCelShading } = ctx;
  const beltY = bodyTopY + D * P.bodyHeightD * P.beltPositionRatio;
  const beltHalf = (D * P.beltThicknessD) * 0.5;
  const hemTopY = bodyBottomY - D * P.hemHeightD;

  const bodyMask = createMask(CHAR_W, CHAR_H);
  paintSdfToMask(bodyMask, CHAR_W, CHAR_H, sdBulletBody);
  const bodyRes = renderOutlinedMask(bodyMask, OUTLINE_W, (x, y) => {
    if (y >= hemTopY) return hemDark;
    if (Math.abs(y - beltY) <= beltHalf) return secondary;
    return primary;
  });
  applyBodyCelShading(bodyRes.rgba, bodyRes.smoothed);
  drawBeltAndHemSeams(ctx, bodyRes.rgba, bodyRes.smoothed, secondary, accent);
  return bodyRes.rgba;
}

/**
 * Vẽ kiếm / đao võ hiệp nghiêng chuẩn ~12°, mũi hướng lên trên hoặc xuống theo kiểu cầm,
 * cán đi qua tâm bàn tay (handCx, handCy).
 */
function renderSwordOrBlade(ctx, helpers, opts) {
  const { D, CHAR_W, CHAR_H, handCx, handCy, OUTLINE_W, renderOutlinedMask, applyPropCelShading } = ctx;
  const {
    angleDeg = 12,
    bladeCol = [200, 215, 228, 255],
    edgeCol = [245, 250, 255, 255],
    guardCol = [212, 164, 65, 255],
    hiltCol = [92, 54, 42, 255],
    bladeLenD = 1.15,
    hiltLenD = 0.34,
    bladeWidthD = 0.11,
    curved = false
  } = opts;

  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.sin(rad);
  const uy = -Math.cos(rad);
  const nx = -uy;
  const ny = ux;

  const pommelX = handCx - ux * (D * hiltLenD);
  const pommelY = handCy - uy * (D * hiltLenD);
  const guardX = handCx + ux * (D * 0.14);
  const guardY = handCy + uy * (D * 0.14);
  const tipX = guardX + ux * (D * bladeLenD);
  const tipY = guardY + uy * (D * bladeLenD);

  const guardHalf = D * (bladeWidthD * 1.45);
  const gx1 = guardX - nx * guardHalf;
  const gy1 = guardY - ny * guardHalf;
  const gx2 = guardX + nx * guardHalf;
  const gy2 = guardY + ny * guardHalf;

  const mask = createMask(CHAR_W, CHAR_H);
  paintSdfToMask(mask, CHAR_W, CHAR_H, (x, y) => {
    const dx = x - guardX;
    const dy = y - guardY;
    const along = dx * ux + dy * uy;
    const across = dx * nx + dy * ny;

    // Cán kiếm + núm chuôi
    const dHilt = Math.min(
      sdSegment(x, y, pommelX, pommelY, guardX, guardY) - D * 0.044,
      sdCircle(x, y, pommelX, pommelY, D * 0.068)
    );

    // Chắn kiếm (guard)
    const dGuard = sdSegment(x, y, gx1, gy1, gx2, gy2) - D * 0.042;

    // Lưỡi kiếm / đao
    let dBlade = 1e9;
    if (along >= -D * 0.04 && along <= D * (bladeLenD + 0.08)) {
      const t = Math.max(0, Math.min(1, along / (D * bladeLenD)));
      const curveShift = curved ? Math.sin(t * Math.PI) * D * 0.075 : 0;
      const wScale = curved
        ? (t < 0.72 ? 0.85 + 0.35 * t : Math.max(0.08, (1 - t) / 0.28 * 1.1))
        : (t < 0.8 ? 1.0 - 0.18 * t : Math.max(0.06, (1 - t) / 0.2 * 0.82));
      const halfW = D * bladeWidthD * 0.5 * wScale;
      const distSide = Math.abs(across - curveShift) - halfW;
      const distEnds = Math.max(-along, along - D * bladeLenD);
      dBlade = Math.max(distSide, distEnds);
    }

    return smin(Math.min(dHilt, dBlade), dGuard, D * 0.02);
  });

  const res = renderOutlinedMask(mask, OUTLINE_W * 0.85, (x, y) => {
    const dx = x - guardX;
    const dy = y - guardY;
    const along = dx * ux + dy * uy;
    const across = dx * nx + dy * ny;
    if (Math.abs(along) < D * 0.065) return guardCol;
    if (along < 0) {
      if (along < -D * (hiltLenD - 0.02)) return guardCol;
      return hiltCol;
    }
    return across > 0 ? edgeCol : bladeCol;
  });
  applyPropCelShading(res.rgba, res.smoothed, { refX: guardX, refY: guardY });
  return res.rgba;
}

/**
 * Vẽ áo choàng / tóc dài xõa phía sau thân (layer `phia-sau`).
 */
function renderBackCape(ctx, capeCol, widthFactor = 1.08, swayDx = -0.14) {
  const { D, P, CHAR_W, CHAR_H, bodyCx, bodyTopY, bodyBottomY, OUTLINE_W, renderOutlinedMask, applyBodyCelShading } = ctx;
  const mask = createMask(CHAR_W, CHAR_H);
  const topW = D * P.bodyTopWidthD * 0.56 * widthFactor;
  const botW = D * P.bodyBottomWidthD * 0.68 * widthFactor;
  const topY = bodyTopY + D * 0.04;
  const botY = bodyBottomY - D * 0.02;

  paintSdfToMask(mask, CHAR_W, CHAR_H, (x, y) => {
    const t = Math.max(0, Math.min(1, (y - topY) / (botY - topY)));
    const cx = bodyCx + D * swayDx * (0.35 + 0.65 * t * t);
    const halfW = topW * (1 - t) + botW * t;
    const dx = Math.abs(x - cx) - halfW;
    const dy = Math.max(topY - y, y - botY);
    const wave = Math.sin((x - cx) / (D * 0.14)) * D * 0.022 * t;
    return Math.max(dx, dy + wave);
  });
  const res = renderOutlinedMask(mask, OUTLINE_W * 0.92, () => capeCol);
  applyBodyCelShading(res.rgba, res.smoothed);
  return res.rgba;
}

export function createRenderers(helpers) {
  const { staffGeometry, drawBeltAndHemSeams, renderStandardHead, renderScallopBeard } = helpers;

  return {
    /** 1. Coder Kể Chuyện — Hoodie xanh, kính tròn nâu mực, mái chéo, que chỉ bảng */
    "coder-ke-chuyen": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, faceCx, eyeY, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading, applyPropCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      // Que chỉ bảng gỗ mảnh
      const st = staffGeometry(ctx, 14, 0.35);
      const pMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(pMask, CHAR_W, CHAR_H, (x, y) => sdSegment(x, y, st.bx, st.by, st.tx, st.ty) - D * 0.026);
      const propRes = renderOutlinedMask(pMask, OUTLINE_W * 0.72, () => colors.prop);
      applyPropCelShading(propRes.rgba, propRes.smoothed);

      // Tóc ngắn mái chéo hiện đại
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.25, leftSideD: 0.22, bottomCutD: 0.14, cornerSmoothD: 0.09, fringe: true, sideTaperD: 0.04 });
        const tuft = sdRotatedEllipse(x, y, headCx + D * 0.12, headCy - D * 0.48, D * 0.16, D * 0.08, -0.32);
        return smin(cap, tuft, D * 0.04);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22, glossY: headCy - D * 0.4 });

      // Kính tròn gọng mảnh (vẽ lên lớp hairHat để luôn khớp đầu, không che mắt)
      const gGap = D * 0.315;
      const gR = D * 0.135;
      const inkCol = hexToRgba(ctx.cfg.palette.outline || "#3A2418");
      const lensFill = [245, 250, 255, 58];
      for (const dir of [-1, 1]) {
        const gx = faceCx + dir * (gGap * 0.5);
        drawFilledCircle(hairRes.rgba, CHAR_W, CHAR_H, gx, eyeY, gR - D * 0.015, lensFill);
        for (let i = 0; i < 36; i += 1) {
          const a0 = (i / 36) * Math.PI * 2;
          const a1 = ((i + 1) / 36) * Math.PI * 2;
          drawCapsuleStroke(
            hairRes.rgba, CHAR_W, CHAR_H,
            gx + Math.cos(a0) * gR, eyeY + Math.sin(a0) * gR,
            gx + Math.cos(a1) * gR, eyeY + Math.sin(a1) * gR,
            D * 0.018, inkCol
          );
        }
      }
      // Cầu kính giữa hai mắt
      drawCapsuleStroke(
        hairRes.rgba, CHAR_W, CHAR_H,
        faceCx - gGap * 0.5 + gR, eyeY - D * 0.01,
        faceCx + gGap * 0.5 - gR, eyeY - D * 0.01,
        D * 0.018, inkCol
      );

      return { body, head: headRes.rgba, hairHat: hairRes.rgba, prop: propRes.rgba, noHand: false };
    },

    /** 2. Hùng Bá — Bang chủ Thiên Hạ Hội (mũ trâm vàng, râu bạc dài oai nghiêm, không cầm vũ khí mặc định) */
    "hung-ba": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, warmShade(colors.primary, 0.2), 1.12, -0.1);

      // Tóc bạc + búi cao + mũ vương miện vàng kim
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.25, bottomCutD: 0.06, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 });
        const bun = sdEllipse(x, y, headCx - D * 0.04, headCy - D * 0.56, D * 0.16, D * 0.14);
        return smin(cap, bun, D * 0.04);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.25, glossY: headCy - D * 0.44 });

      // Vương miện vàng ôm búi tóc
      const crownMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(crownMask, CHAR_W, CHAR_H, (x, y) => {
        const base = sdRoundedBox(x, y, headCx - D * 0.03, headCy - D * 0.53, D * 0.16, D * 0.075, D * 0.025);
        const crest = sdCircle(x, y, headCx - D * 0.02, headCy - D * 0.62, D * 0.07);
        return smin(base, crest, D * 0.02);
      });
      const crownRes = renderOutlinedMask(crownMask, OUTLINE_W * 0.78, () => colors.secondary);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, crownRes.rgba, CHAR_W, CHAR_H);

      // Râu bạc rậm sóng vỏ sò
      const beardMask = createMask(CHAR_W, CHAR_H);
      renderScallopBeard(ctx, beardMask, 0.2, 0.5, 1.08);
      const beardRes = renderOutlinedMask(beardMask, OUTLINE_W * 0.82, () => colors.hair);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, beardRes.rgba, CHAR_W, CHAR_H);

      return {
        back,
        body,
        head: headRes.rgba,
        hairHat: hairRes.rgba,
        noHand: true,
        browOpts: { browCol: colors.hair },
        mouthOpts: { mode: "bearded" }
      };
    },

    /** 3. Hùng Bá (Ẩn cư) — Áo vải xám thô, tóc xõa bạc trắng, không vương miện */
    "hung-ba-an-cu": (ctx) => {
      const { D, CHAR_W, CHAR_H, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hair, 0.88, -0.06);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.25, leftSideD: 0.26, bottomCutD: 0.02, cornerSmoothD: 0.1, fringe: true, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.18 });

      const beardMask = createMask(CHAR_W, CHAR_H);
      renderScallopBeard(ctx, beardMask, 0.21, 0.48, 1.0);
      const beardRes = renderOutlinedMask(beardMask, OUTLINE_W * 0.82, () => colors.hair);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, beardRes.rgba, CHAR_W, CHAR_H);

      return {
        back,
        body,
        head: headRes.rgba,
        hairHat: hairRes.rgba,
        noHand: true,
        browOpts: { browCol: colors.hair },
        mouthOpts: { mode: "bearded" }
      };
    },

    /** 4. Nhiếp Phong — Tóc dài buông mái bay, áo lam thanh thoát, Tuyết Ẩm Đao */
    "nhiep-phong": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, colors,
        renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hair, 0.92, -0.18);

      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 13,
        bladeCol: hexToRgba("#7fd0f0"),
        edgeCol: hexToRgba("#e3f7ff"),
        guardCol: hexToRgba("#dce7ef"),
        hiltCol: hexToRgba("#233d4d"),
        bladeLenD: 1.22,
        bladeWidthD: 0.135,
        curved: true
      });

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.23, leftSideD: 0.28, bottomCutD: 0.01, cornerSmoothD: 0.09, fringe: true, sideTaperD: 0 });
        const lockL = sdRotatedEllipse(x, y, headCx - D * 0.37, headCy + D * 0.14, D * 0.105, D * 0.24, 0.12);
        return smin(cap, lockL, D * 0.055);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.24, glossY: headCy - D * 0.42 });

      return { back, prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 5. Nhiếp Phong (Nhập Ma) — Mắt ánh đỏ, hào quang ma khí tím-đỏ, tóc dựng, Ma Đao */
    "nhiep-phong-nhap-ma": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, bodyCx, bodyTopY, colors,
        renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      // Hào quang ma khí tím-đỏ phía sau
      const back = createRgba(CHAR_W, CHAR_H);
      drawSoftRadialGlow(back, CHAR_W, CHAR_H, bodyCx + D * 0.05, bodyTopY + D * 0.18, D * 0.88, D * 0.98, [168, 28, 56, 155], 1.5);
      drawSoftRadialGlow(back, CHAR_W, CHAR_H, headCx, headCy, D * 0.72, D * 0.72, [92, 18, 54, 145], 1.8);
      const hairBack = renderBackCape(ctx, colors.hair, 0.96, -0.22);
      compositeRgba(back, CHAR_W, CHAR_H, hairBack, CHAR_W, CHAR_H);

      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 14,
        bladeCol: hexToRgba("#4d1d2e"),
        edgeCol: hexToRgba("#e03c4b"),
        guardCol: hexToRgba("#26141b"),
        hiltCol: hexToRgba("#6b1b29"),
        bladeLenD: 1.25,
        bladeWidthD: 0.15,
        curved: true
      });

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.28, bottomCutD: 0.03, cornerSmoothD: 0.06, fringe: true, sideTaperD: 0 });
        const spike1 = sdRotatedEllipse(x, y, headCx - D * 0.25, headCy - D * 0.5, D * 0.14, D * 0.08, 0.55);
        const spike2 = sdRotatedEllipse(x, y, headCx + D * 0.06, headCy - D * 0.54, D * 0.15, D * 0.08, -0.2);
        const spike3 = sdRotatedEllipse(x, y, headCx + D * 0.28, headCy - D * 0.45, D * 0.13, D * 0.07, -0.6);
        return smin(smin(smin(cap, spike1, D * 0.04), spike2, D * 0.04), spike3, D * 0.04);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.16 });

      return {
        back,
        prop,
        body,
        head: headRes.rgba,
        hairHat: hairRes.rgba,
        noHand: false,
        eyeOpts: { irisCol: [230, 48, 56, 255], dotCol: [255, 220, 220, 255] }
      };
    },

    /** 6. Bộ Kinh Vân — Tóc xoăn dựng xanh đen, áo choàng đỏ sẫm, Tuyệt Thế Hảo Kiếm */
    "bo-kinh-van": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, colors,
        renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.secondary, 1.18, -0.22);

      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 11,
        bladeCol: hexToRgba("#3b434f"),
        edgeCol: hexToRgba("#a3b5c7"),
        guardCol: hexToRgba("#242930"),
        hiltCol: hexToRgba("#7a2224"),
        bladeLenD: 1.24,
        bladeWidthD: 0.14,
        curved: false
      });

      // Tóc xoăn dựng đặc trưng kiểu sóng mây
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        let d = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.24, bottomCutD: 0.12, cornerSmoothD: 0.08, fringe: true, sideTaperD: 0.02 });
        const curls = [
          [-0.32, -0.36, 0.14],
          [-0.14, -0.52, 0.16],
          [0.08, -0.53, 0.16],
          [0.29, -0.42, 0.14],
          [-0.42, -0.15, 0.12]
        ];
        for (const [dx, dy, r] of curls) {
          d = smin(d, sdCircle(x, y, headCx + D * dx, headCy + D * dy, D * r), D * 0.045);
        }
        return d;
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.24, glossY: headCy - D * 0.44 });

      return { back, prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 7. Trác Sơn (Ngư dân Phần 2) — Nón lá tre rộng vành, áo vải nâu, sào lưới cá */
    "trac-son": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading, applyPropCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      // Sào tre đánh cá
      const st = staffGeometry(ctx, 13, 0.55);
      const pMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(pMask, CHAR_W, CHAR_H, (x, y) => sdSegment(x, y, st.bx, st.by, st.tx, st.ty) - D * 0.036);
      const propRes = renderOutlinedMask(pMask, OUTLINE_W * 0.85, () => colors.prop);
      applyPropCelShading(propRes.rgba, propRes.smoothed);

      // Tóc nền dưới nón
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.22, bottomCutD: 0.12, cornerSmoothD: 0.09, fringe: true, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);

      // Nón lá tre rộng vành
      const hatMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hatMask, CHAR_W, CHAR_H, (x, y) => {
        const brim = sdEllipse(x, y, headCx + D * 0.02, headCy - D * 0.34, D * 0.72, D * 0.13);
        const cone = sdEllipse(x, y, headCx, headCy - D * 0.5, D * 0.42, D * 0.22);
        return smin(brim, cone, D * 0.05);
      });
      const hatCol = hexToRgba("#d6b572");
      const hatRes = renderOutlinedMask(hatMask, OUTLINE_W * 0.88, (x, y) => (y > headCy - D * 0.33 ? warmShade(hatCol, 0.15) : hatCol));
      applyHairHatCelShading(hatRes.rgba, hatRes.smoothed, { glossStrength: 0.2, glossY: headCy - D * 0.52 });
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, hatRes.rgba, CHAR_W, CHAR_H);

      return { prop: propRes.rgba, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 8. Tần Sương — Đại đệ tử điềm đạm, búi tóc cao, băng trán bạc */
    "tan-suong": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.2, bottomCutD: 0.12, cornerSmoothD: 0.09, fringe: false, sideTaperD: 0.02 });
        const bun = sdCircle(x, y, headCx - D * 0.05, headCy - D * 0.57, D * 0.16);
        return smin(cap, bun, D * 0.035);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22 });

      // Băng trán bạc
      const bandMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(bandMask, CHAR_W, CHAR_H, (x, y) => {
        const inHead = sdCircle(x, y, headCx, headCy, D * 0.515);
        const strip = Math.abs(y - (headCy - D * 0.23)) - D * 0.042;
        return Math.max(inHead, strip);
      });
      const bandRes = renderOutlinedMask(bandMask, OUTLINE_W * 0.65, () => hexToRgba("#cfd9e2"));
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, bandRes.rgba, CHAR_W, CHAR_H);

      return { body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: true };
    },

    /** 9. Khổng Từ — Tóc búi hai bên cài hoa hồng phấn, áo lụa hồng dịu dàng */
    "khong-tu": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.23, bottomCutD: 0.08, cornerSmoothD: 0.1, fringe: true, sideTaperD: 0.02 });
        const bunL = sdCircle(x, y, headCx - D * 0.42, headCy - D * 0.34, D * 0.15);
        const bunR = sdCircle(x, y, headCx + D * 0.32, headCy - D * 0.38, D * 0.14);
        return smin(smin(cap, bunL, D * 0.04), bunR, D * 0.04);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.24 });

      // Hoa cài tóc hồng trên 2 búi
      const flowerMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(flowerMask, CHAR_W, CHAR_H, (x, y) => {
        const fL = sdCircle(x, y, headCx - D * 0.34, headCy - D * 0.3, D * 0.075);
        const fR = sdCircle(x, y, headCx + D * 0.26, headCy - D * 0.34, D * 0.07);
        return Math.min(fL, fR);
      });
      const flowerRes = renderOutlinedMask(flowerMask, OUTLINE_W * 0.7, () => colors.primary);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, flowerRes.rgba, CHAR_W, CHAR_H);

      return { body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: true };
    },

    /** 10. Vô Danh — Thiên hạ đệ nhất kiếm (búi tóc nửa đầu, chòm râu gọn đồng bộ bản già, Anh Hùng Kiếm) */
    "vo-danh": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hair, 0.85, -0.1);

      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 10,
        bladeCol: hexToRgba("#d8dee6"),
        edgeCol: hexToRgba("#ffffff"),
        guardCol: hexToRgba("#c9a23b"),
        hiltCol: hexToRgba("#9c2b2b"),
        bladeLenD: 1.18,
        bladeWidthD: 0.1,
        curved: false
      });

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.23, bottomCutD: 0.08, cornerSmoothD: 0.09, fringe: false, sideTaperD: 0 });
        const bun = sdCircle(x, y, headCx - D * 0.06, headCy - D * 0.56, D * 0.15);
        return smin(cap, bun, D * 0.04);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22 });

      const beardMask = createMask(CHAR_W, CHAR_H);
      renderScallopBeard(ctx, beardMask, 0.25, 0.37, 0.66);
      const beardRes = renderOutlinedMask(beardMask, OUTLINE_W * 0.76, () => colors.hair);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, beardRes.rgba, CHAR_W, CHAR_H);

      return { back, prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false, mouthOpts: { mode: "bearded" } };
    },

    /** 11. Vô Danh (Phần 3 — Già) — Tóc râu bạc trắng, Anh Hùng Kiếm */
    "vo-danh-gia": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, faceCx, eyeY, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hair, 0.85, -0.1);

      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 10,
        bladeCol: hexToRgba("#d8dee6"),
        edgeCol: hexToRgba("#ffffff"),
        guardCol: hexToRgba("#c9a23b"),
        hiltCol: hexToRgba("#9c2b2b"),
        bladeLenD: 1.18,
        bladeWidthD: 0.1,
        curved: false
      });

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.24, bottomCutD: 0.06, cornerSmoothD: 0.09, fringe: false, sideTaperD: 0 });
        const bun = sdCircle(x, y, headCx - D * 0.06, headCy - D * 0.56, D * 0.145);
        return smin(cap, bun, D * 0.04);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.2 });

      const beardMask = createMask(CHAR_W, CHAR_H);
      renderScallopBeard(ctx, beardMask, 0.22, 0.36, 0.72);
      const beardRes = renderOutlinedMask(beardMask, OUTLINE_W * 0.76, () => colors.hair);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, beardRes.rgba, CHAR_W, CHAR_H);

      return {
        back,
        prop,
        body,
        head: headRes.rgba,
        hairHat: hairRes.rgba,
        noHand: false,
        browOpts: { browCol: colors.hair },
        mouthOpts: { mode: "bearded" }
      };
    },

    /** 12. Đoạn Lãng — Mái nhọn lệch sắc, áo đỏ-cam cháy, Hỏa Lân Kiếm rực lửa */
    "doan-lang": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, colors,
        renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hair, 0.9, -0.15);

      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 13,
        bladeCol: hexToRgba("#d93d26"),
        edgeCol: hexToRgba("#ff9e3d"),
        guardCol: hexToRgba("#d49a38"),
        hiltCol: hexToRgba("#3d1614"),
        bladeLenD: 1.2,
        bladeWidthD: 0.115,
        curved: false
      });

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.24, bottomCutD: 0.08, cornerSmoothD: 0.06, fringe: true, sideTaperD: 0.03 });
        const sharpBang = sdRotatedEllipse(x, y, headCx + D * 0.2, headCy - D * 0.25, D * 0.15, D * 0.065, 0.42);
        return smin(cap, sharpBang, D * 0.03);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.24, glossY: headCy - D * 0.42 });

      return { back, prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 13. Nê Bồ Tát — Nón tre rộng, râu trắng dài, gậy trúc */
    "ne-bo-tat": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading, applyPropCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      const st = staffGeometry(ctx, 11, 0.5);
      const pMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(pMask, CHAR_W, CHAR_H, (x, y) => sdSegment(x, y, st.bx, st.by, st.tx, st.ty) - D * 0.04);
      const propRes = renderOutlinedMask(pMask, OUTLINE_W * 0.85, () => colors.prop);
      applyPropCelShading(propRes.rgba, propRes.smoothed);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.24, bottomCutD: 0.06, cornerSmoothD: 0.09, fringe: false, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);

      const hatMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hatMask, CHAR_W, CHAR_H, (x, y) => {
        const brim = sdEllipse(x, y, headCx + D * 0.02, headCy - D * 0.34, D * 0.74, D * 0.12);
        const cone = sdEllipse(x, y, headCx, headCy - D * 0.5, D * 0.4, D * 0.24);
        return smin(brim, cone, D * 0.04);
      });
      const hatCol = hexToRgba("#9c825e");
      const hatRes = renderOutlinedMask(hatMask, OUTLINE_W * 0.88, (x, y) => (y > headCy - D * 0.33 ? warmShade(hatCol, 0.16) : hatCol));
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, hatRes.rgba, CHAR_W, CHAR_H);

      const beardMask = createMask(CHAR_W, CHAR_H);
      renderScallopBeard(ctx, beardMask, 0.2, 0.54, 1.05);
      const beardRes = renderOutlinedMask(beardMask, OUTLINE_W * 0.8, () => colors.hair);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, beardRes.rgba, CHAR_W, CHAR_H);

      return { prop: propRes.rgba, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false, browOpts: { browCol: colors.hair }, mouthOpts: { mode: "bearded" } };
    },

    /** 14. Nhiếp Nhân Vương — Bắc Ẩm Cuồng Đao (Tuyết Ẩm Đao + râu ngắn) */
    "nhiep-nhan-vuong": (ctx) => {
      const { D, CHAR_W, CHAR_H, OUTLINE_W, colors, renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hair, 0.94, -0.14);
      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 13, bladeCol: hexToRgba("#7fd0f0"), edgeCol: hexToRgba("#e3f7ff"),
        guardCol: hexToRgba("#dce7ef"), hiltCol: hexToRgba("#182e3d"), bladeLenD: 1.24, bladeWidthD: 0.14, curved: true
      });
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.23, leftSideD: 0.27, bottomCutD: 0.04, cornerSmoothD: 0.08, fringe: true, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22 });
      const beardMask = createMask(CHAR_W, CHAR_H);
      renderScallopBeard(ctx, beardMask, 0.24, 0.39, 0.85);
      const beardRes = renderOutlinedMask(beardMask, OUTLINE_W * 0.8, () => colors.hair);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, beardRes.rgba, CHAR_W, CHAR_H);
      return { back, prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false, mouthOpts: { mode: "bearded" } };
    },

    /** 15. Đoạn Soái — Nam Lân Kiếm Thủ (Hỏa Lân Kiếm) */
    "doan-soai": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, colors, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 12, bladeCol: hexToRgba("#d93d26"), edgeCol: hexToRgba("#ff9e3d"),
        guardCol: hexToRgba("#c99238"), hiltCol: hexToRgba("#421212"), bladeLenD: 1.2, bladeWidthD: 0.12, curved: false
      });
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.22, bottomCutD: 0.1, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 });
        const bun = sdCircle(x, y, headCx - D * 0.05, headCy - D * 0.56, D * 0.16);
        return smin(cap, bun, D * 0.035);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22 });
      return { prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 16. Văn Sửu Sửu — Hầu cận lòe loẹt, mũ quan nhỏ lệch, quạt xếp */
    "van-suu-suu": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, handCx, handCy, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyPropCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);

      // Quạt xếp tròn nhỏ ở tay
      const fanMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(fanMask, CHAR_W, CHAR_H, (x, y) => {
        const arc = sdCircle(x, y, handCx + D * 0.14, handCy - D * 0.18, D * 0.28);
        const cut = (y - (handCy - D * 0.04)) - (x - handCx) * 0.25;
        return Math.max(arc, cut);
      });
      const fanRes = renderOutlinedMask(fanMask, OUTLINE_W * 0.8, () => hexToRgba("#f7ebd2"));
      applyPropCelShading(fanRes.rgba, fanRes.smoothed);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.2, bottomCutD: 0.14, cornerSmoothD: 0.09, fringe: false, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);

      // Mũ quan nhỏ lệch ngộ nghĩnh
      const capMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(capMask, CHAR_W, CHAR_H, (x, y) => {
        const hat = sdRotatedEllipse(x, y, headCx - D * 0.06, headCy - D * 0.54, D * 0.2, D * 0.11, -0.15);
        const wingL = sdEllipse(x, y, headCx - D * 0.32, headCy - D * 0.52, D * 0.13, D * 0.045);
        const wingR = sdEllipse(x, y, headCx + D * 0.2, headCy - D * 0.56, D * 0.13, D * 0.045);
        return smin(smin(hat, wingL, D * 0.02), wingR, D * 0.02);
      });
      const capRes = renderOutlinedMask(capMask, OUTLINE_W * 0.78, () => colors.secondary);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, capRes.rgba, CHAR_W, CHAR_H);

      return { prop: fanRes.rgba, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 17. Tuyệt Vô Thần — Giáp vàng-đen Đông Doanh, mũ sừng uy mãnh */
    "tuyet-vo-than": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors, renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hemDark, 1.15, -0.1);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.25, leftSideD: 0.24, bottomCutD: 0.1, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);

      // Mũ giáp Đông Doanh có sừng chữ V vàng kim
      const helmMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(helmMask, CHAR_W, CHAR_H, (x, y) => {
        const band = sdRoundedBox(x, y, headCx, headCy - D * 0.34, D * 0.45, D * 0.11, D * 0.05);
        const hornL = sdSegment(x, y, headCx - D * 0.08, headCy - D * 0.44, headCx - D * 0.38, headCy - D * 0.74) - D * 0.045;
        const hornR = sdSegment(x, y, headCx + D * 0.08, headCy - D * 0.44, headCx + D * 0.38, headCy - D * 0.74) - D * 0.045;
        return smin(Math.min(hornL, hornR), band, D * 0.03);
      });
      const helmRes = renderOutlinedMask(helmMask, OUTLINE_W * 0.8, () => colors.secondary);
      applyHairHatCelShading(helmRes.rgba, helmRes.smoothed, { glossStrength: 0.28 });
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, helmRes.rgba, CHAR_W, CHAR_H);

      return { back, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: true };
    },

    /** 18. Thiên Hoàng Đông Doanh — Hoàng bào đỏ-vàng, mũ miện, kiếm Nhật dài */
    "thien-hoang": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors, renderOutlinedMask, renderHairBlock, sdHairCap } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 11, bladeCol: hexToRgba("#e2e8f0"), edgeCol: hexToRgba("#ffffff"),
        guardCol: hexToRgba("#e6b800"), hiltCol: hexToRgba("#5e1010"), bladeLenD: 1.24, bladeWidthD: 0.085, curved: true
      });
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.22, bottomCutD: 0.1, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      const crownMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(crownMask, CHAR_W, CHAR_H, (x, y) => {
        const base = sdRoundedBox(x, y, headCx - D * 0.02, headCy - D * 0.54, D * 0.2, D * 0.11, D * 0.03);
        const top = sdCircle(x, y, headCx - D * 0.02, headCy - D * 0.67, D * 0.08);
        return smin(base, top, D * 0.02);
      });
      const crownRes = renderOutlinedMask(crownMask, OUTLINE_W * 0.78, () => colors.secondary);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, crownRes.rgba, CHAR_W, CHAR_H);
      return { prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 19. Đế Thích Thiên (Từ Phúc) — Áo trắng băng, mũ cao, mặt nạ băng nửa mặt */
    "de-thich-thien": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, faceCx, eyeY, OUTLINE_W, colors,
        renderOutlinedMask, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.secondary, 1.12, -0.12);

      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.25, bottomCutD: 0.04, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 });
        const crown = sdRoundedBox(x, y, headCx - D * 0.03, headCy - D * 0.58, D * 0.16, D * 0.16, D * 0.05);
        return smin(cap, crown, D * 0.03);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.26 });

      // Mặt nạ băng trắng-xanh ôm nửa dưới mắt / gò má tạo vẻ bí ẩn mà không che mắt
      const maskIce = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(maskIce, CHAR_W, CHAR_H, (x, y) => {
        const lower = sdEllipse(x, y, faceCx, eyeY + D * 0.22, D * 0.28, D * 0.15);
        const rim = sdCircle(x, y, headCx, headCy, D * 0.49);
        return Math.max(lower, rim);
      });
      const maskRes = renderOutlinedMask(maskIce, OUTLINE_W * 0.72, () => hexToRgba("#cbe5f5"));
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, maskRes.rgba, CHAR_W, CHAR_H);

      return { back, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: true, eyeOpts: { irisCol: [96, 175, 224, 255] }, mouthOpts: { mode: "bearded" } };
    },

    /** 20. Thần Phong — Con Đoạn Lãng, cầm Kinh Tịch Đao */
    "than-phong": (ctx) => {
      const { D, CHAR_W, CHAR_H, colors, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 13, bladeCol: hexToRgba("#a8382c"), edgeCol: hexToRgba("#f2b84b"),
        guardCol: hexToRgba("#c98a2e"), hiltCol: hexToRgba("#3b1512"), bladeLenD: 1.2, bladeWidthD: 0.14, curved: true
      });
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.24, bottomCutD: 0.08, cornerSmoothD: 0.07, fringe: true, sideTaperD: 0.03 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22 });
      return { prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 21. Mộ Ứng Hùng — Cao thủ Kiếm Phong, kiếm cổ bạc */
    "mo-ung-hung": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, colors, renderHairBlock, sdHairCap, applyHairHatCelShading } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hemDark, 0.9, -0.12);
      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 11, bladeCol: hexToRgba("#9aa5b1"), edgeCol: hexToRgba("#eef2f6"),
        guardCol: hexToRgba("#52606d"), hiltCol: hexToRgba("#1d2026"), bladeLenD: 1.18, bladeWidthD: 0.1, curved: false
      });
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.22, bottomCutD: 0.08, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 });
        const bun = sdCircle(x, y, headCx - D * 0.05, headCy - D * 0.56, D * 0.145);
        return smin(cap, bun, D * 0.035);
      });
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      applyHairHatCelShading(hairRes.rgba, hairRes.smoothed, { glossStrength: 0.22 });
      return { back, prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false };
    },

    /** 22. Liên Thành Chí — Hoàng đế Thiên Thu Đại Kiếp (mũ bình thiên vàng-đen) */
    "lien-thanh-chi": (ctx) => {
      const { D, CHAR_W, CHAR_H, headCx, headCy, OUTLINE_W, colors, renderOutlinedMask, renderHairBlock, sdHairCap } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, colors.skin);
      const back = renderBackCape(ctx, colors.hemDark, 1.1, -0.08);
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.24, leftSideD: 0.22, bottomCutD: 0.1, cornerSmoothD: 0.08, fringe: false, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      const crownMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(crownMask, CHAR_W, CHAR_H, (x, y) => {
        const cap = sdRoundedBox(x, y, headCx, headCy - D * 0.5, D * 0.22, D * 0.1, D * 0.03);
        const flatTop = sdRoundedBox(x, y, headCx + D * 0.02, headCy - D * 0.62, D * 0.42, D * 0.045, D * 0.02);
        return smin(cap, flatTop, D * 0.02);
      });
      const crownRes = renderOutlinedMask(crownMask, OUTLINE_W * 0.78, () => colors.secondary);
      compositeRgba(hairRes.rgba, CHAR_W, CHAR_H, crownRes.rgba, CHAR_W, CHAR_H);
      return { back, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: true };
    },

    /** 23. Sát thủ / Thập Ma — Bóng đen mắt sáng dùng nhân bản quần chúng */
    "sat-thu-bong-den": (ctx) => {
      const { D, CHAR_W, CHAR_H, colors, renderHairBlock, sdHairCap } = ctx;
      const body = renderBulletBody(ctx, colors.primary, colors.secondary, colors.hemDark, colors.accent, drawBeltAndHemSeams);
      const headRes = renderStandardHead(ctx, hexToRgba("#3b3542"));
      const prop = renderSwordOrBlade(ctx, helpers, {
        angleDeg: 14, bladeCol: hexToRgba("#4b4554"), edgeCol: hexToRgba("#9990a6"),
        guardCol: hexToRgba("#26232b"), hiltCol: hexToRgba("#141217"), bladeLenD: 0.95, bladeWidthD: 0.11, curved: true
      });
      const hairMask = createMask(CHAR_W, CHAR_H);
      paintSdfToMask(hairMask, CHAR_W, CHAR_H, (x, y) =>
        sdHairCap(x, y, { topBrimD: 0.22, leftSideD: 0.25, bottomCutD: 0.06, cornerSmoothD: 0.08, fringe: true, sideTaperD: 0 })
      );
      const hairRes = renderHairBlock(hairMask, () => colors.hair);
      return { prop, body, head: headRes.rgba, hairHat: hairRes.rgba, noHand: false, eyeOpts: { eyeCol: [240, 236, 245, 255], irisCol: [255, 255, 255, 255], dotCol: [255, 255, 255, 255] } };
    }
  };
}
