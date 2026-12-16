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

  const skillBills = [];
  function spawnSkillBills(ox, oy, count = 24, skillLabel = null) {
    let pool = DATA.skillBills;
    if (skillLabel) {
      const m = DATA.skillBills.filter((b) => b.label.toLowerCase() === skillLabel.toLowerCase());
      pool = m.length
        ? m
        : [{ label: skillLabel.toUpperCase(), code: "SKL-01", value: "500", bg: "#F2ECFF", border: "#7C3AED", ink: "#4C1D95" }];
    }

    for (let i = 0; i < count; i++) {
      const sk = pool[Math.floor(Math.random() * pool.length)];
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const spd = 4.5 + Math.random() * 9.5;
      skillBills.push({
        x: ox + (Math.random() - 0.5) * 30,
        y: oy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * spd + (Math.random() - 0.5) * 3,
        vy: Math.sin(angle) * spd - 2,
        rot: (Math.random() - 0.5) * 0.6,
        rotV: (Math.random() - 0.5) * 0.08,
        phase: Math.random() * Math.PI * 2,
        tumble: Math.random() * Math.PI * 2,
        life: 0,
        maxLife: 165 + Math.random() * 75,
        sk,
      });
    }
  }

  function drawBill(b) {
    const fade = b.life > b.maxLife * 0.72 ? Math.max(0, 1 - (b.life - b.maxLife * 0.72) / (b.maxLife * 0.28)) : 1;
    const flipY = 0.4 + 0.6 * Math.abs(Math.cos(b.tumble));

    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(b.x, b.y);
    ctx.rotate(b.rot);
    ctx.scale(1, flipY);

    const w = 132;
    const h = 58;
    ctx.fillStyle = "rgba(31, 22, 51, 0.12)";
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 2, -h / 2 + 4, w, h, 8);
    ctx.fill();

    ctx.fillStyle = b.sk.bg;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, 8);
    ctx.fill();

    ctx.strokeStyle = b.sk.border;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 6);
    ctx.stroke();

    ctx.fillStyle = b.sk.border;
    ctx.font = "600 8px 'JetBrains Mono', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`★${b.sk.value}`, -w / 2 + 8, -h / 2 + 14);
    ctx.textAlign = "right";
    ctx.fillText(b.sk.code, w / 2 - 8, h / 2 - 8);

    ctx.fillStyle = b.sk.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${b.sk.label.length > 12 ? 9 : 11}px 'Inter', sans-serif`;
    ctx.fillText(b.sk.label, 0, 0);
    ctx.restore();
  }

  let tick = 0;
  function animateFx() {
    tick += 1;
    ctx.clearRect(0, 0, viewW, viewH);

    // Gentle side butterflies
    for (const b of butterflies) {
      b.angle += b.speed;
      const cx = b.side * viewW + Math.cos(b.angle) * b.rx;
      const cy = b.baseY * viewH + Math.sin(b.angle * 1.4) * b.ry;
      b.x += (cx - b.x) * 0.04;
      b.y += (cy - b.y) * 0.04;
      drawButterfly(b, tick);
    }

    // Fluttering skill banknotes
    for (let i = skillBills.length - 1; i >= 0; i--) {
      const b = skillBills[i];
      b.life += 1;
      b.phase += 0.1;
      b.tumble += 0.08;
      b.vy += 0.14;
      b.vx *= 0.985;
      b.vy *= 0.985;
      b.x += b.vx + Math.sin(b.phase) * 1.3;
      b.y += b.vy;
      b.rot += b.rotV;
      drawBill(b);
      if (b.life >= b.maxLife || b.y > viewH + 100) skillBills.splice(i, 1);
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
          const r = btn.getBoundingClientRect();
          spawnSkillBills(r.left + r.width / 2, r.top, 26);
        } else if (prop.action === "friend") {
          openFriendModal(prop.target);
        } else if (prop.action === "case") {
          openCaseModal(prop.target);
        } else if (prop.action === "journal") {
          document.getElementById("journalSection").scrollIntoView({ behavior: "smooth" });
          openJournalSpread();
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

  // ==================== INTERACTIVE 2-PAGE JOURNAL ====================
  const journalClosed = document.getElementById("journalClosed");
  const journalOpen = document.getElementById("journalOpen");

  function openJournalSpread() {
    journalClosed.classList.add("hidden");
    journalOpen.classList.remove("hidden");
  }

  document.getElementById("openJournalBtn").addEventListener("click", openJournalSpread);
  document.getElementById("closeJournalBtn").addEventListener("click", () => {
    journalOpen.classList.add("hidden");
    journalClosed.classList.remove("hidden");
  });

  function renderJournalContents() {
    const storylineEl = document.getElementById("storylineArc");
    if (storylineEl && DATA.journalStoryline) {
      storylineEl.innerHTML = DATA.journalStoryline
        .map(
          (beat) => `
        <article class="story-beat">
          <div class="story-beat-head">
            <span class="story-chapter">${escapeHtml(beat.chapter)}</span>
            <span class="story-period">${escapeHtml(beat.period)}</span>
          </div>
          <h4 class="story-title">${escapeHtml(beat.title)}</h4>
          <p class="story-text">${escapeHtml(beat.story)}</p>
          ${
            beat.linkUrl
              ? `<div class="story-links-row">
                  <a class="journal-chip-link" href="${escapeHtml(beat.linkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(beat.linkLabel)} &#8599;</a>
                </div>`
              : ""
          }
        </article>`
        )
        .join("");
    }

    document.getElementById("pathTimeline").innerHTML = DATA.path
      .map(
        (p) => `
      <div class="path-row">
        <div>
          <div class="path-role">${escapeHtml(p.role)}</div>
          <div class="path-org">${escapeHtml(p.org)} · ${escapeHtml(p.highlight)}</div>
          ${
            p.link || p.modalId
              ? `<div class="path-item-actions">
                  ${p.link ? `<a class="journal-chip-link" href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.linkLabel || "View Link")} &#8599;</a>` : ""}
                  ${p.modalId ? `<button class="path-detail-btn" type="button" data-open-case="${escapeHtml(p.modalId)}">Details &#8599;</button>` : ""}
                </div>`
              : ""
          }
        </div>
        <div class="path-period">${escapeHtml(p.period)}</div>
      </div>`
      )
      .join("");

    const spotlightEl = document.getElementById("designSpotlight");
    if (spotlightEl && DATA.designSpotlight) {
      const sp = DATA.designSpotlight;
      spotlightEl.innerHTML = `
        <div class="spotlight-badge-row">
          <span class="spotlight-badge">${escapeHtml(sp.badge)}</span>
          <span class="story-period">${escapeHtml(sp.period)}</span>
        </div>
        <h4 class="spotlight-title">${escapeHtml(sp.title)}</h4>
        <p class="spotlight-desc">${escapeHtml(sp.summary)}</p>
        <div class="process-steps">
          ${sp.steps
            .map(
              (s) => `
            <div class="process-step">
              <div class="process-step-num">${escapeHtml(s.n)}</div>
              <div class="process-step-title">${escapeHtml(s.title)}</div>
              <div class="process-step-desc">${escapeHtml(s.desc)}</div>
            </div>`
            )
            .join("")}
        </div>
        <div class="spotlight-actions">
          <a class="spotlight-primary-btn" href="${escapeHtml(sp.figmaUrl)}" target="_blank" rel="noopener noreferrer">Open FST in Figma &#8599;</a>
          <button class="path-detail-btn" type="button" data-open-case="${escapeHtml(sp.modalId)}">Full Sphere3Verse Story &#8599;</button>
        </div>`;
    }

    const linksEl = document.getElementById("journalLinksList");
    if (linksEl && DATA.journalLinks) {
      linksEl.innerHTML = DATA.journalLinks
        .map(
          (item) => `
        <div class="jlink-card">
          <div class="jlink-main">
            <span class="jlink-tag">${escapeHtml(item.badge)}</span>
            <div class="jlink-title">${escapeHtml(item.title)}</div>
            <div class="jlink-meta">${escapeHtml(item.meta)}</div>
          </div>
          <div class="jlink-actions">
            ${item.modalId ? `<button class="path-detail-btn" type="button" data-open-case="${escapeHtml(item.modalId)}">Story</button>` : ""}
            <a class="journal-chip-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open &#8599;</a>
          </div>
        </div>`
        )
        .join("");
    }

    document.getElementById("certCardsList").innerHTML = DATA.certifications
      .map((c) => {
        const inner = `
          <div>
            <div class="cert-title">${escapeHtml(c.title)}</div>
            <div class="cert-meta">${escapeHtml(c.issuer)} · ${escapeHtml(c.tag)}</div>
          </div>
          ${c.url ? `<span class="cert-arrow" aria-hidden="true">&#8599;</span>` : ""}`;
        return c.url
          ? `<a class="cert-item cert-item-link" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
          : `<div class="cert-item">${inner}</div>`;
      })
      .join("");

    bindCaseTriggers(journalOpen);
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
        showToast(`${sk} skill note tossed!`);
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
        <button id="mTossBtn" class="btn-soft-pill" type="button">&#128184; Toss Skill Bills</button>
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
    if (e.key === "Escape") detailModal.classList.add("hidden");
  });

  // ==================== GLOBAL BUTTONS ====================
  document.getElementById("navTossBillsBtn").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnSkillBills(r.left + r.width / 2, r.bottom + 10, 26);
  });

  document.getElementById("skillsRainAllBtn").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    spawnSkillBills(r.left + r.width / 2, r.top, 34);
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
