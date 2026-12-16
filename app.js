(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // ==================== CLOCK (KONICA STYLE) ====================
  function updateClocks() {
    let timeStr = "";
    try {
      timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {
      const d = new Date();
      timeStr = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    }
    const txt = `India · ${timeStr}`;
    const eClock = document.getElementById("entryClock");
    const nClock = document.getElementById("navClock");
    if (eClock) eClock.textContent = txt;
    if (nClock) nClock.textContent = txt;
  }
  updateClocks();
  setInterval(updateClocks, 15000);

  // ==================== TOAST HELPER ====================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ==================== FX CANVAS: BUTTERFLIES & SKILL BANKNOTES ====================
  const fxCanvas = document.getElementById("fxCanvas");
  const ctx = fxCanvas.getContext("2d");
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeFx() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(viewW * dpr);
    fxCanvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFx();
  window.addEventListener("resize", resizeFx);

  const BUTTERFLY_HUES = [
    ["#c4b5fd", "#f9a8d4"],
    ["#a78bfa", "#7dd3fc"],
    ["#f472b6", "#fde68a"],
    ["#6ee7b7", "#a78bfa"],
  ];

  const butterflies = Array.from({ length: 8 }, (_, idx) => {
    const pal = BUTTERFLY_HUES[idx % BUTTERFLY_HUES.length];
    return {
      x: (idx % 2 === 0 ? 0.12 : 0.88) * viewW,
      y: (0.2 + (idx / 8) * 0.6) * viewH,
      angle: idx * 0.9,
      speed: 0.012 + Math.random() * 0.01,
      rx: 60 + Math.random() * 70,
      ry: 40 + Math.random() * 55,
      flap: Math.random() * Math.PI * 2,
      c1: pal[0],
      c2: pal[1],
      side: idx % 2 === 0 ? 0.1 : 0.9,
      baseY: 0.18 + (idx / 8) * 0.65,
    };
  });

  function drawButterfly(b, t) {
    const wing = 0.25 + 0.75 * Math.abs(Math.sin(t * 0.2 + b.flap));
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(Math.sin(b.angle) * 0.35);
    ctx.globalAlpha = 0.65;
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.scale(s * wing, 1);
      const grad = ctx.createLinearGradient(0, -10, 12, 10);
      grad.addColorStop(0, b.c1);
      grad.addColorStop(1, b.c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.bezierCurveTo(8, -14, 17, -9, 12, 1);
      ctx.bezierCurveTo(10, 4, 3, 3, 0, 1);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.bezierCurveTo(9, 2, 11, 10, 4, 10);
      ctx.bezierCurveTo(1, 9, 0, 5, 0, 1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // ==================== 3D SUNLIGHT SKILL DROPLETS + RAINBOW EFFECT ====================
  const skillDroplets = [];
  const rainStreaks = [];
  const activeRainbows = [];
  let skillRainClickCount = 0;
  let pendingRainbowRainTimer = null;

  function hexToRgba(hex, alpha = 1) {
    const clean = String(hex || "#7C3AED").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return `rgba(124, 58, 237, ${alpha})`;
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function wrapDropletLabel(text, ctxRef) {
    const clean = String(text || "").trim();
    const compact = clean.length > 22 && clean.includes(" (") ? clean.slice(0, clean.indexOf(" (")) : clean;
    const words = compact.split(/\s+/).filter(Boolean);

    if (words.length >= 2 && compact.length > 10) {
      let fontSize = words.length >= 3 && compact.length > 20 ? 8.6 : 9.3;
      ctxRef.font = `700 ${fontSize}px 'Inter', sans-serif`;
      const singleW = ctxRef.measureText(compact).width;
      let bestSplit = null;
      let bestMaxW = singleW;

      for (let idx = 1; idx < words.length; idx++) {
        const l1 = words.slice(0, idx).join(" ");
        const l2 = words.slice(idx).join(" ");
        const maxW = Math.max(ctxRef.measureText(l1).width, ctxRef.measureText(l2).width);
        if (maxW < bestMaxW) {
          bestMaxW = maxW;
          bestSplit = [l1, l2];
        }
      }

      if (bestSplit && bestMaxW < singleW * 0.88) {
        if (bestMaxW > 70) {
          fontSize = Math.max(7.6, Number((fontSize * (70 / bestMaxW)).toFixed(2)));
          ctxRef.font = `700 ${fontSize}px 'Inter', sans-serif`;
          bestMaxW = Math.max(ctxRef.measureText(bestSplit[0]).width, ctxRef.measureText(bestSplit[1]).width);
        }
        return { lines: bestSplit, fontSize, maxLineW: bestMaxW };
      }
    }

    let fontSize = compact.length > 14 ? 9.1 : 10.2;
    ctxRef.font = `700 ${fontSize}px 'Inter', sans-serif`;
    let singleW = ctxRef.measureText(compact).width;
    if (singleW > 72) {
      fontSize = Math.max(7.8, Number((fontSize * (72 / singleW)).toFixed(2)));
      ctxRef.font = `700 ${fontSize}px 'Inter', sans-serif`;
      singleW = ctxRef.measureText(compact).width;
    }
    return { lines: [compact], fontSize, maxLineW: singleW };
  }

  function findSkillTint(label) {
    let tint = "#38bdf8";
    const low = String(label || "").toLowerCase();
    for (const g of DATA.skillGroups || []) {
      if ((g.items || []).some((it) => it.toLowerCase() === low || it.toLowerCase().includes(low))) {
        tint = g.accent;
        break;
      }
    }
    return tint;
  }

  function buildDropletPool(skillInput = null) {
    if (Array.isArray(skillInput) && skillInput.length) {
      return skillInput.map((sk) => ({ label: String(sk || "").trim(), tint: findSkillTint(sk) })).filter((x) => x.label);
    }
    if (typeof skillInput === "string" && skillInput.trim()) {
      return [{ label: skillInput.trim(), tint: findSkillTint(skillInput) }];
    }

    const list = [];
    const seen = new Set();
    for (const g of DATA.skillGroups || []) {
      for (const item of g.items || []) {
        const text = String(item || "").trim();
        const key = text.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          list.push({ label: text, tint: g.accent || "#7c3aed" });
        }
      }
    }
    if (!list.length) {
      for (const b of DATA.skillBills || []) {
        list.push({ label: b.label, tint: b.border || "#7c3aed" });
      }
    }
    return list;
  }

  function spawnRainbowArc() {
    activeRainbows.push({
      life: 0,
      sweepFrames: 42,
      holdFrames: 185,
      fadeFrames: 55,
      sparkles: Array.from({ length: 18 }, () => ({
        t: 0.06 + Math.random() * 0.88,
        bandOffset: (Math.random() - 0.5) * 44,
        phase: Math.random() * Math.PI * 2,
        size: 1.8 + Math.random() * 2.5,
      })),
    });
    fxCanvas.dataset.rainbowActive = "1";
  }

  function spawnSkillBills(ox = viewW / 2, oy = -30, count = 34, skillLabel = null, options = {}) {
    const pool = buildDropletPool(skillLabel);
    const total = skillLabel ? Math.max(count, 10) : Math.max(count, pool.length);
    const ordered = [...pool].sort(() => Math.random() - 0.5);
    const fullSky = !skillLabel || options.fullSky;
    const minX = fullSky ? 54 : Math.max(54, ox - 180);
    const maxX = fullSky ? Math.max(120, viewW - 54) : Math.min(viewW - 54, ox + 180);
    const spanX = Math.max(80, maxX - minX);

    fxCanvas.dataset.dropletShape = "circle";
    if (fullSky && skillDroplets.length > 48) {
      // Clear still-queued offscreen droplets from rapid repeat clicks so the new wave stays clean and uncrowded
      for (let k = skillDroplets.length - 1; k >= 0; k--) {
        if (skillDroplets[k].y < 10) skillDroplets.splice(k, 1);
      }
      if (rainStreaks.length > 40) rainStreaks.length = 40;
    }
    ctx.save();

    for (let i = 0; i < total; i++) {
      const sk = ordered[i % ordered.length];
      const wrapped = wrapDropletLabel(sk.label, ctx);
      const chordHalf = wrapped.maxLineW * 0.5 + 11;
      const chordY = wrapped.lines.length > 1 ? 10 : 3;
      const r = Math.max(24, Math.min(48, Math.ceil(Math.hypot(chordHalf, chordY))));

      const slotX = minX + ((i + 0.5) / total) * spanX + (Math.random() - 0.5) * 72;
      const clampedX = Math.max(r + 12, Math.min(viewW - r - 12, slotX));
      const startY = -r - 12 - Math.random() * (viewH * 0.62) - (i / total) * 280;

      skillDroplets.push({
        isMicro: false,
        x: clampedX,
        y: startY,
        vx: -0.2 + (Math.random() - 0.5) * 0.36,
        vy: 3.8 + Math.random() * 2.4,
        maxVy: 6.8 + Math.random() * 2.4,
        r,
        lines: wrapped.lines,
        fontSize: wrapped.fontSize,
        swayPhase: Math.random() * Math.PI * 2,
        shimmer: Math.random() * Math.PI * 2,
        sunBoost: Boolean(options.sunBoost),
        label: wrapped.lines.join(" "),
        tint: sk.tint,
      });
    }

    // Companion tiny spherical water beads for natural atmospheric rain depth
    const microTotal = Math.round(total * 0.45);
    for (let m = 0; m < microTotal; m++) {
      const mr = 4 + Math.random() * 6.5;
      const mx = fullSky
        ? 16 + Math.random() * Math.max(80, viewW - 32)
        : Math.max(16, Math.min(viewW - 16, ox + (Math.random() - 0.5) * 320));
      skillDroplets.push({
        isMicro: true,
        x: mx,
        y: -mr - 10 - Math.random() * (viewH * 0.72),
        vx: -0.22 + (Math.random() - 0.5) * 0.28,
        vy: 4.8 + Math.random() * 3.0,
        maxVy: 8.6 + Math.random() * 2.4,
        r: mr,
        lines: [],
        fontSize: 9,
        swayPhase: Math.random() * Math.PI * 2,
        shimmer: Math.random() * Math.PI * 2,
        sunBoost: Boolean(options.sunBoost),
        label: "",
        tint: "#38bdf8",
      });
    }

    for (let j = 0; j < Math.round(total * 0.85); j++) {
      rainStreaks.push({
        x: Math.random() * viewW,
        y: -40 - Math.random() * (viewH * 0.7),
        len: 14 + Math.random() * 22,
        vy: 11 + Math.random() * 7,
        vx: -0.9,
        alpha: 0.22 + Math.random() * 0.28,
      });
    }
    ctx.restore();
  }

  function triggerRainButtonEffect(sourceEl, skillInput = null) {
    skillRainClickCount += 1;
    fxCanvas.dataset.rainClicks = String(skillRainClickCount);
    const r = sourceEl ? sourceEl.getBoundingClientRect() : { left: viewW / 2, width: 0, top: 40 };
    const ox = r.left + r.width / 2;

    if (skillRainClickCount > 3) {
      if (pendingRainbowRainTimer) clearTimeout(pendingRainbowRainTimer);
      spawnRainbowArc();
      showToast("Rainbow appeared! Now watch the sunlit skill rain...");
      pendingRainbowRainTimer = setTimeout(() => {
        spawnSkillBills(ox, -30, 42, skillInput, { fullSky: true, sunBoost: true });
      }, 760);
    } else {
      spawnSkillBills(ox, -30, Array.isArray(skillInput) ? Math.max(24, skillInput.length * 2) : 34, skillInput, { fullSky: true });
      if (skillRainClickCount === 3) {
        showToast("Click one more time for a rainbow surprise!");
      } else {
        showToast("Sunlight & skill droplets raining down!");
      }
    }
  }

  function drawRainbow(rb, t) {
    const totalFrames = rb.sweepFrames + rb.holdFrames + rb.fadeFrames;
    const sweep = Math.min(1, rb.life / rb.sweepFrames);
    let alpha = 1;
    if (rb.life > rb.sweepFrames + rb.holdFrames) {
      alpha = Math.max(0, 1 - (rb.life - rb.sweepFrames - rb.holdFrames) / rb.fadeFrames);
    }
    if (alpha <= 0.01) return;

    const cx = viewW * 0.5;
    const cy = Math.min(viewH * 0.62, 520);
    const baseRadius = Math.min(viewW * 0.44, viewH * 0.48, 420);
    const startAng = Math.PI * 1.06;
    const endAng = startAng + Math.PI * 0.88 * (1 - Math.pow(1 - sweep, 2.2));
    const bands = [
      "rgba(248, 113, 113, 0.38)",
      "rgba(251, 146, 60, 0.38)",
      "rgba(250, 204, 21, 0.36)",
      "rgba(74, 222, 128, 0.35)",
      "rgba(56, 189, 248, 0.38)",
      "rgba(129, 140, 248, 0.38)",
      "rgba(192, 132, 252, 0.42)",
    ];

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";

    // Soft atmospheric sunlit glow behind rainbow
    const glowGrad = ctx.createRadialGradient(cx, cy - baseRadius * 0.4, baseRadius * 0.6, cx, cy, baseRadius * 1.12);
    glowGrad.addColorStop(0, "rgba(254, 249, 195, 0.14)");
    glowGrad.addColorStop(0.55, "rgba(196, 181, 253, 0.12)");
    glowGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, baseRadius * 1.15, Math.PI, 0);
    ctx.fill();

    bands.forEach((col, i) => {
      const r = baseRadius - i * 8.5;
      if (r <= 20) return;
      ctx.strokeStyle = col;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, r, startAng, endAng);
      ctx.stroke();
    });

    // Sunlight prism sparkles glinting along the rainbow arc
    for (const sp of rb.sparkles) {
      if (sp.t > sweep) continue;
      const ang = startAng + (Math.PI * 0.88) * sp.t;
      const sr = baseRadius - 26 + sp.bandOffset;
      const sx = cx + Math.cos(ang) * sr;
      const sy = cy + Math.sin(ang) * sr;
      const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.1 + sp.phase));
      ctx.fillStyle = `rgba(255, 255, 255, ${0.85 * pulse})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.size * pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    return rb.life < totalFrames;
  }

  function traceCirclePath(r) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
  }

  function drawDroplet(d, t) {
    const fadeBottom = d.y > viewH - 90 ? Math.max(0, 1 - (d.y - (viewH - 90)) / 130) : 1;
    if (fadeBottom <= 0.02) return;

    const r = d.r;
    const glintPulse = 0.78 + 0.22 * Math.sin(t * 0.14 + d.shimmer);

    ctx.save();
    ctx.globalAlpha = fadeBottom;
    ctx.translate(d.x, d.y);

    // 1. Directional cast shadow strictly offset down-right + transmitted lens caustic core
    const sxOff = r * 0.16;
    const syOff = r * 0.22;
    const shadowGrad = ctx.createRadialGradient(sxOff, syOff, r * 0.35, sxOff, syOff, r * 1.02);
    shadowGrad.addColorStop(0, "rgba(15, 23, 42, 0.14)");
    shadowGrad.addColorStop(0.72, "rgba(15, 23, 42, 0.08)");
    shadowGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.arc(sxOff, syOff, r * 1.02, 0, Math.PI * 2);
    ctx.fill();

    // Warm transmitted focal caustic inside the shadow
    const lensFx = r * 0.24;
    const lensFy = r * 0.32;
    const shadowCaustic = ctx.createRadialGradient(lensFx, lensFy, 0.5, lensFx, lensFy, r * 0.52);
    shadowCaustic.addColorStop(0, d.sunBoost ? "rgba(254, 249, 195, 0.72)" : "rgba(255, 251, 235, 0.54)");
    shadowCaustic.addColorStop(0.55, "rgba(186, 230, 253, 0.28)");
    shadowCaustic.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = shadowCaustic;
    ctx.beginPath();
    ctx.arc(lensFx, lensFy, r * 0.52, 0, Math.PI * 2);
    ctx.fill();

    // 2. Crystal-clear spherical water volume (strict complete circle)
    traceCirclePath(r);
    const bodyGrad = ctx.createRadialGradient(r * 0.22, r * 0.26, r * 0.06, r * 0.04, r * 0.05, r * 1.02);
    bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
    bodyGrad.addColorStop(0.52, "rgba(224, 242, 254, 0.36)");
    bodyGrad.addColorStop(0.78, hexToRgba(d.tint, d.isMicro ? 0.12 : 0.09));
    bodyGrad.addColorStop(0.92, "rgba(56, 189, 248, 0.32)");
    bodyGrad.addColorStop(1, "rgba(30, 58, 138, 0.28)");
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Clip to exact circle for spherical Fresnel & caustic optics
    ctx.save();
    traceCirclePath(r);
    ctx.clip();

    // 3. Upper-left Fresnel refraction rim darkening (clean aqueous shadow band)
    const fresnelDark = ctx.createRadialGradient(r * 0.24, r * 0.24, r * 0.58, r * 0.18, r * 0.18, r * 1.02);
    fresnelDark.addColorStop(0, "rgba(15, 23, 42, 0)");
    fresnelDark.addColorStop(0.76, "rgba(30, 58, 138, 0.05)");
    fresnelDark.addColorStop(1, "rgba(15, 23, 42, 0.20)");
    ctx.fillStyle = fresnelDark;
    ctx.fillRect(-r - 2, -r - 2, r * 2 + 4, r * 2 + 4);

    // 4. Lower-right focused sunlight caustic bloom & meniscus curve
    const causticGlow = ctx.createRadialGradient(r * 0.30, r * 0.34, 1, r * 0.24, r * 0.28, r * 0.74);
    causticGlow.addColorStop(0, d.sunBoost ? "rgba(254, 249, 195, 0.94)" : "rgba(254, 249, 195, 0.84)");
    causticGlow.addColorStop(0.38, "rgba(224, 242, 254, 0.68)");
    causticGlow.addColorStop(0.74, "rgba(125, 211, 252, 0.20)");
    causticGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = causticGlow;
    ctx.fillRect(-r - 2, -r - 2, r * 2 + 4, r * 2 + 4);

    if (d.sunBoost) {
      ctx.strokeStyle = "rgba(244, 114, 182, 0.24)";
      ctx.lineWidth = Math.max(1.2, r * 0.085);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.76, Math.PI * 0.12, Math.PI * 0.56);
      ctx.stroke();
    }

    // Crisp bright solar bounce arc hugging bottom-right inner wall
    ctx.strokeStyle = "rgba(255, 253, 231, 0.92)";
    ctx.lineWidth = Math.max(1.2, Math.min(3.2, r * 0.085));
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.84, Math.PI * 0.08, Math.PI * 0.56);
    ctx.stroke();

    // 5. Curved spherical top-left glossy window reflection ribbon + sunlight hotspot
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.86 * glintPulse})`;
    ctx.lineWidth = Math.max(1.1, Math.min(3.4, r * 0.09));
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.79, -Math.PI * 0.84, -Math.PI * 0.54);
    ctx.stroke();

    ctx.save();
    ctx.translate(-r * 0.36, -r * 0.36);
    ctx.rotate(-0.74);
    const sheenRx = r * 0.34;
    const sheenRy = r * 0.18;
    ctx.scale(1, sheenRy / sheenRx);
    const domeGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, sheenRx);
    domeGrad.addColorStop(0, `rgba(255, 255, 255, ${0.82 * glintPulse})`);
    domeGrad.addColorStop(0.55, `rgba(255, 255, 255, ${0.34 * glintPulse})`);
    domeGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = domeGrad;
    ctx.beginPath();
    ctx.arc(0, 0, sheenRx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sharp primary sun specular spot + tiny 4-point solar lens glint
    const gx = -r * 0.37;
    const gy = -r * 0.37;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(-0.68);
    ctx.fillStyle = `rgba(255, 255, 255, ${0.98 * glintPulse})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(1.5, r * 0.13), Math.max(0.9, r * 0.075), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (!d.isMicro) {
      const gs = Math.max(2.2, (d.sunBoost ? r * 0.16 : r * 0.115) * glintPulse);
      ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
      ctx.beginPath();
      ctx.moveTo(gx, gy - gs);
      ctx.quadraticCurveTo(gx, gy, gx + gs, gy);
      ctx.quadraticCurveTo(gx, gy, gx, gy + gs);
      ctx.quadraticCurveTo(gx, gy, gx - gs, gy);
      ctx.quadraticCurveTo(gx, gy, gx, gy - gs);
      ctx.fill();

      // Secondary opposite-rim solar catchlight dot
      ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
      ctx.beginPath();
      ctx.arc(r * 0.50, r * 0.50, Math.max(1.2, r * 0.05), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    // 6. Surface-tension directional glass rim around the complete circle
    const rimGrad = ctx.createLinearGradient(-r, -r, r, r);
    rimGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
    rimGrad.addColorStop(0.36, "rgba(51, 65, 85, 0.28)");
    rimGrad.addColorStop(0.76, "rgba(56, 189, 248, 0.45)");
    rimGrad.addColorStop(1, "rgba(255, 255, 255, 0.96)");
    traceCirclePath(r);
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = d.isMicro ? 0.9 : 1.15;
    ctx.stroke();

    // 7. Skill text cleanly suspended inside the water sphere
    if (!d.isMicro && d.lines && d.lines.length) {
      ctx.font = `700 ${d.fontSize}px 'Inter', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      ctx.lineWidth = 1.9;

      if (d.lines.length === 1) {
        ctx.strokeText(d.lines[0], 0, 0.5);
        ctx.fillStyle = "#0f172a";
        ctx.fillText(d.lines[0], 0, 0.5);
      } else {
        const lineGap = d.fontSize + 2;
        d.lines.forEach((ln, idx) => {
          const ly = (idx - (d.lines.length - 1) / 2) * lineGap;
          ctx.strokeText(ln, 0, ly);
          ctx.fillStyle = "#0f172a";
          ctx.fillText(ln, 0, ly);
        });
      }
    }

    ctx.restore();
  }

  let tick = 0;
  function animateFx() {
    tick += 1;
    ctx.clearRect(0, 0, viewW, viewH);

    // Luminous rainbows (appear first on > 3 clicks!)
    for (let i = activeRainbows.length - 1; i >= 0; i--) {
      const rb = activeRainbows[i];
      rb.life += 1;
      const alive = drawRainbow(rb, tick);
      if (!alive) activeRainbows.splice(i, 1);
    }
    if (fxCanvas.dataset.rainbowActive === "1" && activeRainbows.length === 0) {
      fxCanvas.dataset.rainbowActive = "0";
    }

    // Background glistening rain streaks
    for (let i = rainStreaks.length - 1; i >= 0; i--) {
      const rs = rainStreaks[i];
      rs.x += rs.vx;
      rs.y += rs.vy;
      ctx.save();
      ctx.strokeStyle = `rgba(186, 230, 253, ${rs.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rs.x, rs.y);
      ctx.lineTo(rs.x - rs.vx * 1.4, rs.y - rs.len);
      ctx.stroke();
      ctx.restore();
      if (rs.y > viewH + 50) rainStreaks.splice(i, 1);
    }

    // Gentle side butterflies
    for (const b of butterflies) {
      b.angle += b.speed;
      const cx = b.side * viewW + Math.cos(b.angle) * b.rx;
      const cy = b.baseY * viewH + Math.sin(b.angle * 1.4) * b.ry;
      b.x += (cx - b.x) * 0.04;
      b.y += (cy - b.y) * 0.04;
      drawButterfly(b, tick);
    }

    // Falling 3D sunlight-glistening circular skill droplets
    for (let i = skillDroplets.length - 1; i >= 0; i--) {
      const d = skillDroplets[i];
      d.swayPhase += 0.05;
      d.vy = Math.min(d.maxVy, d.vy + 0.085);
      d.x += d.vx + Math.sin(d.swayPhase) * 0.22;
      d.y += d.vy;
      drawDroplet(d, tick);
      if (d.y - d.r > viewH + 40) skillDroplets.splice(i, 1);
    }

    requestAnimationFrame(animateFx);
  }
  requestAnimationFrame(animateFx);

  // ==================== TRACKING EYES & COORDINATE READOUT (PRANAV) ====================
  const heroCoords = document.getElementById("heroCoords");
  window.addEventListener("pointermove", (e) => {
    if (heroCoords) {
      heroCoords.textContent = `x ${Math.round(e.clientX)} y ${Math.round(e.clientY)} · Studio online`;
    }
    document.querySelectorAll(".eye-socket").forEach((sock) => {
      const pupil = sock.querySelector(".eye-pupil");
      if (!pupil) return;
      const r = sock.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const ang = Math.atan2(e.clientY - cy, e.clientX - cx);
      const maxDist = sock.classList.contains("sm") ? 3 : 4.5;
      pupil.style.transform = `translate(${Math.cos(ang) * maxDist}px, ${Math.sin(ang) * maxDist}px)`;
    });
  });

  // Scroll Progress Ring & Active Section Hint
  const ringFill = document.getElementById("scrollRingFill");
  const navHintText = document.getElementById("navHintText");
  const circumference = 56.55;

  function onScrollUpdate() {
    const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / docH));
    if (ringFill) {
      ringFill.style.strokeDashoffset = (circumference * (1 - pct)).toFixed(2);
    }

    const sections = [
      { id: "heroSection", label: "Hero", nav: null },
      { id: "workSection", label: "Work", nav: "work" },
      { id: "journalSection", label: "Journal", nav: "journal" },
      { id: "skillsSection", label: "Skills", nav: "skills" },
      { id: "contactFooter", label: "Contact", nav: "contact" },
    ];
    let current = sections[0];
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        current = s;
      }
    }
    if (navHintText) navHintText.textContent = current.label;
    document.querySelectorAll(".nav-link").forEach((lnk) => {
      lnk.classList.toggle("active", lnk.getAttribute("data-nav") === current.nav);
    });
  }
  window.addEventListener("scroll", onScrollUpdate, { passive: true });

  // ==================== MERRY CHRISTMAS ENTRANCE & FONT STAMPS ====================
  const entryOverlay = document.getElementById("entryOverlay");
  const entrySwatchBtn = document.getElementById("entrySwatchBtn");
  const stampTargetBox = document.getElementById("stampTargetBox");
  const stampPrint = document.getElementById("stampPrint");
  const stampHint = document.getElementById("stampHint");
  const floatingNav = document.getElementById("floatingNav");
  const xmasSnowLayer = document.getElementById("xmasSnowLayer");
  const xmasFontChoices = document.getElementById("xmasFontChoices");

  if (xmasSnowLayer && xmasSnowLayer.childElementCount === 0) {
    xmasSnowLayer.innerHTML = Array.from({ length: 34 }, (_, idx) => {
      const left = ((idx * 29 + 7) % 98).toFixed(1);
      const size = (2.5 + (idx % 4) * 1.4).toFixed(1);
      const dur = (6 + (idx % 5) * 1.8).toFixed(1);
      const delay = (-(idx * 0.43) % 8).toFixed(2);
      const drift = ((idx % 2 === 0 ? 1 : -1) * (16 + (idx % 4) * 9)).toFixed(0);
      return `<span class="xmas-flake" style="left:${left}%; width:${size}px; height:${size}px; --drift-x:${drift}px; animation-duration:${dur}s; animation-delay:${delay}s;"></span>`;
    }).join("");
  }

  let selectedXmasFont = "script";
  let entryStamped = false;

  function applySelectedXmasFont(fontKey) {
    selectedXmasFont = fontKey || "script";
    const text = selectedXmasFont === "postal" ? "MERRY CHRISTMAS" : "Merry Christmas";
    if (stampTargetBox) {
      stampTargetBox.className = `xmas-stamp-pad font-${selectedXmasFont}`;
      stampTargetBox.classList.remove("is-switching");
      void stampTargetBox.offsetWidth;
      stampTargetBox.classList.add("is-switching");
    }
    if (stampHint) stampHint.textContent = text;
    const wordsEl = stampPrint ? stampPrint.querySelector(".xmas-stamped-words") : null;
    if (wordsEl) wordsEl.textContent = text;

    if (xmasFontChoices) {
      xmasFontChoices.querySelectorAll("[data-xmas-font]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.getAttribute("data-xmas-font") === selectedXmasFont);
      });
    }
  }

  if (xmasFontChoices) {
    xmasFontChoices.querySelectorAll("[data-xmas-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (entryStamped) return;
        applySelectedXmasFont(btn.getAttribute("data-xmas-font"));
      });
    });
  }

  entrySwatchBtn.addEventListener("click", () => {
    if (entryStamped) return;
    entryStamped = true;
    stampHint.classList.add("hidden");
    stampPrint.classList.remove("hidden");
    showToast("Merry Christmas! Welcome to plaksha.cv");

    const r = entrySwatchBtn.getBoundingClientRect();
    spawnSkillBills(r.left + r.width / 2, r.top + r.height / 2, 34);

    setTimeout(() => {
      entryOverlay.classList.add("stamped-exit");
      floatingNav.classList.remove("hidden");
    }, 520);

    setTimeout(() => {
      entryOverlay.classList.add("hidden");
    }, 1120);
  });

  function replayEntry() {
    entryStamped = false;
    stampHint.classList.remove("hidden");
    stampPrint.classList.add("hidden");
    applySelectedXmasFont(selectedXmasFont);
    entryOverlay.classList.remove("hidden", "stamped-exit");
    floatingNav.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("navReplayStamp").addEventListener("click", replayEntry);
  document.getElementById("footerReplayEntry").addEventListener("click", replayEntry);

  // ==================== INTERACTIVE DESK PROPS & DARK ROBOTIC SENSOR BOX ====================
  const deskArena = document.getElementById("deskArena");
  const heroSection = document.getElementById("heroSection");

  function renderDeskProps() {
    deskArena.innerHTML = DATA.deskProps
      .map((p, idx) => {
        const [x, y] = p.posClean || p.posChaos;
        const badge = p.isLetter
          ? `<span class="prop-letter" style="background:${escapeHtml(p.color)}">${escapeHtml(p.emoji)}</span>`
          : `<span class="prop-emoji">${escapeHtml(p.emoji)}</span>`;
        return `
        <button class="desk-prop" type="button" data-prop-idx="${idx}" style="left:${x}%; top:${y}%; transform:translate(-50%,-50%);" title="${escapeHtml(p.note)}">
          ${badge}
          <span class="prop-text">${escapeHtml(p.title)}</span>
        </button>`;
      })
      .join("");

    deskArena.querySelectorAll("[data-prop-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prop = DATA.deskProps[Number(btn.getAttribute("data-prop-idx"))];
        if (!prop) return;
        if (prop.action === "rain") {
          triggerRainButtonEffect(btn);
        } else if (prop.action === "friend") {
          openFriendModal(prop.target);
        } else if (prop.action === "case") {
          openCaseModal(prop.target);
        } else if (prop.action === "journal") {
          document.getElementById("journalSection").scrollIntoView({ behavior: "smooth" });
          const pages = getJournalPages();
          const targetIdx = prop.target
            ? Math.max(0, pages.findIndex((jp) => jp.id === prop.target))
            : prop.id === "figma"
            ? 1
            : 0;
          openJournalSpread(targetIdx);
        } else if (prop.action === "skills") {
          document.getElementById("skillsSection").scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  // Synthesized Mechanical Keyboard Tactile Tick Engine (Web Audio API)
  const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
  let mechAudioCtx = null;
  let mechNoiseBuffer = null;
  let lastTickAt = 0;

  function ensureMechAudio(unlockNow = false) {
    if (!AudioCtxClass) return null;
    if (!mechAudioCtx) {
      try {
        mechAudioCtx = new AudioCtxClass();
        const len = Math.floor(mechAudioCtx.sampleRate * 0.028);
        mechNoiseBuffer = mechAudioCtx.createBuffer(1, len, mechAudioCtx.sampleRate);
        const data = mechNoiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.24));
        }
      } catch {
        mechAudioCtx = null;
        return null;
      }
    }
    if (unlockNow && mechAudioCtx.state === "suspended") {
      mechAudioCtx.resume().catch(() => {});
    }
    return mechAudioCtx;
  }

  function unlockAudioOnce() {
    const ctxRef = ensureMechAudio(true);
    const termBox = document.getElementById("sensorTermBox");
    if (termBox && ctxRef) {
      termBox.dataset.audioState = ctxRef.state;
    }
  }
  window.addEventListener("pointerdown", unlockAudioOnce, { passive: true });
  window.addEventListener("keydown", unlockAudioOnce, { passive: true });

  function playMechTick(seed = 0, level = 1) {
    const nowMs = performance.now();
    if (nowMs - lastTickAt < 26) return false;
    lastTickAt = nowMs;

    const termBox = document.getElementById("sensorTermBox");
    if (termBox) {
      termBox.dataset.tickCount = String((Number(termBox.dataset.tickCount) || 0) + 1);
    }

    const ac = ensureMechAudio(false);
    if (!ac || ac.state !== "running" || !mechNoiseBuffer) return true;

    const t = ac.currentTime;
    try {
      // Layer 1: Crisp mechanical switch leaf actuation click
      const noise = ac.createBufferSource();
      noise.buffer = mechNoiseBuffer;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(2450 + (seed % 7) * 145, t);
      bp.Q.setValueAtTime(3.2, t);
      const clickGain = ac.createGain();
      clickGain.gain.setValueAtTime(0.24 * level, t);
      clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.017);
      noise.connect(bp);
      bp.connect(clickGain);
      clickGain.connect(ac.destination);
      noise.start(t);
      noise.stop(t + 0.022);

      // Layer 2: Tactile keycap housing thock
      const osc = ac.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(350 + (seed % 5) * 28, t);
      osc.frequency.exponentialRampToValueAtTime(92, t + 0.018);
      const thockGain = ac.createGain();
      thockGain.gain.setValueAtTime(0.15 * level, t);
      thockGain.gain.exponentialRampToValueAtTime(0.001, t + 0.022);
      osc.connect(thockGain);
      thockGain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.024);
    } catch {}
    return true;
  }

  function initHeroSensorBox() {
    const termBox = document.getElementById("sensorTermBox");
    const keysHost = document.getElementById("sensorKeys");
    const hudText = document.getElementById("sensorHudText");
    if (!termBox || !keysHost) return;

    const rawLabel = "systems & Web3";
    keysHost.innerHTML = Array.from(rawLabel)
      .map((ch, idx) => `<span class="s-char" data-sensor-idx="${idx}">${ch === " " ? "&nbsp;" : escapeHtml(ch)}</span>`)
      .join("");

    const charEls = Array.from(keysHost.querySelectorAll(".s-char"));
    const clearTimers = new WeakMap();
    let lastCharIdx = -1;
    let lastPingX = -999;

    function pulseChar(idx, relX = 0, relY = 0, gain = 1) {
      const target = charEls[idx];
      if (!target) return;

      charEls.forEach((el, j) => {
        el.classList.toggle("is-near", Math.abs(j - idx) === 1);
      });
      target.classList.add("is-hit");
      const prevTimer = clearTimers.get(target);
      if (prevTimer) clearTimeout(prevTimer);
      clearTimers.set(
        target,
        setTimeout(() => {
          target.classList.remove("is-hit");
          charEls.forEach((el) => {
            if (!el.classList.contains("is-hit")) el.classList.remove("is-near");
          });
        }, 185)
      );

      const glyph = rawLabel[idx] === " " ? "SPC" : rawLabel[idx];
      termBox.dataset.lastKey = glyph;
      if (hudText) {
        hudText.textContent = `SCAN [${glyph.toUpperCase()}] · x${Math.round(relX)} y${Math.round(relY)} · LOCK`;
      }
      playMechTick(idx, gain);
    }

    function setSensingState(active) {
      termBox.classList.toggle("is-sensing", active);
      termBox.dataset.sensorActive = active ? "1" : "0";
      if (heroSection) heroSection.classList.toggle("is-sensor-dark", active);
      if (!active) {
        lastCharIdx = -1;
        lastPingX = -999;
        charEls.forEach((el) => el.classList.remove("is-hit", "is-near"));
        if (hudText) hudText.textContent = "SYS · WEB3";
      }
    }

    termBox.addEventListener("pointerenter", (e) => {
      ensureMechAudio(false);
      setSensingState(true);
      const r = termBox.getBoundingClientRect();
      lastPingX = e.clientX - r.left;
    });

    termBox.addEventListener("pointermove", (e) => {
      const r = termBox.getBoundingClientRect();
      const relX = clampVal(e.clientX - r.left, 0, r.width);
      const relY = clampVal(e.clientY - r.top, 0, r.height);
      termBox.style.setProperty("--sx", `${((relX / Math.max(1, r.width)) * 100).toFixed(1)}%`);
      termBox.style.setProperty("--sy", `${((relY / Math.max(1, r.height)) * 100).toFixed(1)}%`);

      setSensingState(true);

      let matchedIdx = -1;
      for (let i = 0; i < charEls.length; i++) {
        const cr = charEls[i].getBoundingClientRect();
        if (e.clientX >= cr.left && e.clientX <= cr.right) {
          matchedIdx = i;
          break;
        }
      }
      if (matchedIdx < 0) {
        matchedIdx = Math.min(charEls.length - 1, Math.max(0, Math.floor((relX / Math.max(1, r.width)) * charEls.length)));
      }

      if (matchedIdx !== lastCharIdx || Math.abs(relX - lastPingX) >= 18) {
        lastCharIdx = matchedIdx;
        lastPingX = relX;
        pulseChar(matchedIdx, relX, relY, 1);
      }
    });

    termBox.addEventListener("pointerleave", () => {
      setSensingState(false);
    });

    let rippleResetTimer = null;
    function runRippleActuation() {
      unlockAudioOnce();
      if (rippleResetTimer) clearTimeout(rippleResetTimer);
      setSensingState(true);
      const r = termBox.getBoundingClientRect();
      charEls.forEach((_, idx) => {
        setTimeout(() => {
          const pct = (((idx + 0.5) / charEls.length) * 100).toFixed(1);
          termBox.style.setProperty("--sx", `${pct}%`);
          termBox.style.setProperty("--sy", "50%");
          pulseChar(idx, (idx / charEls.length) * r.width, r.height / 2, 1.05);
        }, idx * 32);
      });
      rippleResetTimer = setTimeout(() => {
        if (!termBox.matches(":hover")) setSensingState(false);
      }, charEls.length * 32 + 260);
    }

    termBox.addEventListener("click", runRippleActuation);
    termBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        runRippleActuation();
      }
    });
  }
  initHeroSensorBox();

  // ==================== CASE STUDY & ARCHIVE GRIDS ====================
  function renderMockup(cs) {
    if (cs.previewType === "uiux") {
      return `
        <div class="mockup-frame">
          <div class="mock-row"><strong>FST Client Website</strong><span class="mock-pill">Figma System</span></div>
          <div class="mock-row"><span>Flows -> Wireframes</span><span>High-Fi Handoff</span></div>
          <div class="mock-row"><span>Brand + UI Tokens</span><strong>Sphere3Verse UK</strong></div>
        </div>`;
    }
    if (cs.previewType === "fintech") {
      return `
        <div class="mockup-frame">
          <div class="mock-row"><strong>XRPL Cross-Border</strong><span class="mock-pill">Instant</span></div>
          <div class="mock-row"><span>XRP · ETH · BTC · USDT</span><span>Hooks Active</span></div>
          <div class="mock-row"><span>Merchant Pipeline</span><strong>20+ Qualified</strong></div>
        </div>`;
    }
    if (cs.previewType === "social") {
      return `
        <div class="mockup-frame">
          <div class="mock-row"><strong>Farcaster Frames</strong><span class="mock-pill">WalletConnect</span></div>
          <div class="mock-row"><span>Identity</span><span>Passwordless</span></div>
          <div class="mock-row"><span>Social Graph Match</span><strong>Stateless TS</strong></div>
        </div>`;
    }
    if (cs.previewType === "code") {
      return `
        <div class="mockup-frame">
          <div class="mock-row"><strong>REST API Security</strong><span class="mock-pill">RBAC</span></div>
          <div class="mock-row"><span>Auth Layer</span><span>JWT + bcrypt</span></div>
          <div class="mock-row"><span>SQL Injection Guard</span><strong>MySQL Schema</strong></div>
        </div>`;
    }
    return `
      <div class="mockup-frame">
        <div class="mock-row"><strong>NAT Public Goods</strong><span class="mock-pill">Founder · '23–'24</span></div>
        <div class="mock-row"><span>Design -> Live MVP</span><span>Figma + Web</span></div>
        <div class="mock-row"><span>Program Evaluations</span><strong>+30% Success</strong></div>
      </div>`;
  }

  function bindCaseTriggers(root = document) {
    root.querySelectorAll("[data-open-case]").forEach((el) => {
      if (el.dataset.boundCase) return;
      el.dataset.boundCase = "1";
      const open = () => openCaseModal(el.getAttribute("data-open-case"));
      el.addEventListener("click", open);
      if (el.tagName !== "BUTTON") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      }
    });
  }

  function renderWorkGrid() {
    const caseGrid = document.getElementById("caseGrid");
    caseGrid.innerHTML = DATA.caseStudies
      .map(
        (cs) => `
      <article class="case-card ${escapeHtml(cs.cardTheme)}" data-open-case="${escapeHtml(cs.id)}" tabindex="0" role="button">
        <div class="case-top-row">
          <span class="case-num">${escapeHtml(cs.index)}</span>
          <span class="case-num">${escapeHtml(cs.stats[0].v)}</span>
        </div>
        <h3 class="case-metric-hero">${escapeHtml(cs.metricHero)}</h3>
        <div class="case-title">${escapeHtml(cs.title)}</div>
        <p class="case-org">${escapeHtml(cs.org)}</p>
        <div class="case-visual">${renderMockup(cs)}</div>
        <div class="case-tags">
          ${cs.tags.slice(0, 4).map((t) => `<span class="case-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <span class="case-arrow-btn" aria-hidden="true">&#8599;</span>
      </article>`
      )
      .join("");

    const archiveGrid = document.getElementById("archiveGrid");
    archiveGrid.innerHTML = DATA.archiveHighlights
      .map(
        (item) => `
      <button class="archive-pill-card" type="button" data-open-case="${escapeHtml(item.id)}">
        <div>
          <span class="archive-badge">${escapeHtml(item.badge)}</span>
          <div class="archive-title">${escapeHtml(item.title)}</div>
          <div class="archive-org">${escapeHtml(item.org)}</div>
        </div>
        <span style="font-weight:700; color:#6d28d9;">&#8599;</span>
      </button>`
      )
      .join("");

    bindCaseTriggers(caseGrid);
    bindCaseTriggers(archiveGrid);
  }

  // ==================== IN-PLACE 3D BOUND JOURNAL BOOK & FLIP READER ====================
  const journalClosed = document.getElementById("journalClosed");
  const journalOpen = document.getElementById("journalOpen");
  const jnyFilterTabs = document.getElementById("jnyFilterTabs");
  const jnyPageReadout = document.getElementById("jnyPageReadout");
  const jbookStage = document.getElementById("jbookStage");
  const jbookSpread = document.getElementById("jbookSpread");
  const jbookLeftPage = document.getElementById("jbookLeftPage");
  const jbookRightPage = document.getElementById("jbookRightPage");
  const jbookTurnLeaf = document.getElementById("jbookTurnLeaf");
  const jbookLeafFront = document.getElementById("jbookLeafFront");
  const jbookLeafBack = document.getElementById("jbookLeafBack");
  const jnyRailPrevBtn = document.getElementById("jnyRailPrevBtn");
  const jnyRailNextBtn = document.getElementById("jnyRailNextBtn");

  const jnyPageReader = document.getElementById("jnyPageReader");
  const jnyReaderBackdrop = document.getElementById("jnyReaderBackdrop");
  const jnyReaderSheet = document.getElementById("jnyReaderSheet");
  const jnyReaderHandle = document.getElementById("jnyReaderHandle");
  const jnyReaderScroll = document.getElementById("jnyReaderScroll");
  const jnyReaderPaper = document.getElementById("jnyReaderPaper");
  const jnyReaderToc = document.getElementById("jnyReaderToc");
  const jnyReaderCounter = document.getElementById("jnyReaderCounter");
  const jnyMobileTocPill = document.getElementById("jnyMobileTocPill");
  const jnyMobileTocMenu = document.getElementById("jnyMobileTocMenu");
  const jnyMobileTocLabel = document.getElementById("jnyMobileTocLabel");
  const jnyMobileRingFg = document.getElementById("jnyMobileRingFg");

  let activeBookPos = 0; // Spread index (0..3) on Desktop, single page index (0..6) on Mobile
  let activePageIndex = 0;
  let suppressCardClick = false;
  let readerOpenIndex = 0;
  let readerClosing = false;
  let journalSoundEnabled = false;
  let turnAnimTimer = null;
  let isTurningLeaf = false;

  const THEME_CLASSES = [
    "theme-intro",
    "theme-code",
    "theme-staircase",
    "theme-research",
    "theme-uiux",
    "theme-empathy",
    "theme-keepsake",
  ];

  function getJournalPages() {
    return (DATA.journalWorld && DATA.journalWorld.pages) || [];
  }

  function isBookSpreadMode() {
    return window.innerWidth > 900;
  }

  function getMaxBookPos() {
    const total = getJournalPages().length;
    if (!total) return 0;
    return isBookSpreadMode() ? Math.floor((total - 1) / 2) : total - 1;
  }

  function posForPageIdx(pageIdx) {
    const pages = getJournalPages();
    const clamped = Math.max(0, Math.min(pageIdx, Math.max(0, pages.length - 1)));
    return isBookSpreadMode() ? Math.floor(clamped / 2) : clamped;
  }

  function buildWhiteFairyOverlay(trailD, stars = []) {
    const sparkleMarkup = stars
      .map(
        ([x, y, s, delay]) => `
        <g class="jbook-sparkle" style="--sp-delay:${delay}s; transform-origin:${x}px ${y}px;">
          <path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z" fill="#ffffff" />
          <circle cx="${x + s * 1.35}" cy="${y - s * 0.9}" r="1.4" fill="#ffffff" opacity="0.9" />
          <circle cx="${x - s * 1.25}" cy="${y + s * 1.05}" r="1.1" fill="#f8fafc" opacity="0.85" />
        </g>`
      )
      .join("");

    return `
      <path class="jbook-fairy-aura" d="${trailD}" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.62" />
      <path class="jbook-fairy-trail" d="${trailD}" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
      <path class="jbook-fairy-echo" d="${trailD}" stroke="#f8fafc" stroke-width="1.3" stroke-linecap="round" opacity="0.95" />
      ${sparkleMarkup}`;
  }

  function getPageThemeArt(theme) {
    switch (theme) {
      case "theme-code":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <rect x="292" y="16" width="212" height="118" rx="16" fill="#ffffff" opacity="0.72" />
            <rect x="292" y="16" width="212" height="118" rx="16" stroke="#ffffff" stroke-width="1.5" opacity="0.95" />
            <rect x="18" y="314" width="224" height="128" rx="16" fill="#fafafd" opacity="0.76" />
            <rect x="18" y="314" width="224" height="128" rx="16" stroke="#ffffff" stroke-width="1.5" opacity="0.95" />
            <path d="M0 390 Q180 340 340 388 T520 350 L520 460 L0 460 Z" fill="#ffffff" opacity="0.52" />
            ${buildWhiteFairyOverlay(
              "M28 424 C118 356, 208 408, 304 318 C382 246, 444 134, 492 38",
              [
                [124, 376, 6.5, 0.2],
                [318, 304, 8, 1.1],
                [424, 152, 7, 1.9],
                [482, 52, 9, 0.6],
                [456, 412, 6, 2.3],
              ]
            )}
          </svg>`;
      case "theme-uiux":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M-20 120 Q160 36 330 112 T540 68 L540 0 L-20 0 Z" fill="#ffffff" opacity="0.78" />
            <path d="M-20 382 Q150 318 324 388 T540 332 L540 460 L-20 460 Z" fill="#fcfcff" opacity="0.82" />
            <ellipse cx="430" cy="96" rx="88" ry="62" fill="#ffffff" opacity="0.62" />
            <ellipse cx="86" cy="364" rx="96" ry="56" fill="#fafafd" opacity="0.68" />
            ${buildWhiteFairyOverlay(
              "M18 378 C126 276, 224 416, 336 292 C412 208, 456 124, 504 54",
              [
                [76, 344, 7, 0.4],
                [214, 348, 6, 1.5],
                [348, 276, 8.5, 0.9],
                [454, 108, 7.5, 2.1],
                [486, 404, 5.5, 1.2],
              ]
            )}
          </svg>`;
      case "theme-staircase":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M0 444 L126 444 L126 392 L222 392 L222 340 L318 340 L318 288 L416 288 L416 236 L520 236 L520 460 L0 460 Z" fill="#ffffff" opacity="0.74" />
            <path d="M0 444 H126 V392 H222 V340 H318 V288 H416 V236 H520" stroke="#ffffff" stroke-width="2.2" opacity="0.98" />
            <circle cx="446" cy="96" r="54" fill="#ffffff" opacity="0.65" />
            ${buildWhiteFairyOverlay(
              "M24 422 Q156 396 244 316 T488 74",
              [
                [142, 378, 6.5, 0.3],
                [256, 302, 8, 1.4],
                [372, 198, 7, 0.8],
                [476, 88, 9, 1.9],
                [56, 62, 6, 2.4],
              ]
            )}
          </svg>`;
      case "theme-research":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M0 374 Q90 330 180 372 T360 358 T520 374 L520 460 L0 460 Z" fill="#ffffff" opacity="0.72" />
            <circle cx="436" cy="88" r="68" stroke="#ffffff" stroke-width="1.6" opacity="0.9" />
            <circle cx="436" cy="88" r="42" fill="#ffffff" opacity="0.62" />
            <circle cx="72" cy="92" r="48" fill="#fcfcff" opacity="0.54" />
            ${buildWhiteFairyOverlay(
              "M20 74 Q146 28 242 98 T484 72",
              [
                [64, 62, 6, 0.5],
                [246, 102, 8, 1.3],
                [394, 72, 7.5, 0.2],
                [474, 412, 8.5, 1.8],
                [112, 396, 6.5, 2.2],
              ]
            )}
          </svg>`;
      case "theme-empathy":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <circle cx="412" cy="112" r="88" fill="#ffffff" opacity="0.72" />
            <circle cx="456" cy="148" r="68" fill="#fafafe" opacity="0.76" />
            <circle cx="96" cy="378" r="94" fill="#ffffff" opacity="0.74" />
            ${buildWhiteFairyOverlay(
              "M34 402 C108 326, 214 384, 304 294 C394 204, 418 112, 492 52",
              [
                [84, 368, 7, 0.7],
                [298, 298, 8, 1.6],
                [412, 118, 8.5, 0.3],
                [482, 62, 6.5, 2.0],
                [444, 410, 6, 1.1],
              ]
            )}
          </svg>`;
      case "theme-keepsake":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M24 334 Q260 374 496 334 L496 446 L24 446 Z" fill="#ffffff" opacity="0.78" />
            <path d="M36 342 Q260 380 484 342" stroke="#ffffff" stroke-width="2" opacity="0.98" />
            <circle cx="446" cy="88" r="46" fill="#ffffff" opacity="0.68" />
            ${buildWhiteFairyOverlay(
              "M38 112 Q186 36 286 92 T492 48",
              [
                [52, 102, 7.5, 0.4],
                [278, 92, 6.5, 1.2],
                [448, 88, 9, 0.8],
                [462, 396, 8, 1.7],
                [72, 404, 6.5, 2.3],
              ]
            )}
          </svg>`;
      default:
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M-20 82 Q160 22 330 88 T540 46 L540 0 L-20 0 Z" fill="#ffffff" opacity="0.74" />
            <path d="M-20 402 Q180 342 360 398 T540 356 L540 460 L-20 460 Z" fill="#ffffff" opacity="0.76" />
            <ellipse cx="448" cy="396" rx="82" ry="52" fill="#fafafd" opacity="0.7" />
            ${buildWhiteFairyOverlay(
              "M22 418 C142 346, 232 416, 338 352 C424 300, 444 134, 494 42",
              [
                [44, 64, 7.5, 0.2],
                [188, 42, 6, 1.4],
                [472, 64, 8.5, 0.9],
                [468, 408, 8, 1.8],
                [56, 404, 7, 2.2],
              ]
            )}
          </svg>`;
    }
  }

  function buildIntroMediaHtml(isReader, { isLeafClone = false } = {}) {
    const JW = DATA.journalWorld;
    if (!JW) return "";
    const soundLabel = journalSoundEnabled ? "Sound: On" : "Sound: Off";
    return `
      <div class="jpage-video-box ${isReader ? "is-reader" : ""}">
        ${
          isLeafClone
            ? `<div style="color:#eef2ff; font-family:var(--font-mono); font-size:0.8rem; opacity:0.7;">Turning Flyleaf &#10022;</div>`
            : `<video ${isReader ? "" : 'id="journalVideo" '}class="jpage-video-el" src="${escapeHtml(JW.videoSrc)}" autoplay loop ${journalSoundEnabled ? "" : "muted "}playsinline preload="metadata"></video>`
        }
        <span class="jpage-video-badge">
          <svg viewBox="0 0 44 18" width="16" height="7" fill="none" aria-hidden="true"><rect x="1" y="2" width="16" height="14" rx="4" stroke="currentColor" stroke-width="2.2"/><path d="M17 7 C19.5 5.5 24.5 5.5 27 7" stroke="currentColor" stroke-width="2"/><rect x="27" y="2" width="16" height="14" rx="4" stroke="currentColor" stroke-width="2.2"/></svg>
          Clear Specs · Plaksha
        </span>
        <button class="jpage-mute-btn" type="button" data-video-mute aria-label="Toggle video sound">${soundLabel}</button>
      </div>
      <div class="jpage-ownership ${isReader ? "is-reader" : ""}" ${isReader ? 'id="jnyReaderTitle"' : ""}>${escapeHtml(JW.ownershipLine)}</div>
    `;
  }

  function wireVideoMuteControls(root) {
    if (!root) return;
    root.querySelectorAll("[data-video-mute]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        journalSoundEnabled = !journalSoundEnabled;
        document.querySelectorAll(".jpage-video-el").forEach((vid) => {
          vid.muted = !journalSoundEnabled;
          if (journalSoundEnabled) vid.play().catch(() => {});
        });
        document.querySelectorAll("[data-video-mute]").forEach((b) => {
          b.textContent = journalSoundEnabled ? "Sound: On" : "Sound: Off";
        });
      });
    });
  }

  function renderBookPageHtml(pageIdx, side, { isLeafClone = false, cornerDir = 0 } = {}) {
    const pages = getJournalPages();
    const sideCls = side === "left" ? "is-left-page" : "is-right-page";

    if (pageIdx >= pages.length) {
      return `
        <div class="jbook-page ${sideCls} theme-intro">
          <div class="jny-page-art" aria-hidden="true">${getPageThemeArt("theme-intro")}</div>
          <div class="jbook-page-inner">
            <div class="jny-page-top">
              <span class="jny-page-num">ENDPAPER</span>
              ${cornerDir < 0 ? `<button class="jbook-corner-btn" type="button" data-turn-dir="-1">&larr; Back</button>` : ""}
            </div>
            <div class="jbook-endpaper">
              <div class="jbook-endpaper-crest" aria-hidden="true">&#10022;</div>
              <h3 class="jny-page-headline">Ready for your next product or engineering team.</h3>
              <p class="jny-page-summary">Explore my live Figma files, GitHub builds, or fold the journal closed.</p>
              <div class="jbook-endpaper-links">
                <a class="jny-page-ext-chip" href="https://www.figma.com/@designershefi" target="_blank" rel="noopener noreferrer">Figma &#8599;</a>
                <a class="jny-page-ext-chip" href="https://www.linkedin.com/in/plaksha" target="_blank" rel="noopener noreferrer">LinkedIn &#8599;</a>
                <a class="jny-page-ext-chip" href="https://github.com/plakshaa" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
                <a class="jny-page-ext-chip" href="mailto:learnwithplaksha@gmail.com">Email &#8599;</a>
              </div>
              <button class="jbook-close-btn" type="button" data-close-book>Fold &amp; Close Journal &#10022;</button>
            </div>
          </div>
        </div>`;
    }

    const p = pages[pageIdx];
    const idAttr = isLeafClone ? "" : `id="jny-chapter-${escapeHtml(p.id)}"`;
    const cornerHtml =
      cornerDir > 0
        ? `<button class="jbook-corner-btn" type="button" data-turn-dir="1">Turn &rarr;</button>`
        : cornerDir < 0
        ? `<button class="jbook-corner-btn" type="button" data-turn-dir="-1">&larr; Back</button>`
        : "";

    if (p.hasVideo) {
      return `
        <div ${idAttr} class="jbook-page ${sideCls} is-intro-card ${escapeHtml(p.theme || "theme-intro")}" data-page-idx="${pageIdx}">
          <div class="jny-page-art" aria-hidden="true">${getPageThemeArt(p.theme)}</div>
          <div class="jbook-page-inner is-intro-inner">
            <div class="jny-page-top">
              <span class="jny-page-num">PAGE ${escapeHtml(p.code)}</span>
              <div style="display:flex; align-items:center; gap:6px;">
                <button class="jny-page-open-btn" type="button" data-open-reader="${pageIdx}">Open page &#8599;</button>
                ${cornerHtml}
              </div>
            </div>
            ${buildIntroMediaHtml(false, { isLeafClone })}
          </div>
        </div>`;
    }

    const pointsList = p.points || p.highlights || [];
    const toolsList = p.tools || [];

    return `
      <div ${idAttr} class="jbook-page ${sideCls} ${escapeHtml(p.theme || "theme-intro")}" data-page-idx="${pageIdx}">
        <div class="jny-page-art" aria-hidden="true">${getPageThemeArt(p.theme)}</div>
        <div class="jbook-page-inner">
          <div class="jny-page-top">
            <span class="jny-page-num">PAGE ${escapeHtml(p.code)} · ${escapeHtml(p.label)}</span>
            <span class="jny-page-date">${escapeHtml(p.dateTag || "")}</span>
          </div>

          <div class="jny-page-header-block">
            <div class="jny-page-eyebrow">${escapeHtml(p.org)}</div>
            <h3 class="jny-page-headline">${escapeHtml(p.headline)}</h3>
          </div>

          <div class="jny-sec-block">
            <div class="jny-sec-kicker">EXPERIENCE</div>
            <ul class="jny-page-bullets">
              ${pointsList.slice(0, 2).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>

          ${
            p.learned
              ? `<div class="jny-learned-box">
                  <span class="jny-sec-kicker">WHAT I LEARNED</span>
                  <p>${escapeHtml(p.learned)}</p>
                </div>`
              : ""
          }

          ${
            toolsList.length
              ? `<div class="jny-sec-block">
                  <div class="jny-sec-kicker">TOOLS USED</div>
                  <div class="jny-tools-wrap">
                    ${toolsList.slice(0, 6).map((t) => `<span class="jny-tool-chip">${escapeHtml(t)}</span>`).join("")}
                  </div>
                </div>`
              : ""
          }

          <div class="jny-page-foot">
            <button class="jny-page-open-btn" type="button" data-open-reader="${pageIdx}">Open page &#8599;</button>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              ${(p.links || [])
                .slice(0, 1)
                .map(
                  (lk) =>
                    `<a class="jny-page-ext-chip" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} &#8599;</a>`
                )
                .join("")}
              ${cornerHtml}
            </div>
          </div>
        </div>
      </div>`;
  }

  function wirePageInteractiveTargets(containerEl) {
    if (!containerEl) return;
    wireVideoMuteControls(containerEl);

    containerEl.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", (e) => e.stopPropagation());
    });

    containerEl.querySelectorAll("[data-open-reader]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-open-reader"));
        openJournalPageReader(idx, btn.closest(".jbook-page"));
      });
    });

    containerEl.querySelectorAll("[data-turn-dir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.getAttribute("data-turn-dir"));
        turnBookToPos(activeBookPos + dir);
      });
    });

    containerEl.querySelectorAll("[data-close-book]").forEach((btn) => {
      btn.addEventListener("click", closeJournalSpread);
    });

    containerEl.querySelectorAll(".jbook-page[data-page-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        if (suppressCardClick || isTurningLeaf) return;
        openJournalPageReader(Number(card.getAttribute("data-page-idx")), card);
      });
    });
  }

  function syncActiveBookUi(highlightPageIdx = null) {
    const pages = getJournalPages();
    if (!pages.length) return;
    const spreadMode = isBookSpreadMode();
    const maxPos = getMaxBookPos();
    activeBookPos = Math.max(0, Math.min(activeBookPos, maxPos));

    const leftIdx = spreadMode ? activeBookPos * 2 : activeBookPos;
    const rightIdx = spreadMode ? activeBookPos * 2 + 1 : activeBookPos;
    activePageIndex = highlightPageIdx !== null ? highlightPageIdx : leftIdx;

    if (jnyPageReadout) {
      if (spreadMode) {
        const rightStr = rightIdx < pages.length ? `–${pages[rightIdx].code}` : " + End";
        jnyPageReadout.textContent = `pp. ${pages[leftIdx].code}${rightStr} / 0${pages.length}`;
      } else {
        jnyPageReadout.textContent = `Page ${pages[activeBookPos].code} / 0${pages.length}`;
      }
    }

    if (jnyRailPrevBtn) jnyRailPrevBtn.disabled = activeBookPos <= 0;
    if (jnyRailNextBtn) jnyRailNextBtn.disabled = activeBookPos >= maxPos;

    if (jbookSpread) {
      const leftDepth = spreadMode ? activeBookPos + 1 : Math.min(4, Math.ceil((activeBookPos + 1) / 2));
      const rightDepth = spreadMode ? Math.max(0, maxPos - activeBookPos) : Math.max(0, Math.ceil((maxPos - activeBookPos) / 2));
      jbookSpread.setAttribute("data-left-depth", String(leftDepth));
      jbookSpread.setAttribute("data-right-depth", String(rightDepth));
    }

    document.querySelectorAll(".jny-filter-tab").forEach((tab, tIdx) => {
      const isShown = spreadMode ? tIdx === leftIdx || tIdx === rightIdx : tIdx === activeBookPos;
      tab.classList.toggle("is-active", isShown);
      tab.setAttribute("aria-selected", isShown ? "true" : "false");
    });
  }

  function renderBookSpreadImmediate(pos, highlightPageIdx = null) {
    const pages = getJournalPages();
    if (!pages.length || !jbookRightPage) return;
    const spreadMode = isBookSpreadMode();
    const maxPos = getMaxBookPos();
    activeBookPos = Math.max(0, Math.min(pos, maxPos));

    if (spreadMode) {
      const leftIdx = activeBookPos * 2;
      const rightIdx = leftIdx + 1;
      jbookLeftPage.innerHTML = renderBookPageHtml(leftIdx, "left", {
        cornerDir: activeBookPos > 0 ? -1 : 0,
      });
      jbookRightPage.innerHTML = renderBookPageHtml(rightIdx, "right", {
        cornerDir: activeBookPos < maxPos ? 1 : 0,
      });
      wirePageInteractiveTargets(jbookLeftPage);
      wirePageInteractiveTargets(jbookRightPage);
    } else {
      const pIdx = activeBookPos;
      jbookLeftPage.innerHTML = "";
      jbookRightPage.innerHTML = renderBookPageHtml(pIdx, "right", {
        cornerDir: pIdx < maxPos ? 1 : 0,
      });
      wirePageInteractiveTargets(jbookRightPage);
    }

    const vid = document.getElementById("journalVideo");
    if (vid && journalOpen && !journalOpen.classList.contains("hidden")) {
      vid.play().catch(() => {});
    }
    syncActiveBookUi(highlightPageIdx);
  }

  // ==================== REAL 3D LEAF-TURN MOTION ENGINE ====================
  function clampVal(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function cancelActiveTurn() {
    if (turnAnimTimer) {
      clearTimeout(turnAnimTimer);
      turnAnimTimer = null;
    }
    isTurningLeaf = false;
    if (jbookTurnLeaf) {
      jbookTurnLeaf.classList.add("hidden");
      jbookTurnLeaf.classList.remove("is-animating");
      jbookLeafFront.innerHTML = "";
      jbookLeafBack.innerHTML = "";
    }
  }

  function setupTurnLeaf(fromPos, toPos) {
    const spreadMode = isBookSpreadMode();
    const maxPos = getMaxBookPos();
    const forward = toPos > fromPos;

    if (spreadMode) {
      if (forward) {
        // Right leaf flips across center spine (0 -> -180): front = curRight, back = nextLeft
        jbookLeftPage.innerHTML = renderBookPageHtml(fromPos * 2, "left", { cornerDir: fromPos > 0 ? -1 : 0 });
        jbookRightPage.innerHTML = renderBookPageHtml(toPos * 2 + 1, "right", { cornerDir: toPos < maxPos ? 1 : 0 });
        jbookLeafFront.innerHTML = renderBookPageHtml(fromPos * 2 + 1, "right", { isLeafClone: true });
        jbookLeafBack.innerHTML = renderBookPageHtml(toPos * 2, "left", { isLeafClone: true });
      } else {
        // Left leaf swings back across center spine (-180 -> 0): front = prevRight, back = curLeft
        jbookLeftPage.innerHTML = renderBookPageHtml(toPos * 2, "left", { cornerDir: toPos > 0 ? -1 : 0 });
        jbookRightPage.innerHTML = renderBookPageHtml(fromPos * 2 + 1, "right", { cornerDir: fromPos < maxPos ? 1 : 0 });
        jbookLeafFront.innerHTML = renderBookPageHtml(toPos * 2 + 1, "right", { isLeafClone: true });
        jbookLeafBack.innerHTML = renderBookPageHtml(fromPos * 2, "left", { isLeafClone: true });
      }
      wirePageInteractiveTargets(jbookLeftPage);
      wirePageInteractiveTargets(jbookRightPage);
    } else {
      // Mobile single bound leaf lifts off left stitched spine
      if (forward) {
        jbookRightPage.innerHTML = renderBookPageHtml(toPos, "right", { cornerDir: toPos < maxPos ? 1 : 0 });
        jbookLeafFront.innerHTML = renderBookPageHtml(fromPos, "right", { isLeafClone: true });
        jbookLeafBack.innerHTML = "";
      } else {
        jbookRightPage.innerHTML = renderBookPageHtml(fromPos, "right", { cornerDir: fromPos < maxPos ? 1 : 0 });
        jbookLeafFront.innerHTML = renderBookPageHtml(toPos, "right", { isLeafClone: true });
        jbookLeafBack.innerHTML = "";
      }
      wirePageInteractiveTargets(jbookRightPage);
    }

    jbookTurnLeaf.classList.remove("hidden", "is-animating");
    jbookTurnLeaf.style.opacity = "1";
  }

  function turnBookToPos(targetPos, { animate = true, highlightPageIdx = null } = {}) {
    const maxPos = getMaxBookPos();
    const clamped = Math.max(0, Math.min(targetPos, maxPos));
    if (!animate || clamped === activeBookPos || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cancelActiveTurn();
      renderBookSpreadImmediate(clamped, highlightPageIdx);
      return;
    }

    cancelActiveTurn();
    isTurningLeaf = true;
    const fromPos = activeBookPos;
    const forward = clamped > fromPos;
    const spreadMode = isBookSpreadMode();

    setupTurnLeaf(fromPos, clamped);
    const startDeg = forward ? 0 : spreadMode ? -180 : -118;
    const endDeg = forward ? (spreadMode ? -180 : -118) : 0;

    jbookTurnLeaf.style.setProperty("--turn-deg", `${startDeg}deg`);
    if (!spreadMode && !forward) jbookTurnLeaf.style.opacity = "0.2";
    void jbookTurnLeaf.offsetWidth;

    jbookTurnLeaf.classList.add("is-animating");
    jbookTurnLeaf.style.setProperty("--turn-deg", `${endDeg}deg`);
    if (!spreadMode) {
      jbookTurnLeaf.style.transition = "transform 0.45s cubic-bezier(0.24, 0.82, 0.24, 1), opacity 0.4s ease";
      jbookTurnLeaf.style.opacity = forward ? "0" : "1";
    } else {
      jbookTurnLeaf.style.transition = "";
    }

    activeBookPos = clamped;
    syncActiveBookUi(highlightPageIdx);

    turnAnimTimer = setTimeout(() => {
      turnAnimTimer = null;
      isTurningLeaf = false;
      jbookTurnLeaf.classList.add("hidden");
      jbookTurnLeaf.classList.remove("is-animating");
      jbookTurnLeaf.style.transition = "";
      jbookTurnLeaf.style.opacity = "";
      renderBookSpreadImmediate(clamped, highlightPageIdx);
    }, spreadMode ? 530 : 460);
  }

  function wireBookMotionInteractions() {
    if (!jbookSpread || jbookSpread.dataset.wired) return;
    jbookSpread.dataset.wired = "1";

    // Subtle Desktop 3D tilt following cursor
    if (window.matchMedia("(pointer: fine)").matches) {
      jbookSpread.addEventListener("pointermove", (e) => {
        if (dragActive) return;
        const r = jbookSpread.getBoundingClientRect();
        const nx = clampVal((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
        const ny = clampVal((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
        jbookSpread.style.setProperty("--book-tx", `${(-ny * 3.2).toFixed(2)}deg`);
        jbookSpread.style.setProperty("--book-ty", `${(nx * 4.0).toFixed(2)}deg`);
      });
      jbookSpread.addEventListener("pointerleave", () => {
        jbookSpread.style.setProperty("--book-tx", "0deg");
        jbookSpread.style.setProperty("--book-ty", "0deg");
      });
    }

    // Trackpad horizontal wheel flips smoothly
    let lastWheelTurn = 0;
    jbookSpread.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
        const maxPos = getMaxBookPos();
        const dir = e.deltaX > 0 ? 1 : -1;
        const nextPos = activeBookPos + dir;
        if (nextPos >= 0 && nextPos <= maxPos) {
          e.preventDefault();
          const now = performance.now();
          if (now - lastWheelTurn > 420 && !isTurningLeaf) {
            lastWheelTurn = now;
            turnBookToPos(nextPos);
          }
        }
      },
      { passive: false }
    );

    // Interactive Pointer Drag Leaf Peeling across the Open Book
    let dragActive = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragAxisLocked = null;
    let dragDir = 0;
    let dragTargetPos = 0;
    let dragProgress = 0;
    let lastMoveX = 0;
    let lastMoveT = 0;
    let dragVx = 0;

    jbookSpread.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (e.target.closest("a, button, video")) return;
      if (isTurningLeaf) return;
      dragActive = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastMoveX = e.clientX;
      lastMoveT = performance.now();
      dragVx = 0;
      dragAxisLocked = null;
      dragDir = 0;
      dragProgress = 0;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragActive) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;

      if (!dragAxisLocked) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.1) {
          dragActive = false;
          return;
        }
        const desiredDir = dx < 0 ? 1 : -1;
        const maxPos = getMaxBookPos();
        const nextPos = activeBookPos + desiredDir;
        if (nextPos < 0 || nextPos > maxPos) {
          dragActive = false;
          return;
        }
        dragAxisLocked = "x";
        dragDir = desiredDir;
        dragTargetPos = nextPos;
        suppressCardClick = true;
        jbookSpread.classList.add("is-dragging");
        setupTurnLeaf(activeBookPos, dragTargetPos);
      }

      const now = performance.now();
      const dt = Math.max(8, now - lastMoveT);
      dragVx = (e.clientX - lastMoveX) / dt;
      lastMoveX = e.clientX;
      lastMoveT = now;

      const spreadMode = isBookSpreadMode();
      const span = Math.max(jbookSpread.clientWidth * (spreadMode ? 0.42 : 0.65), 140);
      dragProgress = clampVal((dragDir > 0 ? -dx : dx) / span, 0, 1);

      if (spreadMode) {
        const deg = dragDir > 0 ? -180 * dragProgress : -180 + 180 * dragProgress;
        jbookTurnLeaf.style.setProperty("--turn-deg", `${deg.toFixed(1)}deg`);
      } else {
        const maxDeg = -118;
        const deg = dragDir > 0 ? maxDeg * dragProgress : maxDeg + -maxDeg * dragProgress;
        jbookTurnLeaf.style.setProperty("--turn-deg", `${deg.toFixed(1)}deg`);
        jbookTurnLeaf.style.opacity = dragDir > 0 ? `${clampVal(1 - dragProgress * 0.85, 0.15, 1)}` : `${clampVal(0.2 + dragProgress * 0.8, 0.2, 1)}`;
      }
    });

    window.addEventListener("pointerup", () => {
      if (!dragActive) return;
      dragActive = false;
      jbookSpread.classList.remove("is-dragging");

      if (dragAxisLocked !== "x") {
        dragAxisLocked = null;
        return;
      }
      dragAxisLocked = null;

      const spreadMode = isBookSpreadMode();
      const flickPass = dragDir > 0 ? dragVx < -0.35 : dragVx > 0.35;
      const commitTurn = dragProgress > 0.26 || flickPass;
      isTurningLeaf = true;

      const endDeg = commitTurn
        ? dragDir > 0
          ? spreadMode ? -180 : -118
          : 0
        : dragDir > 0
        ? 0
        : spreadMode ? -180 : -118;

      jbookTurnLeaf.classList.add("is-animating");
      jbookTurnLeaf.style.setProperty("--turn-deg", `${endDeg}deg`);
      if (!spreadMode) {
        jbookTurnLeaf.style.transition = "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease";
        jbookTurnLeaf.style.opacity = commitTurn ? (dragDir > 0 ? "0" : "1") : (dragDir > 0 ? "1" : "0");
      }

      const finalPos = commitTurn ? dragTargetPos : activeBookPos;
      if (commitTurn) {
        activeBookPos = finalPos;
        syncActiveBookUi();
      }

      turnAnimTimer = setTimeout(() => {
        turnAnimTimer = null;
        isTurningLeaf = false;
        jbookTurnLeaf.classList.add("hidden");
        jbookTurnLeaf.classList.remove("is-animating");
        jbookTurnLeaf.style.transition = "";
        jbookTurnLeaf.style.opacity = "";
        renderBookSpreadImmediate(finalPos);
      }, 360);

      setTimeout(() => {
        suppressCardClick = false;
      }, 120);
    });
  }

  // ==================== FLIP CARD-TO-PAGE READER + RUBBER-BAND DISMISS ====================
  function renderReaderPageContent(pageIdx, { animateSwap = false } = {}) {
    const pages = getJournalPages();
    const p = pages[pageIdx];
    if (!p) return;
    readerOpenIndex = pageIdx;
    jnyReaderCounter.textContent = `p. ${p.code} / 0${pages.length}`;
    document.getElementById("jnyReaderPrevBtn").disabled = pageIdx === 0;
    document.getElementById("jnyReaderNextBtn").disabled = pageIdx === pages.length - 1;

    THEME_CLASSES.forEach((cls) => jnyReaderPaper.classList.remove(cls));
    jnyReaderPaper.classList.add(p.theme || "theme-intro");

    const secs = p.hasVideo
      ? [{ id: "r-sec-01", num: "01", label: "Property of Plaksha" }]
      : [
          { id: "r-sec-01", num: "01", label: "Role & Takeaway" },
          { id: "r-sec-02", num: "02", label: "Experience" },
          { id: "r-sec-03", num: "03", label: p.isVault ? "Credentials" : "Learned & Tools" },
          { id: "r-sec-04", num: "04", label: "Links" },
        ];

    jnyReaderToc.innerHTML = secs
      .map(
        (s, idx) =>
          `<button class="jny-toc-btn ${idx === 0 ? "is-active" : ""}" type="button" data-toc-target="${s.id}"><span>${s.num}</span> ${s.label}</button>`
      )
      .join("");

    jnyMobileTocMenu.innerHTML = secs
      .map(
        (s, idx) =>
          `<button class="jny-mobile-toc-opt ${idx === 0 ? "is-active" : ""}" type="button" data-toc-target="${s.id}"><span>${s.num}</span> ${s.label}</button>`
      )
      .join("");
    jnyMobileTocLabel.textContent = `${secs[0].num} · ${secs[0].label}`;
    updateMobileRing(0);

    const pointsList = p.points || p.highlights || [];
    const toolsList = p.tools || [];

    const vaultExtras = p.isVault
      ? `<div class="jny-reader-vault-grid">
          ${(DATA.journalLinks || [])
            .map(
              (lk) => `
            <a class="jny-reader-link-row" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
              <div><span class="jny-vault-badge">${escapeHtml(lk.badge)}</span> <strong>${escapeHtml(lk.title)}</strong><div class="jny-reader-link-meta">${escapeHtml(lk.meta)}</div></div>
              <span>&#8599;</span>
            </a>`
            )
            .join("")}
        </div>
        <div id="r-sec-03" data-reader-sec="2" class="jny-r-block">
          <div class="jny-r-sec-label">03 · VERIFIED CREDENTIALS</div>
          <div class="jny-reader-vault-grid">
            ${DATA.certifications
              .map((c) =>
                c.url
                  ? `<a class="jny-reader-link-row" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer"><div><strong>${escapeHtml(c.title)}</strong><div class="jny-reader-link-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.tag)}</div></div><span>&#8599;</span></a>`
                  : `<div class="jny-reader-link-row static"><div><strong>${escapeHtml(c.title)}</strong><div class="jny-reader-link-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.tag)}</div></div></div>`
              )
              .join("")}
          </div>
        </div>`
      : `<div id="r-sec-03" data-reader-sec="2" class="jny-r-block">
          <div class="jny-r-sec-label">03 · WHAT I LEARNED &amp; TOOLS</div>
          ${
            p.learned
              ? `<div class="jny-learned-box is-reader">
                  <span class="jny-sec-kicker">KEY LEARNING</span>
                  <p>${escapeHtml(p.learned)}</p>
                </div>`
              : ""
          }
          ${
            toolsList.length
              ? `<div class="jny-tools-wrap is-reader" style="margin-bottom:${p.processSteps ? "14px" : "0"};">
                  ${toolsList.map((t) => `<span class="jny-tool-chip">${escapeHtml(t)}</span>`).join("")}
                </div>`
              : ""
          }
          ${
            p.processSteps
              ? `<div class="jny-r-process">
                  ${p.processSteps
                    .map(
                      (ps) => `
                    <div class="jny-r-step">
                      <span class="jny-r-step-n">${escapeHtml(ps.n)}</span>
                      <strong>${escapeHtml(ps.title)}</strong>
                      <p>${escapeHtml(ps.desc)}</p>
                    </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>`;

    jnyReaderPaper.innerHTML = p.hasVideo
      ? `
      <div class="jny-page-art" aria-hidden="true">${getPageThemeArt(p.theme)}</div>
      <div id="r-sec-01" data-reader-sec="0" class="jny-r-block jny-r-hero is-intro-reader">
        <div class="jny-r-paper-top">
          <span class="jny-r-page-tag">PAGE ${escapeHtml(p.code)}</span>
        </div>
        ${buildIntroMediaHtml(true)}
      </div>`
      : `
      <div class="jny-page-art" aria-hidden="true">${getPageThemeArt(p.theme)}</div>
      <div id="r-sec-01" data-reader-sec="0" class="jny-r-block jny-r-hero">
        <div class="jny-r-paper-top">
          <span class="jny-r-page-tag">PAGE ${escapeHtml(p.code)} · ${escapeHtml(p.label.toUpperCase())}</span>
          <span class="jny-r-period">${escapeHtml(p.dateTag || "")}</span>
        </div>
        <h2 id="jnyReaderTitle" class="jny-r-title">${escapeHtml(p.headline)}</h2>
        <div class="jny-r-org">${escapeHtml(p.org)}</div>
      </div>

      <div id="r-sec-02" data-reader-sec="1" class="jny-r-block">
        <div class="jny-r-sec-label">02 · EXPERIENCE</div>
        <ul class="jny-r-bullets">
          ${pointsList.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      ${vaultExtras}

      <div id="r-sec-04" data-reader-sec="3" class="jny-r-block jny-r-footer-block">
        <div class="jny-r-sec-label">04 · EXPLORE ARTIFACTS &amp; LINKS</div>
        <div class="jny-r-actions">
          ${(p.links || [])
            .map(
              (lk) =>
                `<a class="${lk.primary ? "jny-r-primary-btn" : "jny-r-soft-btn"}" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} &#8599;</a>`
            )
            .join("")}
          ${
            p.modalId
              ? `<button class="jny-r-soft-btn" type="button" data-open-case="${escapeHtml(p.modalId)}">Full Tags &amp; Summary &#8599;</button>`
              : ""
          }
        </div>
      </div>`;

    if (jnyReaderPaper._swapTimer) {
      clearTimeout(jnyReaderPaper._swapTimer);
      jnyReaderPaper._swapTimer = null;
    }
    if (animateSwap) {
      jnyReaderPaper.classList.remove("is-swapping");
      void jnyReaderPaper.offsetWidth;
      jnyReaderPaper.classList.add("is-swapping");
      jnyReaderPaper._swapTimer = setTimeout(() => {
        jnyReaderPaper.classList.remove("is-swapping");
        jnyReaderPaper._swapTimer = null;
      }, 220);
    } else {
      jnyReaderPaper.classList.remove("is-swapping");
    }

    wireVideoMuteControls(jnyReaderPaper);
    document.querySelectorAll("#jnyReaderToc [data-toc-target], #jnyMobileTocMenu [data-toc-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-toc-target"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        jnyMobileTocMenu.classList.add("hidden");
      });
    });

    bindCaseTriggers(jnyReaderPaper);
    jnyReaderScroll.scrollTop = 0;
  }

  function updateMobileRing(progress) {
    if (!jnyMobileRingFg) return;
    const r = 12;
    const circ = 2 * Math.PI * r;
    jnyMobileRingFg.style.strokeDasharray = `${circ}`;
    jnyMobileRingFg.style.strokeDashoffset = `${circ * (1 - clampVal(progress, 0, 1))}`;
  }

  function openJournalPageReader(pageIdx, sourceCardEl = null) {
    if (!jnyPageReader || readerClosing) return;
    renderReaderPageContent(pageIdx);
    const originEl = sourceCardEl || document.querySelector(`.jbook-page[data-page-idx="${pageIdx}"]`);
    const fromRect = originEl ? originEl.getBoundingClientRect() : null;

    jnyPageReader.classList.remove("hidden");
    jnyReaderBackdrop.style.opacity = "0";
    jnyReaderSheet.style.transition = "none";
    jnyReaderSheet.style.transform = "none";

    const toRect = jnyReaderSheet.getBoundingClientRect();
    if (fromRect && toRect.width > 0 && toRect.height > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const dx = fromRect.left - toRect.left;
      const dy = fromRect.top - toRect.top;
      const sx = clampVal(fromRect.width / toRect.width, 0.25, 1);
      const sy = clampVal(fromRect.height / toRect.height, 0.25, 1);
      jnyReaderSheet.style.transformOrigin = "top left";
      jnyReaderSheet.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      jnyReaderSheet.style.borderRadius = "26px";
    }

    void jnyReaderSheet.offsetWidth;
    jnyReaderBackdrop.style.transition = "opacity 0.28s ease";
    jnyReaderBackdrop.style.opacity = "1";
    jnyReaderSheet.style.transition = "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.36s ease";
    jnyReaderSheet.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
    jnyReaderSheet.style.borderRadius = "";
    jnyPageReader.classList.add("is-open");
  }

  function closeJournalPageReader() {
    if (!jnyPageReader || jnyPageReader.classList.contains("hidden") || readerClosing) return;
    readerClosing = true;
    jnyMobileTocMenu.classList.add("hidden");

    const targetCard = document.querySelector(`.jbook-page[data-page-idx="${readerOpenIndex}"]`);
    const destRect = targetCard ? targetCard.getBoundingClientRect() : null;
    const curRect = jnyReaderSheet.getBoundingClientRect();

    jnyReaderBackdrop.style.transition = "opacity 0.26s cubic-bezier(0.4, 0, 0.2, 1)";
    jnyReaderBackdrop.style.opacity = "0";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (destRect && curRect.width > 0 && destRect.width > 0 && !reduced) {
      const dx = destRect.left - curRect.left;
      const dy = destRect.top - curRect.top;
      const sx = clampVal(destRect.width / curRect.width, 0.25, 1);
      const sy = clampVal(destRect.height / curRect.height, 0.25, 1);
      jnyReaderSheet.style.transformOrigin = "top left";
      jnyReaderSheet.style.transition = "transform 0.30s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.28s ease, border-radius 0.30s ease";
      jnyReaderSheet.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      jnyReaderSheet.style.opacity = "0";
      jnyReaderSheet.style.borderRadius = "24px";
    }

    setTimeout(() => {
      jnyPageReader.classList.add("hidden");
      jnyPageReader.classList.remove("is-open");
      jnyReaderSheet.style.transition = "none";
      jnyReaderSheet.style.transform = "none";
      jnyReaderSheet.style.opacity = "";
      readerClosing = false;
    }, reduced ? 20 : 310);
  }

  function wireReaderDragAndScroll() {
    if (!jnyReaderScroll || jnyReaderScroll.dataset.wired) return;
    jnyReaderScroll.dataset.wired = "1";

    jnyReaderScroll.addEventListener("scroll", () => {
      const max = Math.max(1, jnyReaderScroll.scrollHeight - jnyReaderScroll.clientHeight);
      updateMobileRing(jnyReaderScroll.scrollTop / max);

      const sections = Array.from(jnyReaderPaper.querySelectorAll("[data-reader-sec]"));
      const curTop = jnyReaderScroll.getBoundingClientRect().top + 80;
      let activeSec = 0;
      sections.forEach((sec, idx) => {
        if (sec.getBoundingClientRect().top <= curTop) activeSec = idx;
      });
      const tocBtns = document.querySelectorAll("#jnyReaderToc .jny-toc-btn");
      const mOpts = document.querySelectorAll("#jnyMobileTocMenu .jny-mobile-toc-opt");
      tocBtns.forEach((b, idx) => b.classList.toggle("is-active", idx === activeSec));
      mOpts.forEach((b, idx) => b.classList.toggle("is-active", idx === activeSec));
      if (tocBtns[activeSec]) {
        const text = tocBtns[activeSec].textContent.trim().replace(/^(\d+)\s+/, "$1 · ");
        jnyMobileTocLabel.textContent = text;
      }
    });

    let pullStartY = 0;
    let pullStartTime = 0;
    let pullDy = 0;
    let pulling = false;

    function startPull(e, fromHandle) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (!fromHandle && jnyReaderScroll.scrollTop > 2) return;
      pulling = true;
      pullStartY = e.clientY;
      pullStartTime = performance.now();
      pullDy = 0;
      jnyReaderSheet.style.transition = "none";
    }

    function movePull(e) {
      if (!pulling) return;
      const rawDy = e.clientY - pullStartY;
      if (rawDy <= 0) {
        pullDy = 0;
        jnyReaderSheet.style.transform = "translate3d(0, 0, 0)";
        return;
      }
      pullDy = rawDy;
      const elasticY = rawDy * 0.18;
      jnyReaderSheet.style.transform = `translate3d(0, ${elasticY.toFixed(1)}px, 0)`;
      jnyReaderBackdrop.style.opacity = `${clampVal(1 - rawDy / 650, 0.35, 1)}`;
    }

    function endPull() {
      if (!pulling) return;
      pulling = false;
      const dt = Math.max(16, performance.now() - pullStartTime);
      const velY = (pullDy / dt) * 1000;
      if (pullDy > 110 || (pullDy > 40 && velY > 280)) {
        closeJournalPageReader();
      } else {
        jnyReaderSheet.style.transition = "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)";
        jnyReaderSheet.style.transform = "translate3d(0, 0, 0)";
        jnyReaderBackdrop.style.transition = "opacity 0.25s ease";
        jnyReaderBackdrop.style.opacity = "1";
      }
      pullDy = 0;
    }

    jnyReaderHandle.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      startPull(e, true);
    });
    window.addEventListener("pointermove", movePull);
    window.addEventListener("pointerup", endPull);

    jnyMobileTocPill.addEventListener("click", () => {
      jnyMobileTocMenu.classList.toggle("hidden");
    });
    document.getElementById("jnyReaderBackBtn").addEventListener("click", closeJournalPageReader);
    jnyReaderBackdrop.addEventListener("click", closeJournalPageReader);
    document.getElementById("jnyReaderPrevBtn").addEventListener("click", () => {
      const next = Math.max(0, readerOpenIndex - 1);
      renderReaderPageContent(next, { animateSwap: true });
      turnBookToPos(posForPageIdx(next), { animate: false, highlightPageIdx: next });
    });
    document.getElementById("jnyReaderNextBtn").addEventListener("click", () => {
      const total = getJournalPages().length;
      const next = Math.min(total - 1, readerOpenIndex + 1);
      renderReaderPageContent(next, { animateSwap: true });
      turnBookToPos(posForPageIdx(next), { animate: false, highlightPageIdx: next });
    });
  }

  function openJournalSpread(startPageIdx = 0) {
    if (!journalOpen || !journalClosed) return;
    cancelActiveTurn();
    jbookSpread.classList.remove("is-closing");
    journalClosed.classList.add("hidden");
    journalOpen.classList.remove("hidden");
    renderBookSpreadImmediate(posForPageIdx(startPageIdx), startPageIdx);
  }

  function closeJournalSpread() {
    if (!journalOpen || !journalClosed || jbookSpread.classList.contains("is-closing")) return;
    if (!jnyPageReader.classList.contains("hidden")) closeJournalPageReader();
    cancelActiveTurn();
    const vid = document.getElementById("journalVideo");
    if (vid) vid.pause();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      journalOpen.classList.add("hidden");
      journalClosed.classList.remove("hidden");
      return;
    }
    jbookSpread.classList.add("is-closing");
    setTimeout(() => {
      jbookSpread.classList.remove("is-closing");
      journalOpen.classList.add("hidden");
      journalClosed.classList.remove("hidden");
    }, 280);
  }

  document.getElementById("openJournalBtn").addEventListener("click", () => openJournalSpread(0));
  document.getElementById("closeJournalBtn").addEventListener("click", closeJournalSpread);
  jnyRailPrevBtn.addEventListener("click", () => {
    turnBookToPos(activeBookPos - 1);
  });
  jnyRailNextBtn.addEventListener("click", () => {
    turnBookToPos(activeBookPos + 1);
  });

  function renderJournalContents() {
    const pages = getJournalPages();
    if (!pages.length) return;

    jnyFilterTabs.innerHTML = pages
      .map(
        (s, idx) =>
          `<button class="jny-filter-tab" type="button" role="tab" data-jny-page-tab="${idx}" aria-selected="false">${escapeHtml(s.code)} · ${escapeHtml(s.label)}</button>`
      )
      .join("");

    jnyFilterTabs.querySelectorAll("[data-jny-page-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pageIdx = Number(btn.getAttribute("data-jny-page-tab"));
        turnBookToPos(posForPageIdx(pageIdx), { highlightPageIdx: pageIdx });
      });
    });

    wireBookMotionInteractions();
    wireReaderDragAndScroll();
    renderBookSpreadImmediate(0, 0);
  }

  // ==================== COMPLETE SKILLS MATRIX ====================
  function renderSkillsMatrix() {
    const grid = document.getElementById("skillsMatrixGrid");
    grid.innerHTML = DATA.skillGroups
      .map(
        (g) => `
      <div class="skill-cat-card" style="--cat-accent:${escapeHtml(g.accent)}">
        <div class="skill-cat-head">
          <h3 class="skill-cat-title">${escapeHtml(g.group)}</h3>
          <span class="skill-cat-count">${g.items.length} skills</span>
        </div>
        <div class="skill-pills-wrap">
          ${g.items
            .map((sk) => `<button class="skill-chip-btn" type="button" data-skill-bill="${escapeHtml(sk)}">${escapeHtml(sk)}</button>`)
            .join("")}
        </div>
      </div>`
      )
      .join("");

    grid.querySelectorAll("[data-skill-bill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sk = btn.getAttribute("data-skill-bill");
        const r = btn.getBoundingClientRect();
        spawnSkillBills(r.left + r.width / 2, r.top, 12, sk);
        showToast(`${sk} sunlit droplet falling!`);
      });
    });
  }

  // ==================== MODALS (CASE STUDY & FRIEND CHAT) ====================
  const detailModal = document.getElementById("detailModal");
  const modalBody = document.getElementById("modalBody");

  function openCaseModal(id) {
    const item = [...DATA.caseStudies, ...DATA.archiveHighlights, ...(DATA.journalCaseDetails || [])].find((x) => x.id === id);
    if (!item) return;

    modalBody.innerHTML = `
      <div class="modal-top">
        <div>
          <span class="section-eyebrow" style="margin-bottom:4px;">${escapeHtml(item.index || item.badge)}</span>
          <h2 class="case-title" id="modalTitle" style="font-size:1.45rem;">${escapeHtml(item.title)}</h2>
          <p class="case-org" style="margin-bottom:0;">${escapeHtml(item.org)}</p>
        </div>
        <button class="modal-close" id="closeModalBtn" type="button">&times;</button>
      </div>

      <div class="modal-stats">
        ${item.stats
          .map((s) => `<div class="modal-stat-cell"><span class="modal-stat-val">${escapeHtml(s.v)}</span><span class="modal-stat-key">${escapeHtml(s.k)}</span></div>`)
          .join("")}
      </div>

      ${
        item.processSteps && item.processSteps.length
          ? `<div class="jny-r-process" style="margin-bottom:14px;">
              ${item.processSteps
                .map(
                  (ps) => `
                <div class="jny-r-step">
                  <span class="jny-r-step-n">${escapeHtml(ps.n)}</span>
                  <strong>${escapeHtml(ps.title)}</strong>
                  <p>${escapeHtml(ps.desc)}</p>
                </div>`
                )
                .join("")}
            </div>`
          : ""
      }

      <p style="margin:0 0 10px; color:var(--ink-secondary); font-size:0.95rem;">${escapeHtml(item.summary)}</p>
      <ul class="modal-highlights">
        ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <div class="skill-pills-wrap" style="margin-bottom:18px;">
        ${item.tags.map((t) => `<button class="skill-chip-btn" type="button" data-m-skill="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join("")}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid var(--border-hairline); padding-top:14px;">
        <button id="mTossBtn" class="btn-soft-pill" type="button">&#128167; Rain Skill Droplets</button>
        ${item.link ? `<a class="btn-primary-pill" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.linkLabel || "View on GitHub")} &#8599;</a>` : ""}
      </div>`;

    document.getElementById("closeModalBtn").onclick = () => detailModal.classList.add("hidden");
    document.getElementById("mTossBtn").onclick = (e) => {
      triggerRainButtonEffect(e.currentTarget, item.tags && item.tags.length ? item.tags : null);
    };
    modalBody.querySelectorAll("[data-m-skill]").forEach((b) =>
      b.addEventListener("click", () => {
        const sk = b.getAttribute("data-m-skill");
        const r = b.getBoundingClientRect();
        spawnSkillBills(r.left + r.width / 2, r.top, 12, sk, { fullSky: true });
        showToast(`${sk} sunlit droplets falling!`);
      })
    );
    detailModal.classList.remove("hidden");
  }

  function openFriendModal(friendId) {
    const f = DATA.friends[friendId];
    if (!f) return;

    modalBody.innerHTML = `
      <div class="modal-top">
        <div style="display:flex; align-items:center; gap:12px;">
          <span class="prop-letter" style="width:44px; height:44px; font-size:1.2rem; background:${escapeHtml(f.color)}">${escapeHtml(f.glyph)}</span>
          <div>
            <h2 class="case-title" id="modalTitle" style="font-size:1.35rem;">${escapeHtml(f.name)}</h2>
            <p class="case-org" style="margin:0;">${escapeHtml(f.handle)}</p>
          </div>
        </div>
        <button class="modal-close" id="closeModalBtn" type="button">&times;</button>
      </div>
      <div class="sticky-note" style="transform:none; background:#f8f5ff; border:1px solid #e2d8fc; margin:12px 0 18px;">
        <p style="margin:0; color:#2d1b4e; font-size:0.96rem;">"${escapeHtml(f.greeting)}"</p>
      </div>
      <div style="display:flex; justify-content:flex-end;">
        <button id="fActionGo" class="btn-primary-pill" type="button">${escapeHtml(f.cta)} &#8599;</button>
      </div>`;

    document.getElementById("closeModalBtn").onclick = () => detailModal.classList.add("hidden");
    document.getElementById("fActionGo").onclick = () => {
      if (f.copy) {
        navigator.clipboard?.writeText(f.copy).catch(() => {});
        showToast(`Copied ${f.copy}`);
      }
      if (f.url && !f.url.startsWith("mailto:")) {
        window.open(f.url, "_blank", "noopener,noreferrer");
      } else if (f.url) {
        window.location.href = f.url;
      }
    };
    detailModal.classList.remove("hidden");
  }

  document.getElementById("modalBackdrop").addEventListener("click", () => detailModal.classList.add("hidden"));
  window.addEventListener("resize", () => {
    if (journalOpen && !journalOpen.classList.contains("hidden")) {
      cancelActiveTurn();
      renderBookSpreadImmediate(posForPageIdx(activePageIndex), activePageIndex);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!detailModal.classList.contains("hidden")) {
      detailModal.classList.add("hidden");
    } else if (!jnyPageReader.classList.contains("hidden")) {
      closeJournalPageReader();
    } else if (journalOpen && !journalOpen.classList.contains("hidden")) {
      closeJournalSpread();
    }
  });

  // ==================== GLOBAL BUTTONS ====================
  document.getElementById("navTossBillsBtn").addEventListener("click", (e) => {
    triggerRainButtonEffect(e.currentTarget);
  });

  document.getElementById("skillsRainAllBtn").addEventListener("click", (e) => {
    triggerRainButtonEffect(e.currentTarget);
  });

  document.getElementById("footerCopyEmail").addEventListener("click", () => {
    navigator.clipboard?.writeText(DATA.email).catch(() => {});
    showToast(`Copied ${DATA.email}`);
    window.location.href = `mailto:${DATA.email}`;
  });

  // ==================== INIT ====================
  renderDeskProps();
  renderWorkGrid();
  renderJournalContents();
  renderSkillsMatrix();
  onScrollUpdate();
})();
