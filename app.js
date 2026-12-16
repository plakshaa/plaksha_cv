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
          openJournalSpread(prop.id === "figma" ? 4 : 0);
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

  // ==================== IN-PLACE BOUND JOURNAL & THEMED FLOWING PAGES ====================
  const journalClosed = document.getElementById("journalClosed");
  const journalOpen = document.getElementById("journalOpen");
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

  let activePageIndex = 0;
  let railTargetX = 0;
  let railAnimId = null;
  let railPrevX = 0;
  let railVelocity = 0;
  let suppressCardClick = false;
  let readerOpenIndex = 0;
  let readerClosing = false;
  let journalSoundEnabled = false;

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

  function getPageThemeArt(theme) {
    switch (theme) {
      case "theme-code":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <g opacity="0.28">
              <rect x="276" y="18" width="222" height="128" rx="14" fill="#1e1b4b" />
              <circle cx="294" cy="34" r="4" fill="#fb7185" />
              <circle cx="307" cy="34" r="4" fill="#fbbf24" />
              <circle cx="320" cy="34" r="4" fill="#34d399" />
              <rect x="292" y="50" width="94" height="8" rx="4" fill="#818cf8" />
              <rect x="304" y="66" width="142" height="7" rx="3.5" fill="#38bdf8" />
              <rect x="304" y="81" width="118" height="7" rx="3.5" fill="#c084fc" />
              <rect x="292" y="96" width="160" height="7" rx="3.5" fill="#34d399" />
              <rect x="292" y="112" width="84" height="7" rx="3.5" fill="#f472b6" />
            </g>
            <g opacity="0.24">
              <rect x="24" y="294" width="236" height="142" rx="14" fill="#172554" />
              <circle cx="42" cy="310" r="4" fill="#fb7185" />
              <circle cx="55" cy="310" r="4" fill="#fbbf24" />
              <circle cx="68" cy="310" r="4" fill="#34d399" />
              <rect x="40" y="328" width="128" height="7" rx="3.5" fill="#60a5fa" />
              <rect x="54" y="344" width="164" height="7" rx="3.5" fill="#a78bfa" />
              <rect x="54" y="360" width="112" height="7" rx="3.5" fill="#2dd4bf" />
              <rect x="40" y="376" width="146" height="7" rx="3.5" fill="#fb923c" />
              <rect x="40" y="392" width="90" height="7" rx="3.5" fill="#c4b5fd" />
            </g>
            <g opacity="0.22" font-family="monospace" font-weight="700" fill="#3730a3">
              <text x="330" y="338" font-size="38">{ MERN }</text>
              <text x="312" y="388" font-size="22">&lt;UI modular /&gt;</text>
              <text x="348" y="422" font-size="16">JWT + REST API</text>
            </g>
          </svg>`;
      case "theme-staircase":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <!-- Rising Community Staircase from Lower-Left toward Summit Cosmos Star -->
            <path d="M56 444 L148 444 L148 392 L226 392 L226 340 L304 340 L304 286 L382 286 L382 232 L498 232 L498 444 Z" fill="#e0e7ff" opacity="0.62" />
            <path d="M56 444 H148 V392 H226 V340 H304 V286 H382 V232 H498" stroke="#4f46e5" stroke-width="3" stroke-linecap="round" opacity="0.34" />
            <!-- Cosmos summit starlight halo -->
            <circle cx="445" cy="146" r="46" fill="#6366f1" opacity="0.14" />
            <circle cx="445" cy="146" r="24" fill="#38bdf8" opacity="0.22" />
            <g opacity="0.46" fill="#312e81">
              <circle cx="110" cy="368" r="10" />
              <path d="M98 416 L104 382 H116 L122 416 L116 442 H102 Z" />
            </g>
            <g opacity="0.48" fill="#4f46e5">
              <circle cx="182" cy="316" r="10" />
              <path d="M170 364 L176 330 H188 L194 364 L189 390 H173 Z" />
              <path d="M188 338 L222 320" stroke="#4f46e5" stroke-width="5" stroke-linecap="round" />
            </g>
            <g opacity="0.5" fill="#7c3aed">
              <circle cx="256" cy="262" r="10.5" />
              <path d="M244 312 L250 276 H262 L268 312 L262 338 H248 Z" />
              <path d="M248 286 L222 320" stroke="#7c3aed" stroke-width="5" stroke-linecap="round" />
            </g>
            <g opacity="0.52" fill="#0284c7">
              <circle cx="338" cy="208" r="10.5" />
              <path d="M326 258 L332 222 H344 L350 258 L345 284 H329 Z" />
              <path d="M344 232 L366 206" stroke="#0284c7" stroke-width="5" stroke-linecap="round" />
            </g>
            <g opacity="0.58">
              <circle cx="445" cy="148" r="12" fill="#1e1b4b" />
              <rect x="436" y="144" width="8" height="6" rx="1.5" stroke="#e0f2fe" stroke-width="1.4" fill="none" />
              <rect x="446" y="144" width="8" height="6" rx="1.5" stroke="#e0f2fe" stroke-width="1.4" fill="none" />
              <path d="M431 204 L437 164 H453 L459 204 L452 230 H436 Z" fill="#4f46e5" />
            </g>
          </svg>`;
      case "theme-uiux":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <ellipse cx="430" cy="82" rx="92" ry="64" fill="#fb7185" opacity="0.22" />
            <ellipse cx="94" cy="378" rx="96" ry="58" fill="#38bdf8" opacity="0.22" />
            <ellipse cx="420" cy="368" rx="108" ry="66" fill="#facc15" opacity="0.2" />
            <ellipse cx="268" cy="240" rx="124" ry="74" fill="#a78bfa" opacity="0.16" />
            <path d="M24 388 C128 290, 212 436, 336 330 C414 264, 466 196, 502 126" stroke="#ec4899" stroke-width="3" stroke-dasharray="7 5" opacity="0.45" />
            <rect x="331" y="325" width="10" height="10" rx="2" fill="#ffffff" stroke="#db2777" stroke-width="2.2" opacity="0.7" />
            <rect x="148" y="346" width="10" height="10" rx="2" fill="#ffffff" stroke="#4f46e5" stroke-width="2.2" opacity="0.7" />
            <g transform="translate(342, 32)" opacity="0.62">
              <rect x="0" y="0" width="146" height="44" rx="22" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.5" />
              <circle cx="26" cy="22" r="11" fill="#fb923c" />
              <circle cx="56" cy="22" r="11" fill="#ec4899" />
              <circle cx="86" cy="22" r="11" fill="#6366f1" />
              <circle cx="116" cy="22" r="11" fill="#38bdf8" />
            </g>
            <g opacity="0.34" stroke="#6366f1" stroke-width="1.5" stroke-dasharray="4 4">
              <rect x="316" y="294" width="164" height="122" rx="10" />
            </g>
          </svg>`;
      case "theme-research":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M18 370 Q42 328 66 370 T114 370 T162 340 T210 370 T258 314 T306 370 T354 336 T402 370 T450 352 T502 370" stroke="#0284c7" stroke-width="3" opacity="0.32" />
            <path d="M18 392 Q54 366 90 392 T162 392 T234 358 T306 392 T378 364 T450 392 T502 380" stroke="#6366f1" stroke-width="2.2" opacity="0.26" />
            <g opacity="0.3" stroke="#0284c7" stroke-width="1.8">
              <circle cx="384" cy="96" r="12" fill="#e0f2fe" />
              <circle cx="446" cy="68" r="10" fill="#ede9fe" />
              <circle cx="456" cy="138" r="14" fill="#e0f2fe" />
              <line x1="395" y1="91" x2="436" y2="72" />
              <line x1="394" y1="104" x2="444" y2="132" />
              <line x1="448" y1="78" x2="454" y2="124" />
            </g>
          </svg>`;
      case "theme-empathy":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <circle cx="395" cy="128" r="72" fill="#f9a8d4" opacity="0.2" />
            <circle cx="438" cy="158" r="64" fill="#c7d2fe" opacity="0.24" />
            <circle cx="118" cy="356" r="82" fill="#e0e7ff" opacity="0.26" />
            <g opacity="0.3" stroke="#6366f1" stroke-width="1.5" stroke-dasharray="5 5">
              <line x1="260" y1="300" x2="490" y2="300" />
              <line x1="375" y1="210" x2="375" y2="430" />
            </g>
          </svg>`;
      case "theme-keepsake":
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <path d="M36 330 Q260 368 484 330 L484 446 L36 446 Z" fill="#eef2ff" opacity="0.6" />
            <path d="M44 338 Q260 374 476 338" stroke="#4f46e5" stroke-width="2" stroke-dasharray="6 6" opacity="0.38" />
            <circle cx="432" cy="108" r="34" fill="#818cf8" opacity="0.16" />
            <path d="M432 86 L436 102 L452 106 L436 110 L432 126 L428 110 L412 106 L428 102 Z" fill="#f59e0b" opacity="0.45" />
          </svg>`;
      default:
        return `
          <svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid slice" fill="none">
            <!-- Swan White Flyleaf · Cosmos Constellations & Starlight Orbit -->
            <ellipse cx="260" cy="230" rx="228" ry="188" stroke="#6366f1" stroke-width="1.2" stroke-dasharray="5 8" opacity="0.22" />
            <path d="M46 72 L94 46 L146 68 L178 32" stroke="#4f46e5" stroke-width="1.2" opacity="0.25" />
            <circle cx="46" cy="72" r="3.5" fill="#38bdf8" opacity="0.55" />
            <circle cx="94" cy="46" r="4" fill="#818cf8" opacity="0.6" />
            <circle cx="146" cy="68" r="3" fill="#ec4899" opacity="0.55" />
            <circle cx="178" cy="32" r="4.5" fill="#f59e0b" opacity="0.6" />
            <circle cx="468" cy="62" r="4" fill="#38bdf8" opacity="0.55" />
            <circle cx="444" cy="44" r="2.5" fill="#6366f1" opacity="0.5" />
            <path d="M472 396 L475 406 L485 409 L475 412 L472 422 L469 412 L459 409 L469 406 Z" fill="#6366f1" opacity="0.45" />
            <path d="M48 404 L50 411 L57 413 L50 415 L48 422 L46 415 L39 413 L46 411 Z" fill="#38bdf8" opacity="0.5" />
          </svg>`;
    }
  }

  function buildIntroMediaHtml(isReader) {
    const JW = DATA.journalWorld;
    if (!JW) return "";
    const soundLabel = journalSoundEnabled ? "Sound: On" : "Sound: Off";
    return `
      <div class="jpage-video-box ${isReader ? "is-reader" : ""}">
        <video ${isReader ? "" : 'id="journalVideo" '}class="jpage-video-el" src="${escapeHtml(JW.videoSrc)}" autoplay loop ${journalSoundEnabled ? "" : "muted "}playsinline preload="metadata"></video>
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

    jnyPageViewport.addEventListener("scroll", () => {
      if (!railAnimId) {
        railTargetX = jnyPageViewport.scrollLeft;
        const vel = jnyPageViewport.scrollLeft - railPrevX;
        railPrevX = jnyPageViewport.scrollLeft;
        applyPageRailTransforms(vel);
      }
    });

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

    THEME_CLASSES.forEach((cls) => jnyReaderPaper.classList.remove(cls));
    jnyReaderPaper.classList.add(p.theme || "theme-intro");

    const secs = p.hasVideo
      ? [{ id: "r-sec-01", num: "01", label: "Property of Plaksha" }]
      : [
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
      scrollRailToPage(next, { smooth: false });
    });
    document.getElementById("jnyReaderNextBtn").addEventListener("click", () => {
      const total = getJournalPages().length;
      const next = Math.min(total - 1, readerOpenIndex + 1);
      renderReaderPageContent(next, { animateSwap: true });
      scrollRailToPage(next, { smooth: false });
    });
  }

  function openJournalSpread(startPageIdx = 0) {
    if (!journalOpen || !journalClosed) return;
    journalClosed.classList.add("hidden");
    journalOpen.classList.remove("hidden");

    const vid = document.getElementById("journalVideo");
    if (vid) vid.play().catch(() => {});

    requestAnimationFrame(() => {
      scrollRailToPage(startPageIdx, { smooth: false });
      applyPageRailTransforms(0);
    });
  }

  function closeJournalSpread() {
    if (!journalOpen || !journalClosed) return;
    if (!jnyPageReader.classList.contains("hidden")) closeJournalPageReader();
    journalOpen.classList.add("hidden");
    journalClosed.classList.remove("hidden");
    const vid = document.getElementById("journalVideo");
    if (vid) vid.pause();
  }

  document.getElementById("openJournalBtn").addEventListener("click", () => openJournalSpread(0));
  document.getElementById("closeJournalBtn").addEventListener("click", closeJournalSpread);
  document.getElementById("jnyRailPrevBtn").addEventListener("click", () => {
    scrollRailToPage(Math.max(0, activePageIndex - 1), { smooth: true });
  });
  document.getElementById("jnyRailNextBtn").addEventListener("click", () => {
    const total = getJournalPages().length;
    scrollRailToPage(Math.min(total - 1, activePageIndex + 1), { smooth: true });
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

    jnyChaptersList.innerHTML = pages
      .map((p, idx) =>
        p.hasVideo
          ? `
      <article id="jny-chapter-${escapeHtml(p.id)}" class="jny-page-card is-intro-card ${escapeHtml(p.theme || "theme-intro")}" data-page-idx="${idx}" tabindex="0" role="button" aria-label="Open Journal Page ${escapeHtml(p.code)}: ${escapeHtml(p.label)}">
        <div class="jny-page-art" aria-hidden="true">${getPageThemeArt(p.theme)}</div>
        <div class="jny-page-sheen" aria-hidden="true"></div>
        <div class="jny-page-spine" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="jny-page-inner is-intro-inner">
          <div class="jny-page-top">
            <span class="jny-page-num">PAGE ${escapeHtml(p.code)}</span>
            <span class="jny-page-open-hint">Open page &#8599;</span>
          </div>
          ${buildIntroMediaHtml(false)}
        </div>
      </article>`
          : `
      <article id="jny-chapter-${escapeHtml(p.id)}" class="jny-page-card ${escapeHtml(p.theme || "theme-intro")}" data-page-idx="${idx}" tabindex="0" role="button" aria-label="Open Journal Page ${escapeHtml(p.code)}: ${escapeHtml(p.label)}">
        <div class="jny-page-art" aria-hidden="true">${getPageThemeArt(p.theme)}</div>
        <div class="jny-page-sheen" aria-hidden="true"></div>
        <div class="jny-page-spine" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="jny-page-inner">
          <div class="jny-page-top">
            <span class="jny-page-num">PAGE ${escapeHtml(p.code)}</span>
            <span class="jny-page-date">${escapeHtml(p.dateTag || "")}</span>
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
            ${(p.highlights || []).slice(0, 3).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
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

    jnyFilterTabs.querySelectorAll("[data-jny-page-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-jny-page-tab"));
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

    wireVideoMuteControls(jnyChaptersList);
    wirePageRailInteractions();
    wireReaderDragAndScroll();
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
  window.addEventListener("resize", () => {
    if (journalOpen && !journalOpen.classList.contains("hidden")) {
      applyPageRailTransforms(0);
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
