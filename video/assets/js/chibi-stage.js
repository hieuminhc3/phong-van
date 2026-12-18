/**
 * ChibiStage — Bộ dựng cảnh & Rig diễn hoạt 2D Chibi chuẩn HyperFrames (GSAP timeline thuần, 100% deterministic).
 * Tuân thủ chặt:
 * - animation-and-layers.md: 10 lớp theo zIndex, xoay quanh pivot meta.json, diễn xuất tiết chế (Burst & Rest)
 * - scene-directing.md: CameraRig bọc cả nền + nhân vật (tránh foot sliding), multi-beat, shake ngắn tại shakeAt
 * - hyperframes contract: Không Date.now(), không unseeded Math.random(), không repeat:-1, không xung đột CSS transform
 */
window.ChibiStage = (() => {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const EXPR_LIST = ["binh-thuong", "vui", "gian", "buon", "ngac-nhien", "nham"];
  const MOUTH_BY_EXPR = {
    "vui": "cuoi",
    "gian": "gian",
    "buon": "buon",
    "ngac-nhien": "ngac-nhien"
  };

  function el(tag, cls, attrs = {}) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    return node;
  }

  /**
   * Tạo DOM + lịch diễn hoạt GSAP cho 1 nhân vật chibi dựa trên meta.json (window.STAGE_DATA.characters[slug])
   */
  function mountActor(container, actorSpec, sceneDur, tl, stageCfg) {
    const data = window.STAGE_DATA;
    const meta = data.characters[actorSpec.slug];
    if (!meta) return null;

    const cw = meta.canvas.width;
    const ch = meta.canvas.height;
    const groundYMeta = meta.canvas.groundY;
    const scale = (actorSpec.scale ?? 1) * stageCfg.actorScale * (193 / meta.headDiameterPx);
    // Đặt giữa đáy thân tại (x, y) trên sân khấu 1920x1080
    const bodyPivot = meta.pivots["body-bottom-center"];
    const neckPivot = meta.pivots["neck-joint"];
    const handPivot = meta.pivots["hand-center"];

    const posX = actorSpec.x ?? 960;
    const posY = actorSpec.y ?? (stageCfg.groundY - 42);

    const root = el("div", "chibi-actor", {
      "data-slug": actorSpec.slug,
      "data-layout-ignore": "true"
    });
    root.style.width = `${cw}px`;
    root.style.height = `${ch}px`;
    root.style.transformOrigin = `${bodyPivot.x}px ${groundYMeta}px`;

    const flipWrap = el("div", "chibi-flip-wrap");
    flipWrap.style.transformOrigin = `${bodyPivot.x}px ${groundYMeta}px`;

    const baseDir = `assets/characters/${actorSpec.slug}/layers`;
    const hasLayer = (id) => meta.layers.some((l) => l.id === id);

    // 1. Bóng đổ (giữ bám sàn)
    const shadowImg = el("img", "chibi-layer", { src: `${baseDir}/bong-do.png`, alt: "" });
    shadowImg.style.zIndex = "1";
    flipWrap.appendChild(shadowImg);

    // 2. Nhóm Tư thế (action: attack/bounce/defeat/cry) bọc ngoài Nhóm Thở (idle breathing) -> không bao giờ trùng tween!
    const poseGroup = el("div", "chibi-body-group");
    poseGroup.style.transformOrigin = `${bodyPivot.x}px ${bodyPivot.y}px`;
    poseGroup.style.zIndex = "2";

    const bodyGroup = el("div", "chibi-body-group");
    bodyGroup.style.transformOrigin = `${bodyPivot.x}px ${bodyPivot.y}px`;
    bodyGroup.style.zIndex = "2";

    let backImg = null;
    if (hasLayer("phia-sau")) {
      backImg = el("img", "chibi-layer", { src: `${baseDir}/phia-sau.png`, alt: "" });
      backImg.style.zIndex = "2";
      backImg.style.transformOrigin = `${neckPivot.x}px ${neckPivot.y}px`;
      bodyGroup.appendChild(backImg);
    }

    // 3. Nhóm Đạo cụ + Bàn tay (xoay quanh tâm bàn tay)
    const propGroup = el("div", "chibi-prop-group");
    propGroup.style.transformOrigin = `${handPivot.x}px ${handPivot.y}px`;
    propGroup.style.zIndex = "3";
    const showProp = actorSpec.showProp !== false && hasLayer("dao-cu");
    if (showProp) {
      const propImg = el("img", "chibi-layer", { src: `${baseDir}/dao-cu.png`, alt: "" });
      propImg.style.zIndex = "3";
      propGroup.appendChild(propImg);
    }
    bodyGroup.appendChild(propGroup);

    const bodyImg = el("img", "chibi-layer", { src: `${baseDir}/than.png`, alt: "" });
    bodyImg.style.zIndex = "4";
    bodyGroup.appendChild(bodyImg);

    // 4. Nhóm Đầu (xoay quanh neck-joint)
    const headGroup = el("div", "chibi-head-group");
    headGroup.style.transformOrigin = `${neckPivot.x}px ${neckPivot.y}px`;
    headGroup.style.zIndex = "5";

    const headImg = el("img", "chibi-layer", { src: `${baseDir}/dau.png`, alt: "" });
    headImg.style.zIndex = "5";
    headGroup.appendChild(headImg);

    let hairImg = null;
    if (hasLayer("toc-sung") && actorSpec.hideHairHat !== true) {
      hairImg = el("img", "chibi-layer", { src: `${baseDir}/toc-sung.png`, alt: "" });
      hairImg.style.zIndex = "6";
      hairImg.style.transformOrigin = `${neckPivot.x}px ${neckPivot.y}px`;
      headGroup.appendChild(hairImg);
    }

    // 6 biểu cảm mắt + mày + miệng tùy chọn (cắt thẳng, dùng autoAlpha)
    const eyeEls = {};
    const browEls = {};
    const mouthEls = {};
    const neededExprs = new Set([actorSpec.expr || "binh-thuong", "nham"]);
    for (const chg of actorSpec.exprChanges || []) neededExprs.add(chg.expr);

    for (const ex of neededExprs) {
      if (!EXPR_LIST.includes(ex)) continue;
      const eImg = el("img", "chibi-layer", { src: `${baseDir}/mat-${ex}.png`, alt: "" });
      eImg.style.zIndex = "7";
      headGroup.appendChild(eImg);
      eyeEls[ex] = eImg;

      const bImg = el("img", "chibi-layer", { src: `${baseDir}/may-${ex}.png`, alt: "" });
      bImg.style.zIndex = "8";
      headGroup.appendChild(bImg);
      browEls[ex] = bImg;

      const mKey = MOUTH_BY_EXPR[ex];
      if (mKey && !mouthEls[mKey] && actorSpec.showMouth !== false) {
        const mImg = el("img", "chibi-layer", { src: `${baseDir}/mieng-${mKey}.png`, alt: "" });
        mImg.style.zIndex = "9";
        headGroup.appendChild(mImg);
        mouthEls[mKey] = mImg;
      }
    }
    if (actorSpec.action === "talk" && !mouthEls["noi"] && actorSpec.showMouth !== false) {
      const mTalk = el("img", "chibi-layer", { src: `${baseDir}/mieng-noi.png`, alt: "" });
      mTalk.style.zIndex = "9";
      headGroup.appendChild(mTalk);
      mouthEls["noi"] = mTalk;
    }

    bodyGroup.appendChild(headGroup);

    // Bàn tay tròn đặt đè lên trước thân & đạo cụ
    if (showProp && hasLayer("ban-tay")) {
      const handImg = el("img", "chibi-layer", { src: `${baseDir}/ban-tay.png`, alt: "" });
      handImg.style.zIndex = "10";
      bodyGroup.appendChild(handImg);
    }

    poseGroup.appendChild(bodyGroup);
    flipWrap.appendChild(poseGroup);
    root.appendChild(flipWrap);

    // Nhãn tên dưới chân đã tắt theo yêu cầu người dùng

    // Comic VFX icon phía trên đầu (tiết chế theo scene-directing.md)
    let comicEl = null;
    if (actorSpec.vfx) {
      comicEl = el("div", "comic-vfx");
      comicEl.style.left = `${neckPivot.x + (actorSpec.flip ? -300 : 165)}px`;
      comicEl.style.top = `${neckPivot.y - 480}px`;
      comicEl.innerHTML = window.StoryGraphics.renderComicIcon(actorSpec.vfx);
      root.appendChild(comicEl);
    }

    container.appendChild(root);

    // --- Định vị chuẩn bằng GSAP (không dùng CSS transform để tuân thủ HyperFrames) ---
    const leftX = posX - bodyPivot.x;
    const topY = posY - groundYMeta;
    const startAlpha = actorSpec.enterAt > 0 ? 0 : (actorSpec.opacity ?? 1);

    gsap.set(root, { x: leftX, y: topY, scale: scale, opacity: startAlpha });
    gsap.set(flipWrap, { scaleX: actorSpec.flip ? -1 : 1 });

    // Nếu có vào/ra trong cảnh
    if (actorSpec.enterAt > 0) {
      const enterFromX = leftX + (actorSpec.enterFrom === "right" ? 90 : actorSpec.enterFrom === "left" ? -90 : 0);
      tl.fromTo(
        root,
        { x: enterFromX, opacity: 0 },
        { x: leftX, opacity: actorSpec.opacity ?? 1, duration: 0.42, ease: "power3.out" },
        actorSpec.enterAt
      );
    }
    if (actorSpec.exitAt > 0 && actorSpec.exitAt < sceneDur) {
      tl.to(root, { opacity: 0, duration: 0.35, ease: "power2.in" }, actorSpec.exitAt);
    }
    // Hỗ trợ di chuyển (moveTo) trong các sub-beat
    for (const mv of actorSpec.moves || []) {
      const tx = (mv.x ?? posX) - bodyPivot.x;
      const ty = (mv.y ?? posY) - groundYMeta;
      const ts = (mv.scale ?? actorSpec.scale ?? 1) * stageCfg.actorScale * (193 / meta.headDiameterPx);
      tl.to(root, { x: tx, y: ty, scale: ts, duration: mv.dur ?? 0.65, ease: "power2.inOut" }, mv.at);
    }

    // --- Khởi tạo & cắt thẳng biểu cảm (giữ ≥ 0.35s) ---
    const setExprAt = (expr, t) => {
      for (const [k, node] of Object.entries(eyeEls)) {
        tl.set(node, { autoAlpha: k === expr ? 1 : 0 }, t);
      }
      for (const [k, node] of Object.entries(browEls)) {
        tl.set(node, { autoAlpha: k === expr ? 1 : 0 }, t);
      }
      const mKey = actorSpec.showMouth === false ? null : MOUTH_BY_EXPR[expr];
      for (const [k, node] of Object.entries(mouthEls)) {
        tl.set(node, { autoAlpha: k === mKey ? 1 : 0 }, t);
      }
    };

    const initExpr = actorSpec.expr || "binh-thuong";
    setExprAt(initExpr, 0);
    for (const chg of actorSpec.exprChanges || []) {
      if (chg.at < sceneDur - 0.1) setExprAt(chg.expr, chg.at);
    }

    // --- Chớp mắt định kỳ (mỗi ~3.1s, tránh nháy khi đang nham/vui) ---
    if (initExpr !== "nham" && initExpr !== "vui") {
      const blinkOffset = 1.6 + ((posX % 17) / 17) * 1.4;
      for (let bt = blinkOffset; bt < sceneDur - 0.4; bt += 3.2) {
        // Xác định biểu cảm đang hoạt động tại bt
        let cur = initExpr;
        for (const chg of actorSpec.exprChanges || []) {
          if (chg.at <= bt) cur = chg.expr;
        }
        if (cur === "nham" || cur === "vui" || !eyeEls[cur] || !eyeEls["nham"]) continue;
        tl.set(eyeEls[cur], { autoAlpha: 0 }, bt);
        tl.set(eyeEls["nham"], { autoAlpha: 1 }, bt);
        tl.set(eyeEls["nham"], { autoAlpha: 0 }, bt + 0.12);
        tl.set(eyeEls[cur], { autoAlpha: 1 }, bt + 0.12);
      }
    }

    // --- Đứng thở nhẹ (chu kỳ 2.2s, scaleY 1 -> 1.022, đầu trễ 0.08s) ---
    const act = actorSpec.action || "idle";
    if (act === "float") {
      for (let t = 0; t < sceneDur - 0.2; t += 3.6) {
        const seg = Math.min(1.8, (sceneDur - t) * 0.5);
        tl.to(poseGroup, { y: -14, rotation: 0.6, duration: seg, ease: "sine.inOut" }, t);
        tl.to(poseGroup, { y: 0, rotation: -0.4, duration: seg, ease: "sine.inOut" }, t + seg);
        tl.to(shadowImg, { scaleX: 0.86, opacity: 0.65, duration: seg, ease: "sine.inOut" }, t);
        tl.to(shadowImg, { scaleX: 1, opacity: 0.9, duration: seg, ease: "sine.inOut" }, t + seg);
      }
    } else if (act === "defeat" || act === "faint") {
      const angle = act === "faint" ? -13.5 : -6.5;
      const at = actorSpec.actionAt ?? 0.5;
      tl.fromTo(poseGroup, { rotation: 0 }, { rotation: angle, duration: 0.55, ease: "back.out(1.4)" }, at);
      tl.fromTo(headGroup, { rotation: 0 }, { rotation: angle * 0.5, duration: 0.55, ease: "back.out(1.2)" }, at + 0.08);
    } else {
      // Idle / guard / talk / attack / bounce / cry: nhịp thở êm trên bodyGroup
      for (let t = 0; t < sceneDur - 0.35; t += 2.2) {
        const half = Math.min(1.05, (sceneDur - t - 0.1) * 0.5);
        if (half <= 0.15) break;
        tl.to(bodyGroup, { scaleY: 1.022, scaleX: 0.985, duration: half, ease: "sine.inOut" }, t);
        tl.to(bodyGroup, { scaleY: 1.0, scaleX: 1.0, duration: half, ease: "sine.inOut" }, t + half);
        tl.to(headGroup, { y: -3, duration: half, ease: "sine.inOut" }, t + 0.08);
        tl.to(headGroup, { y: 0, duration: half, ease: "sine.inOut" }, t + half + 0.08);
      }
    }

    // --- Preset diễn xuất tiết chế (Burst & Rest) chạy độc lập trên poseGroup ---
    if (act === "attack") {
      const at = actorSpec.actionAt ?? 0.6;
      for (let t = at; t < sceneDur - 1.2; t += 3.8) {
        tl.to(poseGroup, { rotation: -6, scaleX: 0.94, scaleY: 1.06, duration: 0.22, ease: "power2.in" }, t);
        tl.to(poseGroup, { rotation: 9, scaleX: 1.08, scaleY: 0.93, duration: 0.16, ease: "power4.out" }, t + 0.22);
        tl.to(poseGroup, { rotation: 0, scaleX: 1, scaleY: 1, duration: 0.42, ease: "power2.out" }, t + 0.38);
        if (showProp) {
          tl.to(propGroup, { rotation: -18, duration: 0.22, ease: "power2.in" }, t);
          tl.to(propGroup, { rotation: 24, duration: 0.16, ease: "power4.out" }, t + 0.22);
          tl.to(propGroup, { rotation: 0, duration: 0.45, ease: "power2.out" }, t + 0.38);
        }
      }
    } else if (act === "bounce") {
      for (let t = 0.25; t < sceneDur - 1.0; t += 4.5) {
        tl.to(poseGroup, { y: -15, scaleY: 1.045, scaleX: 0.975, duration: 0.18, ease: "power2.out" }, t);
        tl.to(poseGroup, { y: 0, scaleY: 0.96, scaleX: 1.03, duration: 0.16, ease: "power2.in" }, t + 0.18);
        tl.to(poseGroup, { scaleY: 1, scaleX: 1, duration: 0.2, ease: "power2.out" }, t + 0.34);
      }
    } else if (act === "cry") {
      for (let t = 0.2; t < sceneDur - 0.5; t += 1.5) {
        tl.to(poseGroup, { rotation: 1.1, duration: 0.75, ease: "sine.inOut" }, t);
        tl.to(poseGroup, { rotation: -1.1, duration: 0.75, ease: "sine.inOut" }, t + 0.75);
      }
    } else if (act === "talk") {
      for (let t = 0.2; t < sceneDur - 0.5; t += 2.4) {
        tl.to(headGroup, { rotation: 1.6, duration: 0.35, ease: "sine.inOut" }, t);
        tl.to(headGroup, { rotation: -1.2, duration: 0.45, ease: "sine.inOut" }, t + 0.35);
        tl.to(headGroup, { rotation: 0, duration: 0.4, ease: "sine.inOut" }, t + 0.8);
      }
    } else if (act === "bow") {
      const at = actorSpec.actionAt ?? 0.4;
      tl.to(poseGroup, { rotation: 8, duration: 0.65, ease: "power2.out" }, at);
      tl.to(poseGroup, { rotation: 0, duration: 0.65, ease: "power2.inOut" }, at + 1.85);
    }

    if (comicEl) {
      const vAt = actorSpec.vfxAt ?? 0.35;
      tl.fromTo(comicEl, { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.24, ease: "back.out(2)" }, vAt);
    }

    return root;
  }

  /**
   * Hiệu ứng môi trường nhẹ theo bối cảnh (deterministic, không dùng Math.random() thô)
   */
  function mountAmbientVfx(container, effectType, sceneDur, tl, seed) {
    if (!effectType || effectType === "none" || effectType === "code-grid") return;
    const rng = mulberry32(seed);
    const count = effectType === "clouds-slow" ? 5 : 14;

    for (let i = 0; i < count; i += 1) {
      const p = el("div", "ambient-particle", { "data-layout-ignore": "true" });
      const sx = Math.round(rng() * 1920);
      const sy = Math.round(rng() * 880);
      let dx = 120;
      let dy = 60;

      if (effectType === "clouds-slow" || effectType === "wind-clouds" || effectType === "storm-mist" || effectType === "mist-low") {
        const w = 240 + Math.round(rng() * 220);
        const h = 44 + Math.round(rng() * 34);
        p.style.width = `${w}px`;
        p.style.height = `${h}px`;
        p.style.borderRadius = "999px";
        p.style.background = effectType === "storm-mist"
          ? "rgba(42, 48, 66, 0.26)"
          : effectType === "mist-low"
            ? "rgba(210, 224, 238, 0.20)"
            : "rgba(255, 250, 238, 0.28)";
        dx = effectType === "wind-clouds" ? 360 : 140;
        dy = 0;
      } else if (effectType === "snow-drift" || effectType === "dust-gold" || effectType === "mystic-sparks" || effectType === "embers-dark" || effectType === "ash-dark") {
        const sz = 7 + Math.round(rng() * 9);
        p.style.width = `${sz}px`;
        p.style.height = `${sz}px`;
        p.style.borderRadius = "50%";
        p.style.background = effectType === "snow-drift" ? "rgba(245,250,255,0.78)"
          : effectType === "dust-gold" ? "rgba(232,185,49,0.55)"
          : effectType === "mystic-sparks" ? "rgba(192,132,252,0.72)"
          : effectType === "embers-dark" ? "rgba(249,115,22,0.78)"
          : "rgba(156,163,175,0.45)";
        dx = (rng() - 0.5) * 140;
        dy = effectType === "embers-dark" || effectType === "mystic-sparks" ? -240 : 210;
      } else if (effectType === "leaves-fall" || effectType === "petals-light") {
        p.style.width = "18px";
        p.style.height = "10px";
        p.style.borderRadius = "10px 0 10px 0";
        p.style.background = effectType === "petals-light" ? "rgba(255,240,245,0.85)" : "rgba(116,158,92,0.75)";
        dx = 160;
        dy = 260;
      } else if (effectType === "water-shimmer") {
        p.style.width = "64px";
        p.style.height = "4px";
        p.style.borderRadius = "4px";
        p.style.background = "rgba(255,252,240,0.45)";
        dx = 60;
        dy = 0;
      }

      container.appendChild(p);
      const startY = effectType === "mist-low" ? 760 + Math.round(rng() * 180) : sy;
      tl.fromTo(
        p,
        { x: sx, y: startY, opacity: 0.25 },
        { x: sx + dx, y: startY + dy, opacity: 0.85, duration: sceneDur, ease: "none" },
        0
      );
    }
  }

  /**
   * Dựng trọn 1 cảnh HyperFrames vào rootEl và trả về paused GSAP timeline.
   */
  function buildScene(rootEl, spec) {
    const data = window.STAGE_DATA;
    const stageCfg = data.stage;
    const dur = spec.duration;
    const tl = gsap.timeline({ paused: true });

    const viewport = el("div", "stage-viewport");
    const cam = el("div", "stage-cam", { "data-layout-allow-overflow": "true" });

    // Background layer (scale 1.03 chuẩn stage.backgroundScale)
    const bgWrap = el("div", "stage-bg-wrap", { "data-layout-ignore": "true" });
    const bgImg = el("img", "stage-bg-img", {
      src: `assets/backgrounds/${spec.bg}.png`,
      alt: "",
      "data-layout-ignore": "true"
    });
    bgWrap.appendChild(bgImg);

    if (spec.tint) {
      const tint = el("div", "stage-bg-tint", { "data-layout-ignore": "true" });
      tint.style.background = spec.tint;
      bgWrap.appendChild(tint);
    }
    cam.appendChild(bgWrap);

    // Ambient VFX
    const ambient = el("div", "ambient-layer", { "data-layout-ignore": "true" });
    const vfxKind = spec.ambient ?? data.bgEffects[spec.bg] ?? "none";
    mountAmbientVfx(ambient, vfxKind, dur, tl, spec.seed || 101);
    cam.appendChild(ambient);

    // Actors layer (nằm TRONG CameraRig để triệt tiêu foot-sliding!)
    const actorsLayer = el("div", "stage-actors", { "data-layout-ignore": "true" });
    for (const actorSpec of spec.actors || []) {
      mountActor(actorsLayer, actorSpec, dur, tl, stageCfg);
    }
    cam.appendChild(actorsLayer);

    viewport.appendChild(cam);

    // Split screen divider (nếu cảnh chia đôi)
    if (spec.splitScreen) {
      viewport.appendChild(el("div", "split-line", { "data-layout-ignore": "true" }));
    }

    // Floating borderless cinematic typography moments (only 7 iconic beats)
    if (spec.cards && spec.cards.length) {
      const gfxSlot = el("div", "gfx-slot", { "data-layout-allow-overlap": "true" });
      for (const c of spec.cards) {
        const html = window.StoryGraphics.renderCard(c.type, c.opts || {});
        if (!html) continue;
        const wrap = el("div", "gfx-wrap", { "data-layout-allow-overlap": "true" });
        wrap.style.position = "absolute";
        wrap.style.inset = "0";
        wrap.style.transformOrigin = "960px 180px";
        wrap.innerHTML = html;
        gfxSlot.appendChild(wrap);
        const start = c.at ?? 0.25;
        const end = c.end ?? (dur - 0.2);
        tl.fromTo(
          wrap,
          { opacity: 0, y: 18, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1.0, duration: 0.36, ease: "back.out(1.4)" },
          start
        );
        if (end < dur - 0.15) {
          tl.to(wrap, { opacity: 0, y: -12, scale: 1.03, duration: 0.32, ease: "power2.in" }, end);
        }
      }
      viewport.appendChild(gfxSlot);
    }

    // Cinematic Wuxia Combat VFX synced to every shakeAt impact cue (blade qi slash + shockwave + speed lines + flash)
    if (spec.shakeAt && spec.shakeAt.length) {
      const vfxLayer = el("div", "wuxia-vfx-layer", { "data-layout-ignore": "true" });
      const bg = spec.bg || "";
      const palette =
        bg === "tuyet-son-quyet-dau" || bg === "thien-mon-bang-tuyet"
          ? { core: "#e6fbff", glow: "#5cd6ff", flash: "rgba(180,242,255,0.28)" }
          : bg === "kiem-phong-nut-troi" || bg === "ho-luan-khuyen-dem"
            ? { core: "#f5e8ff", glow: "#c084fc", flash: "rgba(216,180,254,0.26)" }
            : bg === "lang-van-quat-hang-da" || bg === "chien-truong-u-toi" || bg === "thien-ha-hoi-chieu-toi" || bg === "dark-ide-coder"
              ? { core: "#fff2d6", glow: "#ff5a47", flash: "rgba(255,120,80,0.26)" }
              : { core: "#fff9e0", glow: "#f5b83d", flash: "rgba(255,232,160,0.24)" };

      spec.shakeAt.forEach((sAt, idx) => {
        const flipSlash = idx % 2 === 1;
        // 1. Curved sweeping Wuxia Blade Qi Slash
        const slash = el("div", "wuxia-slash", { "data-layout-ignore": "true" });
        slash.style.transformOrigin = "960px 640px";
        slash.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080">
          <g transform="${flipSlash ? "translate(1920,0) scale(-1,1)" : ""}">
            <path d="M280 790 Q940 310 1660 520 Q1000 430 330 835 Z" fill="${palette.glow}" opacity="0.62"/>
            <path d="M360 770 Q960 355 1590 525 Q990 420 400 802 Z" fill="${palette.core}" opacity="0.95"/>
          </g>
        </svg>`;
        vfxLayer.appendChild(slash);
        gsap.set(slash, { opacity: 0, scale: 0.72, rotation: flipSlash ? 6 : -6 });
        tl.to(slash, { opacity: 1, scale: 1.06, rotation: 0, duration: 0.11, ease: "power3.out" }, sAt - 0.03)
          .to(slash, { opacity: 0, scale: 1.24, duration: 0.34, ease: "power2.out" }, sAt + 0.08);

        // 2. Expanding Shockwave Ring
        const ring = el("div", "wuxia-shockwave", { "data-layout-ignore": "true" });
        ring.style.transformOrigin = "960px 670px";
        ring.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080">
          <ellipse cx="960" cy="670" rx="220" ry="92" fill="none" stroke="${palette.glow}" stroke-width="14" opacity="0.85"/>
          <ellipse cx="960" cy="670" rx="185" ry="74" fill="none" stroke="${palette.core}" stroke-width="6" opacity="0.95"/>
        </svg>`;
        vfxLayer.appendChild(ring);
        gsap.set(ring, { opacity: 0, scale: 0.45 });
        tl.to(ring, { opacity: 0.92, scale: 1.15, duration: 0.14, ease: "power2.out" }, sAt)
          .to(ring, { opacity: 0, scale: 2.15, duration: 0.38, ease: "power2.out" }, sAt + 0.14);

        // 3. Radial Anime Speed Lines around outer frame
        const speed = el("div", "wuxia-speedlines", { "data-layout-ignore": "true" });
        const rays = [];
        for (let k = 0; k < 24; k += 1) {
          const ang = (k / 24) * Math.PI * 2;
          const x1 = (960 + Math.cos(ang) * 700).toFixed(0);
          const y1 = (540 + Math.sin(ang) * 430).toFixed(0);
          const x2 = (960 + Math.cos(ang) * 1140).toFixed(0);
          const y2 = (540 + Math.sin(ang) * 720).toFixed(0);
          rays.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${palette.core}" stroke-width="${k % 2 === 0 ? 5 : 3}" stroke-linecap="round" opacity="0.65"/>`);
        }
        speed.innerHTML = `<svg viewBox="0 0 1920 1080" width="1920" height="1080">${rays.join("")}</svg>`;
        vfxLayer.appendChild(speed);
        gsap.set(speed, { opacity: 0, scale: 1.08 });
        tl.to(speed, { opacity: 0.68, scale: 1.0, duration: 0.09, ease: "power2.out" }, sAt - 0.02)
          .to(speed, { opacity: 0, scale: 0.96, duration: 0.42, ease: "power2.in" }, sAt + 0.10);

        // 4. Crisp Impact Flash
        const flash = el("div", "wuxia-flash", { "data-layout-ignore": "true" });
        flash.style.background = `radial-gradient(circle at 50% 58%, ${palette.flash}, rgba(0,0,0,0) 72%)`;
        vfxLayer.appendChild(flash);
        gsap.set(flash, { opacity: 0 });
        tl.to(flash, { opacity: 1, duration: 0.06, ease: "power2.out" }, sAt)
          .to(flash, { opacity: 0, duration: 0.22, ease: "power2.out" }, sAt + 0.06);
      });

      viewport.appendChild(vfxLayer);
    }

    // Top Story Overlay header disabled by user request (no top title banner)

    rootEl.appendChild(viewport);

    // --- CameraRig multi-beat choreography (luôn giữ nhịp chuyển đổi <= 6-8s/beat) ---
    gsap.set(bgWrap, { scale: stageCfg.backgroundScale, x: 0, y: 0 });
    const camBeats = spec.camera && spec.camera.length ? spec.camera : [
      { at: 0, scale: 1.0, x: 0, y: 0, dur: 0.01 },
      { at: Math.min(dur * 0.45, 5.5), scale: 1.05, x: -12, y: -8, dur: Math.max(1.2, dur * 0.5) }
    ];

    const firstCam = camBeats[0];
    gsap.set(cam, { scale: firstCam.scale ?? 1, x: firstCam.x ?? 0, y: firstCam.y ?? 0 });
    for (let i = 1; i < camBeats.length; i += 1) {
      const b = camBeats[i];
      const moveDur = b.dur ?? 1.1;
      tl.to(cam, { scale: b.scale ?? 1, x: b.x ?? 0, y: b.y ?? 0, duration: moveDur, ease: b.ease || "power2.inOut" }, b.at);
      // Parallax nhẹ 12% cho nền so với camera (không gây foot-sliding)
      tl.to(bgWrap, { x: (b.x ?? 0) * -0.12, y: (b.y ?? 0) * -0.08, duration: moveDur, ease: b.ease || "power2.inOut" }, b.at);
    }

    // Rung ngắn tắt dần đúng mốc va chạm (shakeAt) theo scene-directing.md
    for (const sAt of spec.shakeAt || []) {
      const steps = [
        [14, -8], [-12, 7], [9, -5], [-6, 4], [3, -2], [0, 0]
      ];
      steps.forEach(([sx, sy], idx) => {
        tl.to(viewport, { x: sx, y: sy, duration: 0.075, ease: "power1.out" }, sAt + idx * 0.075);
      });
    }

    // Neo tổng độ dài timeline cảnh để không giữ ngắn hơn slot
    tl.set({}, {}, Math.max(0.05, dur - 0.02));
    return tl;
  }

  return { buildScene };
})();
