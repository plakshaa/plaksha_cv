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
    const txt = `Jammu · ${timeStr}`;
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

  function compactSkillText(label) {
    const s = String(label || "").trim();
    if (s.length <= 20) return s;
    const parenIdx = s.indexOf(" (");
    if (parenIdx > 3) return s.slice(0, parenIdx);
    return `${s.slice(0, 18)}…`;
  }

  function buildDropletPool(skillLabel = null) {
    if (skillLabel) {
      let tint = "#38bdf8";
      for (const g of DATA.skillGroups || []) {
        if (g.items.some((it) => it.toLowerCase() === skillLabel.toLowerCase())) {
          tint = g.accent;
          break;
        }
      }
      return [{ label: compactSkillText(skillLabel), tint }];
    }

    const list = [];
    const seen = new Set();
    for (const g of DATA.skillGroups || []) {
      for (const item of g.items || []) {
        const text = compactSkillText(item);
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

    ctx.save();
    ctx.font = "700 10.5px 'Inter', sans-serif";

    for (let i = 0; i < total; i++) {
      const sk = ordered[i % ordered.length];
      const textW = ctx.measureText(sk.label).width;
      const rx = Math.max(25, Math.min(72, textW * 0.56 + 16));
      const botR = Math.max(22, rx * 0.84);
      const topH = rx * 1.28 + 10;

      const slotX = minX + ((i + 0.5) / total) * spanX + (Math.random() - 0.5) * 65;
      const clampedX = Math.max(rx + 12, Math.min(viewW - rx - 12, slotX));
      const startY = -topH - 20 - Math.random() * (viewH * 0.52) - (i / total) * 240;

      skillDroplets.push({
        x: clampedX,
        y: startY,
        vx: -0.25 + (Math.random() - 0.5) * 0.45,
        vy: 3.4 + Math.random() * 2.6,
        maxVy: 6.4 + Math.random() * 3.0,
        rx,
        botR,
        topH,
        swayPhase: Math.random() * Math.PI * 2,
        shimmer: Math.random() * Math.PI * 2,
        sunBoost: Boolean(options.sunBoost),
        label: sk.label,
        tint: sk.tint,
      });
    }

    for (let j = 0; j < Math.round(total * 0.9); j++) {
      rainStreaks.push({
        x: Math.random() * viewW,
        y: -40 - Math.random() * (viewH * 0.7),
        len: 14 + Math.random() * 22,
        vy: 11 + Math.random() * 7,
        vx: -0.9,
        alpha: 0.25 + Math.random() * 0.35,
      });
    }
    ctx.restore();
  }

  function triggerRainButtonEffect(sourceEl) {
    skillRainClickCount += 1;
    fxCanvas.dataset.rainClicks = String(skillRainClickCount);
    const r = sourceEl ? sourceEl.getBoundingClientRect() : { left: viewW / 2, width: 0, top: 40 };
    const ox = r.left + r.width / 2;

    if (skillRainClickCount > 3) {
      if (pendingRainbowRainTimer) clearTimeout(pendingRainbowRainTimer);
      spawnRainbowArc();
      showToast("Rainbow appeared! Now watch the sunlit skill rain...");
      pendingRainbowRainTimer = setTimeout(() => {
        spawnSkillBills(ox, -30, 42, null, { fullSky: true, sunBoost: true });
      }, 760);
    } else {
      spawnSkillBills(ox, -30, 34, null, { fullSky: true });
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

  function traceDropletPath(rx, botR, topH) {
    ctx.beginPath();
    ctx.moveTo(0, -topH);
    ctx.bezierCurveTo(rx * 0.32, -topH * 0.44, rx, -botR * 0.38, rx, 0);
    ctx.bezierCurveTo(rx, botR * 0.72, rx * 0.52, botR, 0, botR);
    ctx.bezierCurveTo(-rx * 0.52, botR, -rx, botR * 0.72, -rx, 0);
    ctx.bezierCurveTo(-rx, -botR * 0.38, -rx * 0.32, -topH * 0.44, 0, -topH);
    ctx.closePath();
  }

  function drawDroplet(d, t) {
    const fadeBottom = d.y > viewH - 90 ? Math.max(0, 1 - (d.y - (viewH - 90)) / 130) : 1;
    if (fadeBottom <= 0.02) return;

    const tilt = Math.max(-0.14, Math.min(0.14, -d.vx * 0.08));
    const glintPulse = 0.72 + 0.28 * Math.sin(t * 0.14 + d.shimmer);
    const { rx, botR, topH } = d;

    ctx.save();
    ctx.globalAlpha = fadeBottom;
    ctx.translate(d.x, d.y);
    ctx.rotate(tilt);

    // 1. Subtle wake mist above falling drop
    const wakeGrad = ctx.createLinearGradient(0, -topH - 18, 0, -topH + 2);
    wakeGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
    wakeGrad.addColorStop(1, "rgba(186, 230, 253, 0.55)");
    ctx.strokeStyle = wakeGrad;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -topH - 18);
    ctx.lineTo(0, -topH);
    ctx.stroke();

    // 2. Soft drop shadow beneath crystal water drop
    ctx.save();
    ctx.translate(3, 6);
    traceDropletPath(rx, botR, topH);
    ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
    ctx.fill();
    ctx.restore();

    // 3. Translucent 3D spherical water fill
    traceDropletPath(rx, botR, topH);
    const bodyGrad = ctx.createRadialGradient(-rx * 0.3, -botR * 0.25, 2, rx * 0.08, botR * 0.15, Math.max(rx, topH) * 1.15);
    bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.94)");
    bodyGrad.addColorStop(0.28, "rgba(224, 242, 254, 0.86)");
    bodyGrad.addColorStop(0.68, hexToRgba(d.tint, 0.28));
    bodyGrad.addColorStop(1, "rgba(56, 189, 248, 0.56)");
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Clip interior lighting reflections & caustic bounce
    ctx.save();
    traceDropletPath(rx, botR, topH);
    ctx.clip();

    // 4. Lower-right focused sunlight caustic refraction bounce
    const causticGrad = ctx.createRadialGradient(rx * 0.22, botR * 0.52, 2, rx * 0.18, botR * 0.45, rx * 0.88);
    causticGrad.addColorStop(0, d.sunBoost ? "rgba(254, 249, 195, 0.92)" : "rgba(254, 249, 195, 0.72)");
    causticGrad.addColorStop(0.45, "rgba(186, 230, 253, 0.5)");
    causticGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = causticGrad;
    ctx.fillRect(-rx - 4, -topH - 4, rx * 2 + 8, topH + botR + 8);

    // Bottom bright inner meniscus highlight arc
    ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, botR * 0.08, rx * 0.76, Math.PI * 0.16, Math.PI * 0.78);
    ctx.stroke();

    // 5. Primary top-left sunlight specular reflection ellipse
    ctx.save();
    ctx.translate(-rx * 0.36, -botR * 0.2);
    ctx.rotate(-0.52);
    ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * glintPulse})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, Math.max(4.5, rx * 0.22), Math.max(2.6, botR * 0.11), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Crisp sun-glint diamond sparkle near top curve
    const gx = -rx * 0.22;
    const gy = -botR * 0.48;
    const gs = (d.sunBoost ? 5.2 : 4.0) * glintPulse;
    ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
    ctx.beginPath();
    ctx.moveTo(gx, gy - gs);
    ctx.quadraticCurveTo(gx, gy, gx + gs, gy);
    ctx.quadraticCurveTo(gx, gy, gx, gy + gs);
    ctx.quadraticCurveTo(gx, gy, gx - gs, gy);
    ctx.quadraticCurveTo(gx, gy, gx, gy - gs);
    ctx.fill();

    // Subtle upper-right secondary rim glint
    ctx.fillStyle = "rgba(254, 243, 199, 0.65)";
    ctx.beginPath();
    ctx.arc(rx * 0.42, -botR * 0.18, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Crisp outer glass edge
    traceDropletPath(rx, botR, topH);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.86)";
    ctx.lineWidth = 1.35;
    ctx.stroke();

    // 6. Skill text cleanly suspended inside the water droplet belly
    ctx.font = `700 ${d.label.length > 14 ? 9.5 : 10.5}px 'Inter', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
    ctx.lineWidth = 2.8;
    ctx.strokeText(d.label, 0, 2);
    ctx.fillStyle = "#1e1b4b";
    ctx.fillText(d.label, 0, 2);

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

    // Falling 3D sunlight-glistening skill droplets
    for (let i = skillDroplets.length - 1; i >= 0; i--) {
      const d = skillDroplets[i];
      d.swayPhase += 0.05;
      d.vy = Math.min(d.maxVy, d.vy + 0.085);
      d.x += d.vx + Math.sin(d.swayPhase) * 0.22;
      d.y += d.vy;
      drawDroplet(d, tick);
      if (d.y - d.topH > viewH + 40) skillDroplets.splice(i, 1);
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

  // ==================== TACTILE STAMP ENTRY RITUAL ====================
  const entryOverlay = document.getElementById("entryOverlay");
  const entrySwatchBtn = document.getElementById("entrySwatchBtn");
  const stampPrint = document.getElementById("stampPrint");
  const stampHint = document.getElementById("stampHint");
  const floatingNav = document.getElementById("floatingNav");

  let entryStamped = false;
  entrySwatchBtn.addEventListener("click", () => {
    if (entryStamped) return;
    entryStamped = true;
    stampHint.classList.add("hidden");
    stampPrint.classList.remove("hidden");

    const r = entrySwatchBtn.getBoundingClientRect();
    spawnSkillBills(r.left + r.width / 2, r.top + r.height / 2, 34);

    setTimeout(() => {
      entryOverlay.classList.add("stamped-exit");
      floatingNav.classList.remove("hidden");
    }, 450);

    setTimeout(() => {
      entryOverlay.classList.add("hidden");
    }, 1050);
  });

  function replayEntry() {
    entryStamped = false;
    stampHint.classList.remove("hidden");
    stampPrint.classList.add("hidden");
    entryOverlay.classList.remove("hidden", "stamped-exit");
    floatingNav.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("navReplayStamp").addEventListener("click", replayEntry);
  document.getElementById("footerReplayEntry").addEventListener("click", replayEntry);

  // ==================== DESK PROPS & CHAOS / CLEAN MODE (SMRITI) ====================
  const deskArena = document.getElementById("deskArena");
  const heroSection = document.getElementById("heroSection");
  let deskMode = "chaos";

  function renderDeskProps() {
    deskArena.innerHTML = DATA.deskProps
      .map((p, idx) => {
        const [x, y] = deskMode === "chaos" ? p.posChaos : p.posClean;
        const rot = deskMode === "chaos" ? (idx % 2 === 0 ? -4 : 4) : 0;
        const badge = p.isLetter
          ? `<span class="prop-letter" style="background:${escapeHtml(p.color)}">${escapeHtml(p.emoji)}</span>`
          : `<span class="prop-emoji">${escapeHtml(p.emoji)}</span>`;
        return `
        <button class="desk-prop" type="button" data-prop-idx="${idx}" style="left:${x}%; top:${y}%; transform:translate(-50%,-50%) rotate(${rot}deg);" title="${escapeHtml(p.note)}">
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
          openJournalSpread(prop.id === "figma" ? 3 : 0);
        } else if (prop.action === "skills") {
          document.getElementById("skillsSection").scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  document.getElementById("btnChaosMode").addEventListener("click", () => {
    deskMode = "chaos";
    heroSection.classList.remove("clean-mode");
    document.getElementById("btnChaosMode").classList.add("active");
    document.getElementById("btnCleanMode").classList.remove("active");
    renderDeskProps();
  });

  document.getElementById("btnCleanMode").addEventListener("click", () => {
    deskMode = "clean";
    heroSection.classList.add("clean-mode");
    document.getElementById("btnCleanMode").classList.add("active");
    document.getElementById("btnChaosMode").classList.remove("active");
    renderDeskProps();
  });

  // ==================== CASE STUDY & ARCHIVE GRIDS ====================
  function renderMockup(cs) {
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
        <div class="mock-row"><strong>NAT Public Goods</strong><span class="mock-pill">Founder &amp; CEO</span></div>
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

  // ==================== FULL-SCREEN INTERACTIVE JOURNAL JOURNEY (OORJA + AASHISH PAGE MOTION) ====================
  const journeyOverlay = document.getElementById("journeyOverlay");
  const jnyCurtain = document.getElementById("jnyCurtain");
  const jnyScrollContainer = document.getElementById("jnyScrollContainer");
  const jnyWorldLayer = document.getElementById("jnyWorldLayer");
  const jnyCompassMenu = document.getElementById("jnyCompassMenu");
  const jnyTrailStar = document.getElementById("jnyTrailStar");
  const journeyVideo = document.getElementById("journeyVideo");
  const jnyMuteToggle = document.getElementById("jnyMuteToggle");
  const jnyZoomToggleBtn = document.getElementById("jnyZoomToggleBtn");

  // Horizontal Page Rail & FLIP Reader Elements
  const jnyPageViewport = document.getElementById("jnyPageViewport");
  const jnyChaptersList = document.getElementById("jnyChaptersList");
  const jnyPageReadout = document.getElementById("jnyPageReadout");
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

  let activeStopIndex = 0;
  let activePageIndex = 0;
  let isSummitZoomed = false;
  let railTargetX = 0;
  let railAnimId = null;
  let railPrevX = 0;
  let railVelocity = 0;
  let suppressCardClick = false;
  let readerOpenIndex = 0;
  let readerClosing = false;

  const JNY_ICONS = {
    laptop: `<svg viewBox="0 0 64 52" width="58" height="48" fill="none"><rect x="10" y="6" width="44" height="30" rx="5" fill="#ede9fe" stroke="#c4b5fd" stroke-width="2"/><rect x="4" y="38" width="56" height="7" rx="3.5" fill="#ddd6fe"/><circle cx="24" cy="20" r="4" fill="#db2777"/><circle cx="38" cy="18" r="3.5" fill="#f59e0b"/><path d="M18 28 h14" stroke="#7c3aed" stroke-width="2" stroke-linecap="round"/></svg>`,
    community: `<svg viewBox="0 0 64 52" width="58" height="48" fill="none"><circle cx="32" cy="22" r="11" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/><circle cx="15" cy="30" r="8" fill="#fbcfe8" stroke="#ec4899" stroke-width="2"/><circle cx="49" cy="30" r="8" fill="#ddd6fe" stroke="#8b5cf6" stroke-width="2"/><path d="M22 39 Q32 33 42 39" stroke="#f5efff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    research: `<svg viewBox="0 0 64 52" width="58" height="48" fill="none"><rect x="14" y="5" width="36" height="42" rx="6" fill="#fcfbff" stroke="#a78bfa" stroke-width="2"/><path d="M22 16 H42 M22 23 H38 M22 30 H34" stroke="#6d28d9" stroke-width="2.2" stroke-linecap="round"/><circle cx="44" cy="36" r="8" fill="#f97316"/><path d="M41 36 l2 2 4-4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    figma: `<svg viewBox="0 0 64 52" width="58" height="48" fill="none"><rect x="18" y="4" width="14" height="14" rx="7" fill="#f97316"/><rect x="32" y="4" width="14" height="14" rx="7" fill="#fb7185"/><rect x="18" y="18" width="14" height="14" rx="7" fill="#a855f7"/><circle cx="39" cy="25" r="7" fill="#38bdf8"/><path d="M18 39 a7 7 0 0 1 7-7 h7 v7 a7 7 0 1 1-14 0z" fill="#34d399"/></svg>`,
    specs: `<svg viewBox="0 0 88 40" width="68" height="32" fill="none"><rect x="4" y="6" width="32" height="24" rx="7" fill="rgba(255,255,255,0.22)" stroke="#f5f3ff" stroke-width="2.6"/><path d="M36 16 C40 13 48 13 52 16" stroke="#f5f3ff" stroke-width="2.5" stroke-linecap="round"/><rect x="52" y="6" width="32" height="24" rx="7" fill="rgba(255,255,255,0.22)" stroke="#f5f3ff" stroke-width="2.6"/><path d="M12 13 L20 21 M60 13 L68 21" stroke="rgba(255,255,255,0.65)" stroke-width="2" stroke-linecap="round"/></svg>`,
    vault: `<svg viewBox="0 0 64 52" width="58" height="48" fill="none"><rect x="12" y="8" width="40" height="36" rx="7" fill="#fdf2f8" stroke="#ec4899" stroke-width="2"/><path d="M22 20 H42 M22 28 H36" stroke="#7c3aed" stroke-width="2.4" stroke-linecap="round"/><circle cx="42" cy="34" r="6" fill="#10b981"/></svg>`,
  };

  function getJournalPages() {
    const JW = DATA.journeyWorld;
    if (!JW) return [];
    const vaultPage = {
      id: "vault",
      code: "06",
      label: "Artifacts & Certs",
      cardTitle: "Links & Certs",
      cardHint: "Figma, FigJam, GitHub & 8 Credentials →",
      icon: "vault",
      period: "2023 – 2026 Vault",
      org: "Figma Community (@designershefi) · Coursera · SheFi · IEEE",
      headline: "Design Files, FigJam Boards & Verified Credentials",
      summary:
        "All interactive design files, research artifacts, code repositories, and Coursera / Web3 / BI certifications tucked into the final notebook spread.",
      highlights: [
        "Client & Portfolio Figma files: FST Client Website (Sphere3Verse), Personal Portfolio UX Case Study, and @designershefi profile.",
        "UX Research & Engineering: Solene Personality & Empathy Mapping (FigJam) and Programming Pathshala Website-MERN repository.",
        "Verified Credentials: 5 Coursera UI/UX & Brand certificates, SheFi Season 13 Scholarship, IEEE Xplore Author & Google/Tableau Analytics.",
      ],
      metrics: [
        { v: "5 Links", k: "Figma & GitHub" },
        { v: "8 Certs", k: "UX, Web3 & BI" },
        { v: "Live", k: "plaksha.cv" },
      ],
      links: (DATA.journalLinks || []).slice(0, 3).map((l, i) => ({ label: l.title, url: l.url, primary: i === 0 })),
      isVault: true,
    };
    return [...JW.stops, vaultPage];
  }

  function seedJourneyFireflies() {
    const ffEl = document.getElementById("jnyFireflies");
    if (!ffEl || ffEl.childElementCount > 0) return;
    const specks = [
      [12, 22, 5, 0], [28, 38, 4, 1.2], [44, 18, 6, 0.5], [61, 28, 4, 1.9],
      [78, 16, 5, 0.8], [89, 34, 4, 2.3], [19, 64, 5, 1.5], [73, 52, 6, 0.3],
      [85, 62, 4, 1.7], [38, 46, 4, 2.1], [54, 71, 5, 0.9], [92, 20, 5, 1.4],
    ];
    ffEl.innerHTML = specks
      .map(
        ([x, y, size, delay]) =>
          `<span class="jny-firefly" style="left:${x}%; top:${y}%; width:${size}px; height:${size}px; animation-delay:${delay}s;"></span>`
      )
      .join("");
  }

  function syncActivePageUi(pageIdx) {
    const pages = getJournalPages();
    if (!pages.length) return;
    const idx = Math.max(0, Math.min(pageIdx, pages.length - 1));
    activePageIndex = idx;
    if (jnyPageReadout) jnyPageReadout.textContent = `Page ${pages[idx].code} / 0${pages.length}`;

    document.querySelectorAll(".jny-filter-tab").forEach((tab, tIdx) => {
      const match = tIdx === idx;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", match ? "true" : "false");
    });

    document.querySelectorAll(".jny-page-card").forEach((card, cIdx) => {
      card.classList.toggle("is-center-active", cIdx === idx);
    });
  }

  function selectJourneyStop(index, options = {}) {
    const JW = DATA.journeyWorld;
    if (!JW || !JW.stops.length) return;
    const idx = ((index % JW.stops.length) + JW.stops.length) % JW.stops.length;
    activeStopIndex = idx;
    const stop = JW.stops[idx];

    document.getElementById("jnyActiveEyebrow").textContent = `STOP ${stop.code} OF 0${JW.stops.length} · ${stop.label.toUpperCase()}`;
    document.getElementById("jnyVideoStageTitle").textContent = `${stop.code}. ${stop.headline}`;
    document.getElementById("jnyStopCounter").textContent = `Stop ${stop.code} / 0${JW.stops.length}`;
    document.getElementById("jnyCardTitle").textContent = stop.cardTitle;
    document.getElementById("jnyCardHint").textContent = stop.cardHint;
    document.getElementById("jnyCardVisual").innerHTML = JNY_ICONS[stop.icon] || JNY_ICONS.specs;

    if (jnyTrailStar && stop.pos) {
      jnyTrailStar.style.left = `${stop.pos[0]}%`;
      jnyTrailStar.style.top = `${stop.pos[1]}%`;
    }

    document.querySelectorAll(".jny-trail-pill, .jny-waypoint-dot").forEach((el) => {
      const match = Number(el.getAttribute("data-jny-stop")) === idx;
      el.classList.toggle("is-active", match);
    });

    if (options.syncRail !== false) {
      scrollRailToPage(idx, { smooth: true });
    }
    if (options.scrollToSection) {
      document.getElementById("jnyChaptersSection").scrollIntoView({ behavior: "smooth", block: "start" });
      scrollRailToPage(idx, { smooth: true });
    }
    if (options.openReader) {
      document.getElementById("jnyChaptersSection").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => openJournalPageReader(idx, document.querySelector(`.jny-page-card[data-page-idx="${idx}"]`)), 220);
    }
  }

  // ==================== SMOOTH CURVED PAGE RAIL PHYSICS (AASHISH METHANI STYLE) ====================
  function clampVal(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function applyPageRailTransforms(vel = 0) {
    if (!jnyPageViewport) return;
    const cards = Array.from(jnyChaptersList.querySelectorAll(".jny-page-card"));
    if (!cards.length) return;

    const vpRect = jnyPageViewport.getBoundingClientRect();
    const vpCenter = vpRect.left + vpRect.width / 2;
    const isDesktop = window.innerWidth > 900 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const velTumble = clampVal(Math.tanh(vel / 36) * 6.5, -6.5, 6.5);

    let closestIdx = 0;
    let minDist = Infinity;

    cards.forEach((card, idx) => {
      const r = card.getBoundingClientRect();
      const cardCenter = r.left + r.width / 2;
      const dist = Math.abs(cardCenter - vpCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }

      if (isDesktop) {
        const d = clampVal((cardCenter - vpCenter) / Math.max(vpRect.width * 0.48, 320), -1.6, 1.6);
        const ry = clampVal(-d * 17 - velTumble * Math.sign(d || 1) * 0.45, -24, 24);
        const tz = -Math.abs(d) * 52;
        const sc = 1 - Math.min(Math.abs(d) * 0.085, 0.14);
        const op = 1 - Math.min(Math.abs(d) * 0.22, 0.38);
        card.style.setProperty("--curve-ry", `${ry.toFixed(2)}deg`);
        card.style.setProperty("--curve-tz", `${tz.toFixed(1)}px`);
        card.style.setProperty("--curve-scale", sc.toFixed(3));
        card.style.opacity = op.toFixed(3);
      } else {
        const d = clampVal(Math.abs(cardCenter - vpCenter) / Math.max(vpRect.width * 0.65, 220), 0, 1.3);
        card.style.setProperty("--curve-ry", "0deg");
        card.style.setProperty("--curve-tz", "0px");
        card.style.setProperty("--curve-scale", (1 - d * 0.05).toFixed(3));
        card.style.opacity = (1 - d * 0.16).toFixed(3);
      }
    });

    if (closestIdx !== activePageIndex) {
      syncActivePageUi(closestIdx);
      if (closestIdx < DATA.journeyWorld.stops.length && closestIdx !== activeStopIndex) {
        selectJourneyStop(closestIdx, { syncRail: false });
      }
    }
  }

  function stepRailPhysics() {
    if (!jnyPageViewport) {
      railAnimId = null;
      return;
    }
    const maxScroll = Math.max(0, jnyPageViewport.scrollWidth - jnyPageViewport.clientWidth);
    railTargetX = clampVal(railTargetX, 0, maxScroll);
    const diff = railTargetX - jnyPageViewport.scrollLeft;

    if (Math.abs(diff) > 0.6) {
      const next = jnyPageViewport.scrollLeft + diff * 0.16;
      railVelocity = next - railPrevX;
      railPrevX = next;
      jnyPageViewport.scrollLeft = next;
      applyPageRailTransforms(railVelocity);
      railAnimId = requestAnimationFrame(stepRailPhysics);
    } else {
      jnyPageViewport.scrollLeft = railTargetX;
      railVelocity = 0;
      applyPageRailTransforms(0);
      railAnimId = null;
    }
  }

  function startRailGlide() {
    if (!railAnimId) {
      railPrevX = jnyPageViewport.scrollLeft;
      railAnimId = requestAnimationFrame(stepRailPhysics);
    }
  }

  function scrollRailToPage(pageIdx, { smooth = true } = {}) {
    if (!jnyPageViewport) return;
    const cards = jnyChaptersList.querySelectorAll(".jny-page-card");
    const targetCard = cards[pageIdx];
    if (!targetCard) return;

    const targetLeft =
      targetCard.offsetLeft - (jnyPageViewport.clientWidth - targetCard.offsetWidth) / 2;
    const maxScroll = Math.max(0, jnyPageViewport.scrollWidth - jnyPageViewport.clientWidth);
    railTargetX = clampVal(targetLeft, 0, maxScroll);
    syncActivePageUi(pageIdx);

    if (smooth) {
      startRailGlide();
    } else {
      jnyPageViewport.scrollLeft = railTargetX;
      applyPageRailTransforms(0);
    }
  }

  function wirePageRailInteractions() {
    if (!jnyPageViewport || jnyPageViewport.dataset.wired) return;
    jnyPageViewport.dataset.wired = "1";

    // Native scroll sync (trackpads & mobile touch swipe)
    jnyPageViewport.addEventListener("scroll", () => {
      if (!railAnimId) {
        railTargetX = jnyPageViewport.scrollLeft;
        const vel = jnyPageViewport.scrollLeft - railPrevX;
        railPrevX = jnyPageViewport.scrollLeft;
        applyPageRailTransforms(vel);
      }
    });

    // Vertical mouse wheel -> smooth horizontal page glide (only while rail has room!)
    jnyPageViewport.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
        const max = Math.max(0, jnyPageViewport.scrollWidth - jnyPageViewport.clientWidth);
        if (max <= 2) return;
        const goingRight = e.deltaY > 0;
        const atRightEdge = railTargetX >= max - 4;
        const atLeftEdge = railTargetX <= 4;
        if ((goingRight && !atRightEdge) || (!goingRight && !atLeftEdge)) {
          e.preventDefault();
          railTargetX = clampVal(railTargetX + e.deltaY * 1.15, 0, max);
          startRailGlide();
        }
      },
      { passive: false }
    );

    // Desktop weighted pointer click-drag horizontal panning
    let dragStartX = 0;
    let dragStartScroll = 0;
    let isDragging = false;
    let lastClientX = 0;
    let lastDragVel = 0;

    jnyPageViewport.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      isDragging = true;
      dragStartX = e.clientX;
      lastClientX = e.clientX;
      dragStartScroll = jnyPageViewport.scrollLeft;
      lastDragVel = 0;
      if (railAnimId) {
        cancelAnimationFrame(railAnimId);
        railAnimId = null;
      }
      jnyPageViewport.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 7) suppressCardClick = true;
      lastDragVel = e.clientX - lastClientX;
      lastClientX = e.clientX;
      const max = Math.max(0, jnyPageViewport.scrollWidth - jnyPageViewport.clientWidth);
      const next = clampVal(dragStartScroll - dx, 0, max);
      jnyPageViewport.scrollLeft = next;
      railTargetX = next;
      applyPageRailTransforms(-lastDragVel);
    });

    window.addEventListener("pointerup", () => {
      if (!isDragging) return;
      isDragging = false;
      jnyPageViewport.classList.remove("is-dragging");
      if (Math.abs(lastDragVel) > 2) {
        railTargetX = clampVal(jnyPageViewport.scrollLeft - lastDragVel * 7, 0, Math.max(0, jnyPageViewport.scrollWidth - jnyPageViewport.clientWidth));
        startRailGlide();
      } else {
        applyPageRailTransforms(0);
      }
      setTimeout(() => {
        suppressCardClick = false;
      }, 90);
    });

    // Desktop 3D micro-tilt on Journal Page cards (±2.8deg + specular paper glint)
    if (window.matchMedia("(pointer: fine)").matches) {
      jnyChaptersList.querySelectorAll(".jny-page-card").forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          if (isDragging) return;
          const r = card.getBoundingClientRect();
          const nx = clampVal((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5);
          const ny = clampVal((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5);
          card.style.setProperty("--tilt-x", `${(-ny * 5.2).toFixed(2)}deg`);
          card.style.setProperty("--tilt-y", `${(nx * 5.6).toFixed(2)}deg`);
          card.style.setProperty("--hover-scale", "1.018");
          card.style.setProperty("--sheen-x", `${((nx + 0.5) * 100).toFixed(1)}%`);
          card.style.setProperty("--sheen-y", `${((ny + 0.5) * 100).toFixed(1)}%`);
        });
        card.addEventListener("pointerleave", () => {
          card.style.setProperty("--tilt-x", "0deg");
          card.style.setProperty("--tilt-y", "0deg");
          card.style.setProperty("--hover-scale", "1");
        });
      });
    }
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

    const secs = [
      { id: "r-sec-01", num: "01", label: "Overview" },
      { id: "r-sec-02", num: "02", label: p.isVault ? "Artifacts & Figma" : "Storyline & Highlights" },
      { id: "r-sec-03", num: "03", label: p.processSteps ? "Creation Process" : p.isVault ? "Credentials" : "Impact Metrics" },
      { id: "r-sec-04", num: "04", label: "Links & Notes" },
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

    const vaultExtras = p.isVault
      ? `<div class="jny-reader-vault-grid">
          ${(DATA.journalLinks || [])
            .map(
              (lk) => `
            <a class="jny-reader-link-row" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">
              <div><span class="jny-vault-badge">${escapeHtml(lk.badge)}</span><strong>${escapeHtml(lk.title)}</strong><div class="jny-reader-link-meta">${escapeHtml(lk.meta)}</div></div>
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
          <div class="jny-r-sec-label">03 · ${p.processSteps ? "HOW IT WAS DESIGNED &amp; IMPACT" : "OUTCOMES &amp; METRICS"}</div>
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
          <div class="jny-r-metrics">
            ${(p.metrics || [])
              .map((m) => `<div class="jny-r-metric"><strong>${escapeHtml(m.v)}</strong><span>${escapeHtml(m.k)}</span></div>`)
              .join("")}
          </div>
        </div>`;

    jnyReaderPaper.innerHTML = `
      <div id="r-sec-01" data-reader-sec="0" class="jny-r-block jny-r-hero">
        <div class="jny-r-paper-top">
          <span class="jny-r-page-tag">PAGE ${escapeHtml(p.code)} · ${escapeHtml(p.label.toUpperCase())}</span>
          <span class="jny-r-period">${escapeHtml(p.period)}</span>
        </div>
        <h2 id="jnyReaderTitle" class="jny-r-title">${escapeHtml(p.headline)}</h2>
        <div class="jny-r-org">${escapeHtml(p.org)}</div>
        <p class="jny-r-summary">${escapeHtml(p.summary)}</p>
      </div>

      <div id="r-sec-02" data-reader-sec="1" class="jny-r-block">
        <div class="jny-r-sec-label">02 · ${p.isVault ? "ARTIFACTS INDEX" : "KEY HIGHLIGHTS"}</div>
        <ul class="jny-r-bullets">
          ${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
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

    if (animateSwap) {
      jnyReaderPaper.classList.remove("is-swapping");
      void jnyReaderPaper.offsetWidth;
      jnyReaderPaper.classList.add("is-swapping");
    }

    jnyReaderPaper.querySelectorAll("[data-toc-target]").forEach((b) => void b);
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
    const originEl = sourceCardEl || document.querySelector(`.jny-page-card[data-page-idx="${pageIdx}"]`);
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

    const targetCard = document.querySelector(`.jny-page-card[data-page-idx="${readerOpenIndex}"]`);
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

  // Rubber-band pull-down dismissal on Reader Sheet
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
      scrollRailToPage(next, { smooth: true });
    });
    document.getElementById("jnyReaderNextBtn").addEventListener("click", () => {
      const total = getJournalPages().length;
      const next = Math.min(total - 1, readerOpenIndex + 1);
      renderReaderPageContent(next, { animateSwap: true });
      scrollRailToPage(next, { smooth: true });
    });
  }

  function setSummitZoom(zoomed) {
    isSummitZoomed = Boolean(zoomed);
    if (jnyWorldLayer) jnyWorldLayer.classList.toggle("is-summit-zoom", isSummitZoomed);
    if (jnyZoomToggleBtn) {
      jnyZoomToggleBtn.innerHTML = isSummitZoomed ? "Trail Panorama" : "Summit View";
    }
  }

  function toggleCompassMenu(open) {
    const show = typeof open === "boolean" ? open : jnyCompassMenu.classList.contains("hidden");
    jnyCompassMenu.classList.toggle("hidden", !show);
  }

  function openJournalSpread(startStopIdx = 0) {
    journeyOverlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    jnyScrollContainer.scrollTop = 0;
    setSummitZoom(false);
    toggleCompassMenu(false);

    if (jnyCurtain) {
      jnyCurtain.classList.remove("is-wiping");
      void jnyCurtain.offsetWidth;
      jnyCurtain.classList.add("is-wiping");
    }

    if (journeyVideo) {
      journeyVideo.play().catch(() => {});
    }
    selectJourneyStop(startStopIdx);
    requestAnimationFrame(() => applyPageRailTransforms(0));
  }

  function closeJournalJourney() {
    if (!jnyPageReader.classList.contains("hidden")) closeJournalPageReader();
    toggleCompassMenu(false);
    journeyOverlay.classList.add("hidden");
    document.body.style.overflow = "";
    if (journeyVideo) journeyVideo.pause();
  }

  document.getElementById("openJournalBtn").addEventListener("click", () => openJournalSpread(0));
  document.getElementById("closeJournalBtn").addEventListener("click", closeJournalJourney);
  document.getElementById("jnyFooterExitBtn").addEventListener("click", closeJournalJourney);
  document.getElementById("jnyBrandBtn").addEventListener("click", () => {
    jnyScrollContainer.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("jnyBackToTopBtn").addEventListener("click", () => {
    jnyScrollContainer.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("jnyPrevStopBtn").addEventListener("click", () => {
    setSummitZoom(false);
    selectJourneyStop(activeStopIndex - 1);
  });
  document.getElementById("jnyNextStopBtn").addEventListener("click", () => {
    setSummitZoom(false);
    selectJourneyStop(activeStopIndex + 1);
  });
  document.getElementById("jnyMilestoneCard").addEventListener("click", () => {
    selectJourneyStop(activeStopIndex, { openReader: true });
  });
  document.getElementById("jnyReadChapterBtn").addEventListener("click", () => {
    selectJourneyStop(activeStopIndex, { scrollToSection: true });
  });
  document.getElementById("jnyRailPrevBtn").addEventListener("click", () => {
    scrollRailToPage(Math.max(0, activePageIndex - 1), { smooth: true });
  });
  document.getElementById("jnyRailNextBtn").addEventListener("click", () => {
    const total = getJournalPages().length;
    scrollRailToPage(Math.min(total - 1, activePageIndex + 1), { smooth: true });
  });

  journeyOverlay.querySelectorAll("[data-jny-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-jny-jump"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      journeyOverlay.querySelectorAll("[data-jny-jump]").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  if (jnyZoomToggleBtn) {
    jnyZoomToggleBtn.addEventListener("click", () => setSummitZoom(!isSummitZoomed));
  }
  document.getElementById("jnySummitChar").addEventListener("click", () => {
    setSummitZoom(!isSummitZoomed);
    if (!isSummitZoomed) {
      showToast("Full trail revealed — pick any stop!");
    } else {
      showToast("Summit close-up · Plaksha with clear specs!");
    }
  });

  document.getElementById("jnyCompassBtn").addEventListener("click", () => toggleCompassMenu());
  document.getElementById("jnyCompassBackdrop").addEventListener("click", () => toggleCompassMenu(false));
  document.getElementById("jnyCompassBackBtn").addEventListener("click", () => toggleCompassMenu(false));

  if (jnyMuteToggle && journeyVideo) {
    jnyMuteToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      journeyVideo.muted = !journeyVideo.muted;
      if (!journeyVideo.muted) journeyVideo.play().catch(() => {});
      jnyMuteToggle.textContent = journeyVideo.muted ? "Sound: Off" : "Sound: On";
    });
  }

  function renderJournalContents() {
    const JW = DATA.journeyWorld;
    if (!JW) return;
    const pages = getJournalPages();

    seedJourneyFireflies();

    document.getElementById("jnyTopNav").innerHTML = JW.stops
      .map(
        (s, idx) =>
          `<button class="jny-trail-pill" type="button" data-jny-stop="${idx}">${escapeHtml(s.code)} ${escapeHtml(s.label)}</button>`
      )
      .join("");

    document.getElementById("jnyWaypointsLayer").innerHTML = JW.stops
      .map(
        (s, idx) => `
      <button class="jny-waypoint-dot" type="button" data-jny-stop="${idx}" style="left:${s.pos[0]}%; top:${s.pos[1]}%;" aria-label="Stop ${escapeHtml(s.code)}: ${escapeHtml(s.label)}">
        <span class="jny-wp-square"></span>
        <span class="jny-wp-tooltip">${escapeHtml(s.code)} · ${escapeHtml(s.label)}</span>
      </button>`
      )
      .join("");

    document.getElementById("jnyCompassLinks").innerHTML = pages
      .map(
        (s, idx) => `
      <button class="jny-compass-link-row" type="button" data-jny-compass-stop="${idx}">
        <span class="jny-compass-num">${escapeHtml(s.code)}</span>
        <span>${escapeHtml(s.label)}</span>
        <span aria-hidden="true">&rarr;</span>
      </button>`
      )
      .join("");

    document.getElementById("jnyFilterTabs").innerHTML = pages
      .map(
        (s, idx) =>
          `<button class="jny-filter-tab" type="button" role="tab" data-jny-page-tab="${idx}" aria-selected="false">${escapeHtml(s.code)} · ${escapeHtml(s.label)}</button>`
      )
      .join("");

    jnyChaptersList.innerHTML = pages
      .map(
        (p, idx) => `
      <article id="jny-chapter-${escapeHtml(p.id)}" class="jny-page-card" data-page-idx="${idx}" tabindex="0" role="button" aria-label="Open Journal Page ${escapeHtml(p.code)}: ${escapeHtml(p.label)}">
        <div class="jny-page-sheen" aria-hidden="true"></div>
        <div class="jny-page-spine" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="jny-page-inner">
          <div class="jny-page-top">
            <span class="jny-page-num">PAGE ${escapeHtml(p.code)}</span>
            <span class="jny-page-date">${escapeHtml(p.period)}</span>
          </div>
          <div class="jny-page-eyebrow">${escapeHtml(p.label)} · ${escapeHtml(p.org)}</div>
          <h3 class="jny-page-headline">${escapeHtml(p.headline)}</h3>
          <p class="jny-page-summary">${escapeHtml(p.summary)}</p>

          ${
            p.metrics && p.metrics.length
              ? `<div class="jny-page-metrics">
                  ${p.metrics
                    .slice(0, 3)
                    .map((m) => `<div class="jny-pm-cell"><strong>${escapeHtml(m.v)}</strong><span>${escapeHtml(m.k)}</span></div>`)
                    .join("")}
                </div>`
              : ""
          }

          <ul class="jny-page-bullets">
            ${p.highlights.slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>

          <div class="jny-page-foot">
            <span class="jny-page-open-hint">Open page &#8599;</span>
            <div class="jny-page-foot-links">
              ${(p.links || [])
                .slice(0, 1)
                .map(
                  (lk) =>
                    `<a class="jny-page-ext-chip" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)} &#8599;</a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </article>`
      )
      .join("");

    document.getElementById("jnyHumanHeading").textContent = JW.human.heading;
    document.getElementById("jnyHumanParagraphs").innerHTML = JW.human.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("jnyArtifactsList").innerHTML = (DATA.journalLinks || [])
      .map(
        (item) => `
      <div class="jny-vault-item">
        <div class="jny-vault-main">
          <span class="jny-vault-badge">${escapeHtml(item.badge)}</span>
          <div class="jny-vault-name">${escapeHtml(item.title)}</div>
          <div class="jny-vault-meta">${escapeHtml(item.meta)}</div>
        </div>
        <div class="jny-vault-actions">
          ${item.modalId ? `<button class="jny-mini-btn" type="button" data-open-case="${escapeHtml(item.modalId)}">Story</button>` : ""}
          <a class="jny-mini-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open &#8599;</a>
        </div>
      </div>`
      )
      .join("");

    document.getElementById("jnyCertsList").innerHTML = DATA.certifications
      .map((c) => {
        const inner = `
          <div class="jny-vault-main">
            <div class="jny-vault-name">${escapeHtml(c.title)}</div>
            <div class="jny-vault-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.tag)}</div>
          </div>
          ${c.url ? `<span class="jny-cert-arrow" aria-hidden="true">&#8599;</span>` : ""}`;
        return c.url
          ? `<a class="jny-vault-item jny-vault-link" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
          : `<div class="jny-vault-item">${inner}</div>`;
      })
      .join("");

    journeyOverlay.querySelectorAll("[data-jny-stop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-jny-stop"));
        setSummitZoom(false);
        const scrollToo = btn.classList.contains("jny-trail-pill");
        selectJourneyStop(idx, { scrollToSection: scrollToo });
      });
    });

    journeyOverlay.querySelectorAll("[data-jny-page-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-jny-page-tab"));
        scrollRailToPage(idx, { smooth: true });
      });
    });

    journeyOverlay.querySelectorAll("[data-jny-compass-stop]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-jny-compass-stop"));
        toggleCompassMenu(false);
        setSummitZoom(false);
        document.getElementById("jnyChaptersSection").scrollIntoView({ behavior: "smooth", block: "start" });
        scrollRailToPage(idx, { smooth: true });
      });
    });

    jnyChaptersList.querySelectorAll(".jny-page-card").forEach((card) => {
      card.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", (e) => e.stopPropagation());
      });
      const openIt = () => {
        if (suppressCardClick) return;
        openJournalPageReader(Number(card.getAttribute("data-page-idx")), card);
      };
      card.addEventListener("click", openIt);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openIt();
        }
      });
    });

    wirePageRailInteractions();
    wireReaderDragAndScroll();
    bindCaseTriggers(journeyOverlay);
    selectJourneyStop(0);
    syncActivePageUi(0);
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
      const r = e.currentTarget.getBoundingClientRect();
      spawnSkillBills(r.left + r.width / 2, r.top, 18, item.tags[0]);
    };
    modalBody.querySelectorAll("[data-m-skill]").forEach((b) =>
      b.addEventListener("click", () => {
        const r = b.getBoundingClientRect();
        spawnSkillBills(r.left + r.width / 2, r.top, 10, b.getAttribute("data-m-skill"));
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
  window.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!detailModal.classList.contains("hidden")) {
      detailModal.classList.add("hidden");
    } else if (!jnyPageReader.classList.contains("hidden")) {
      closeJournalPageReader();
    } else if (!jnyCompassMenu.classList.contains("hidden")) {
      toggleCompassMenu(false);
    } else if (!journeyOverlay.classList.contains("hidden")) {
      closeJournalJourney();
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
