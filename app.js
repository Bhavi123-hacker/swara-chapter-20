/* ============================================================
   SWARA — CHAPTER 20 | PURE INTERACTIVE STORY ENGINE (12 CHAPTERS)
   ============================================================ */

(() => {
  "use strict";

  const D = window.SWARA_DATA;
  const TOTAL = D.CHAPTER_META.length; // 12

  // -------------------- WEB AUDIO SYNTHESIZER --------------------
  const SoundFX = (() => {
    let ctx = null;
    let enabled = false;
    let melodyTimer = null;

    const NOTES = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, C5: 523.25 };
    const MELODY = [
      ["C4", 260], ["C4", 180], ["D4", 420], ["C4", 420], ["F4", 420], ["E4", 750],
      ["C4", 260], ["C4", 180], ["D4", 420], ["C4", 420], ["G4", 420], ["F4", 750],
      ["C4", 260], ["C4", 180], ["C5", 420], ["A4", 420], ["F4", 420], ["E4", 420], ["D4", 720],
      ["Bb4", 260], ["Bb4", 180], ["A4", 420], ["F4", 420], ["G4", 420], ["F4", 880],
    ];

    function ensureCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === "suspended") ctx.resume();
    }

    function tone(freq, dur = 0.25, type = "sine", gainVal = 0.08) {
      if (!enabled) return;
      ensureCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      g.gain.setValueAtTime(gainVal, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    }

    function startMusic() {
      stopMusic();
      let idx = 0;
      function step() {
        if (!enabled) return;
        const [n, d] = MELODY[idx % MELODY.length];
        tone(NOTES[n], d / 1000, "triangle", 0.04);
        idx++;
        melodyTimer = setTimeout(step, d + 40);
      }
      step();
    }

    function stopMusic() {
      if (melodyTimer) { clearTimeout(melodyTimer); melodyTimer = null; }
    }

    return {
      toggle() {
        enabled = !enabled;
        if (enabled) { ensureCtx(); startMusic(); } else { stopMusic(); }
        return enabled;
      },
      chime() {
        tone(523.25, 0.22, "sine", 0.09);
        setTimeout(() => tone(659.25, 0.24, "sine", 0.08), 80);
        setTimeout(() => tone(783.99, 0.35, "sine", 0.08), 160);
      },
      pop() {
        if (!enabled) return;
        ensureCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.11);
        g.gain.setValueAtTime(0.15, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + 0.12);
      },
      wish() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => tone(f, 0.4, "triangle", 0.09), i * 90));
      },
    };
  })();

  // -------------------- GLOBAL CANVAS FX ENGINE --------------------
  const FX = (() => {
    const canvas = document.getElementById("fx-canvas");
    const ctx = canvas.getContext("2d");
    const particles = [];
    let continuous = false;
    let rafId = null;
    const COLORS = ["#ff5f9e", "#fde047", "#34d399", "#60a5fa", "#c084fc", "#fb7185", "#ffffff"];

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    window.addEventListener("resize", resize);
    resize();

    function add(p) { particles.push(p); if (!rafId) loop(); }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (continuous && Math.random() < 0.32) {
        add({
          x: Math.random() * canvas.width, y: -12,
          vx: (Math.random() - 0.5) * 1.5, vy: 2 + Math.random() * 2.4,
          size: 5 + Math.random() * 5, color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rot: Math.random() * 6.28, vRot: (Math.random() - 0.5) * 0.12,
          life: 1, decay: 0.003, gravity: 0.02, shape: Math.random() > 0.35 ? "rect" : "circle",
        });
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= 0.99; p.rot += p.vRot; p.life -= p.decay;
        if (p.life <= 0 || p.y > canvas.height + 40) { particles.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        if (p.shape === "heart") { ctx.font = `${p.size * 2}px serif`; ctx.fillText("💖", -p.size, p.size / 2); }
        else if (p.shape === "petal") { ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2); ctx.fill(); }
        else if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55); }
        ctx.restore();
      }
      if (particles.length > 0 || continuous) rafId = requestAnimationFrame(loop); else rafId = null;
    }

    return {
      burstConfetti(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 55) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2, s = 2.5 + Math.random() * 8;
          add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3.5, size: 6 + Math.random() * 5, color: COLORS[Math.floor(Math.random() * COLORS.length)], rot: Math.random() * 6.28, vRot: (Math.random() - 0.5) * 0.25, life: 1, decay: 0.013, gravity: 0.18, shape: Math.random() > 0.3 ? "rect" : "circle" });
        }
      },
      burstHearts(x, y, count = 28) {
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2, s = 2 + Math.random() * 6;
          add({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, size: 8 + Math.random() * 5, color: "#fb7185", rot: 0, vRot: 0.04, life: 1, decay: 0.015, gravity: 0.1, shape: "heart" });
        }
      },
      burstPetals(x, y, count = 22) {
        const pc = ["#e11d48", "#fb7185", "#fda4af", "#f43f5e"];
        for (let i = 0; i < count; i++) {
          add({ x: x + (Math.random() - 0.5) * 80, y: y + (Math.random() - 0.5) * 40, vx: (Math.random() - 0.5) * 3.5, vy: -2 - Math.random() * 3, size: 7 + Math.random() * 5, color: pc[Math.floor(Math.random() * pc.length)], rot: Math.random() * 3.14, vRot: 0.1, life: 1, decay: 0.01, gravity: 0.08, shape: "petal" });
        }
      },
      setContinuous(val) { continuous = val; if (val && !rafId) loop(); },
    };
  })();

  // -------------------- BUILD 12 STORY CHAPTERS --------------------
  const root = document.getElementById("scenes-root");

  function chapterMarkup(idx) {
    const nextBtn = idx < TOTAL - 1 ? `<button class="btn-primary-pink next-btn" data-next="${idx + 1}">Continue ✨</button>` : "";

    switch (idx) {
      case 0: return `
        <div class="scene-inner">
          <span class="pill-tag">SWARA · CHAPTER 20</span>
          <div class="portal-ring"><div class="portal-20">20</div><small style="letter-spacing:0.12em;font-size:0.68rem;">SWARA'S DAY</small></div>
          <div>
            <p class="subtitle-muted">Some people make the world a little more magical...</p>
            <h1 class="title-serif title-lg" style="margin-top:8px;">And then there's <span style="color:var(--gold)">SWARA</span>.</h1>
          </div>
          <button class="btn-primary-pink" id="ch1-enter">ENTER CHAPTER 20 ✨</button>
        </div>`;

      case 1: return `
        <div class="scene-inner">
          <h2 class="title-serif title-lg title-pink">Your birthday surprise<br/>starts here 💘</h2>
          <svg class="heart-target-svg" id="heart-target" viewBox="0 0 120 110" width="132" height="122">
            <path d="M60 100 C60 100 10 68 10 34 C10 16 24 4 40 4 C50 4 56 10 60 17 C64 10 70 4 80 4 C96 4 110 16 110 34 C110 68 60 100 60 100 Z" fill="#e11d48"/>
          </svg>
          <div class="bow-interactive-area" id="bow-area">
            <svg viewBox="0 0 220 160" width="210" height="150">
              <path d="M 35 90 Q 110 45 185 90" fill="none" stroke="#f59e0b" stroke-width="9" stroke-linecap="round"/>
              <path id="bowstring" d="M 35 90 L 110 90 L 185 90" fill="none" stroke="#9d174d" stroke-width="2.5"/>
              <g id="arrow-group"><line x1="110" y1="16" x2="110" y2="112" stroke="#e11d48" stroke-width="4"/><path d="M110 6 L102 18 L118 18 Z" fill="#e11d48"/></g>
            </svg>
            <div class="pull-meter"><div class="pull-meter-fill" id="pull-meter-fill"></div></div>
            <p class="subtitle-muted" id="ch2-msg">Pull back the bow (or tap) to begin 💘</p>
          </div>
        </div>`;

      case 2: return `
        <div class="scene-inner" id="ch3-stage" style="cursor:pointer;">
          <div class="yay-20-glow">20</div>
          <div>
            <h2 class="title-serif" style="font-size:2.7rem;">It's your birthday!</h2>
            <p class="hand-gold" style="font-size:2.1rem;margin-top:8px;">Yay!!! 🎉✨</p>
          </div>
          ${nextBtn}
        </div>`;

      case 3: return `
        <div class="scene-inner">
          <div style="text-align:left;width:100%;">
            <p style="color:#db2777;font-weight:600;">it's officially your day</p>
            <h2 class="title-serif title-pink" style="font-size:2.3rem;">Happy Birthday,<br/>Swara</h2>
            <p style="font-style:italic;margin-top:6px;">And somehow, you are <strong>2</strong> already ✨</p>
          </div>
          <div class="bouquet-art" id="bouquet-art" title="Tap for petals!">
            <svg viewBox="0 0 240 240" width="215" height="215">
              <polygon points="65,115 175,115 148,225 92,225" fill="#f3d5c8"/>
              <circle cx="95" cy="85" r="22" fill="#dc2626"/><circle cx="145" cy="85" r="22" fill="#dc2626"/>
              <circle cx="120" cy="68" r="25" fill="#e11d48"/><circle cx="80" cy="112" r="20" fill="#be123c"/>
              <circle cx="160" cy="112" r="20" fill="#be123c"/><circle cx="120" cy="105" r="24" fill="#f43f5e"/>
              <polygon points="72,135 168,135 145,225 95,225" fill="#fce7dc"/>
              <rect x="85" y="172" width="70" height="10" rx="4" fill="#db2777"/>
            </svg>
          </div>
          ${nextBtn}
        </div>`;

      case 4: return `
        <div class="scene-inner">
          <div><span class="pill-tag">LEVEL 20 UNLOCKED 👑</span><h2 class="title-serif title-lg">The Story of 20 Years</h2></div>
          <div class="stats-grid">
            <div class="stat-box"><strong class="ch5-num" data-target="20">0</strong><span>YEARS</span></div>
            <div class="stat-box"><strong class="ch5-num" data-target="7305">0</strong><span>DAYS</span></div>
            <div class="stat-box"><strong class="ch5-num" data-target="175320">0</strong><span>HOURS</span></div>
            <div class="stat-box"><strong>∞</strong><span>SMILES</span></div>
          </div>
          ${nextBtn}
        </div>`;

      case 5: return `
        <div class="scene-inner" id="cake-tap-area" style="cursor:pointer;">
          <h2 class="title-serif title-lg">Cake First. Obviously. 🎂</h2>
          <svg viewBox="0 0 240 200" width="225" height="185">
            <ellipse cx="120" cy="186" rx="95" ry="10" fill="#be185d"/>
            <rect x="42" y="134" width="156" height="48" rx="10" fill="#fde8c8"/>
            <rect x="42" y="134" width="156" height="16" rx="8" fill="#ec4899"/>
            <rect x="64" y="92" width="112" height="42" rx="10" fill="#fde8c8"/>
            <rect x="64" y="92" width="112" height="14" rx="7" fill="#f43f5e"/>
            <rect x="86" y="56" width="68" height="36" rx="9" fill="#fde8c8"/>
            <rect x="86" y="56" width="68" height="13" rx="6" fill="#ff5f9e"/>
            <rect x="116" y="28" width="8" height="28" rx="3" fill="#fb7185"/>
            <circle cx="120" cy="20" r="8" fill="#fde047"/>
          </svg>
          <p class="hand-gold" id="ch6-wish">Tap anywhere &amp; make a wish 🕯️</p>
          ${nextBtn}
        </div>`;

      case 6: return `
        <div class="scene-inner" style="justify-content:flex-start;gap:10px;">
          <div><h2 class="title-serif title-lg">Pop the Balloons 🎈</h2><p class="subtitle-muted" id="ch7-sub">4 reasons are waiting inside. One pop at a time.</p></div>
          <div class="balloons-rack" id="ch7-rack">
            ${["#a855f7","#22c55e","#eab308","#f43f5e"].map((col, i) => `
              <button class="balloon-btn" data-idx="${i}" aria-label="Pop balloon ${i+1}">
                <svg viewBox="0 0 70 110" width="56" height="90"><ellipse cx="35" cy="36" rx="26" ry="32" fill="${col}"/><path d="M35 68 Q30 88 36 108" stroke="#fcd34d" stroke-width="2" fill="none"/></svg>
              </button>`).join("")}
          </div>
          <div class="reasons-list" id="ch7-reasons">
            ${D.BALLOON_REASONS.map((r, i) => `<div class="reason-card" data-idx="${i}"><strong style="color:var(--gold);font-size:0.68rem;">REASON NO. ${i+1} 🎈</strong><p>${r}</p></div>`).join("")}
          </div>
          <div style="margin-top:auto;">${nextBtn}</div>
        </div>`;

      case 7: {
        const photos = Object.values(D.photoManifest);
        return `
        <div class="scene-inner">
          <div><h2 class="title-serif title-lg">Remember these? 📸</h2><p class="subtitle-muted">All 16 memories · Swipe, tap or use arrows</p></div>
          <div class="polaroid-viewport" id="polaroid-viewport">
            <div class="polaroid-track" id="polaroid-track">
              ${photos.map((p, i) => `
                <div class="polaroid-card${i === 0 ? " focused" : ""}" data-pidx="${i}" style="--tilt:${p.tilt}">
                  <div class="polaroid-img-wrap"><img src="${p.src}" alt="${p.caption}" loading="lazy"/></div>
                  <div class="polaroid-caption">${p.caption}</div>
                </div>`).join("")}
            </div>
          </div>
          <div class="row-actions">
            <button class="btn-glass-sm" id="mem-prev">← Prev</button>
            <span id="mem-counter" style="font-size:0.8rem;font-weight:700;">1 / ${photos.length}</span>
            <button class="btn-glass-sm" id="mem-next">Next →</button>
          </div>
          ${nextBtn}
        </div>`;
      }

      case 8: return `
        <div class="scene-inner">
          <div><span class="pill-tag" id="r20-prog">REASON 1 / 20</span><h2 class="title-serif title-lg">20 Reasons You're Iconic ✨</h2></div>
          <div style="width:100%;min-height:165px;padding:24px;border-radius:22px;background:linear-gradient(135deg,rgba(255,95,158,0.25),rgba(147,51,234,0.25));border:1px solid rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;">
            <p id="r20-text" style="font-family:var(--font-serif);font-size:1.25rem;line-height:1.38;"></p>
          </div>
          <div class="row-actions"><button class="btn-glass-sm" id="r20-prev">← Prev</button><button class="btn-glass-sm" id="r20-next">Next →</button>${nextBtn}</div>
        </div>`;

      case 9: return `
        <div class="scene-inner" style="justify-content:center;gap:14px;">
          <div id="wm-env-stage" style="display:flex;flex-direction:column;align-items:center;gap:14px;">
            <h2 class="title-serif title-lg">Before this ends, Swara ...</h2>
            <p class="subtitle-muted">A letter from Watermelon is waiting inside.</p>
            <div class="envelope-body" id="wm-env"><div class="envelope-flap"></div><div class="envelope-pocket"></div><div class="wax-seal">W</div></div>
            <p class="subtitle-muted pulse-soft">👆 Open when you are ready 💌</p>
          </div>
          <div id="wm-letter-wrap" class="hidden" style="width:100%;display:flex;flex-direction:column;gap:10px;align-items:center;">
            <div class="letter-paper">
              <p style="font-weight:700;color:#b45309;font-size:1.55rem;margin-bottom:8px;">Dear Swara,</p>
              <div id="wm-typed" style="white-space:pre-wrap;"></div>
              <p id="wm-sign" class="hidden" style="margin-top:12px;font-weight:700;color:#b45309;">All my love,<br/>— Watermelon 🎂</p>
            </div>
            <div class="row-actions"><button class="btn-glass-sm" id="wm-skip">Read All ⚡</button>${nextBtn}</div>
          </div>
        </div>`;

      case 10: return `
        <div class="scene-inner">
          <div><span class="pill-tag">SQUAD GUESTBOOK 💬</span><h2 class="title-serif title-lg">Wishes for Swara 🧡</h2><p class="subtitle-muted">Tap any sealed envelope to open its personal letter</p></div>
          <div class="gb-envelopes-grid" id="gb-envelopes-grid"></div>
          <button class="btn-primary-pink next-btn" data-next="11">Grand Finale 🎉</button>
        </div>`;

      case 11: return `
        <div class="scene-inner">
          <div><h2 class="title-serif" style="font-size:2.35rem;">HAPPY BIRTHDAY</h2><p class="hand-gold" style="font-size:2.15rem;">Swara — Chapter 20! 👑</p></div>
          <svg viewBox="0 0 180 190" width="160" height="170">
            <polygon points="90,10 68,50 112,50" fill="#f472b6"/><circle cx="90" cy="8" r="6" fill="#fde047"/>
            <circle cx="55" cy="60" r="18" fill="#b48464"/><circle cx="125" cy="60" r="18" fill="#b48464"/>
            <ellipse cx="90" cy="86" rx="42" ry="36" fill="#c69574"/>
            <circle cx="72" cy="82" r="4.5" fill="#1f1410"/><circle cx="108" cy="82" r="4.5" fill="#1f1410"/>
            <ellipse cx="90" cy="95" rx="15" ry="12" fill="#f3d5bf"/><ellipse cx="90" cy="90" rx="6" ry="4" fill="#3f271e"/>
            <ellipse cx="90" cy="145" rx="38" ry="34" fill="#b48464"/>
            <rect x="66" y="128" width="48" height="40" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
            <rect x="86" y="128" width="8" height="40" fill="#60a5fa"/>
          </svg>
          <p style="font-size:0.88rem;opacity:0.86;">Made with love, just for you — <strong>Watermelon</strong> 🧡</p>
          <div class="row-actions">
            <button class="btn-primary-pink" id="btn-replay">Replay 🔄</button>
            <button class="btn-glass-sm" data-jump="10">Guestbook 💬</button>
            <button class="btn-glass-sm" data-jump="7">Photo Album 📸</button>
          </div>
        </div>`;

      default: return "";
    }
  }

  D.CHAPTER_META.forEach((meta, idx) => {
    const sec = document.createElement("section");
    sec.className = `scene theme-${meta.theme} ${meta.enterAnim}${idx === 0 ? " active" : ""}`;
    sec.id = `scene-${idx}`;
    sec.dataset.theme = meta.theme;
    sec.innerHTML = chapterMarkup(idx);
    root.appendChild(sec);
  });

  // -------------------- NAVIGATION & DRAWER --------------------
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const hud = document.getElementById("story-hud");
  const progressFill = document.getElementById("hud-progress-fill");
  const chapterLabel = document.getElementById("hud-chapter-label");
  const drawer = document.getElementById("chapter-drawer");
  const drawerList = document.getElementById("drawer-list");
  let current = 0;

  const acts = {};
  D.CHAPTER_META.forEach((m) => { if (!acts[m.act]) acts[m.act] = []; acts[m.act].push(m); });
  Object.entries(acts).forEach(([actName, items]) => {
    const grp = document.createElement("div");
    grp.innerHTML = `<div class="drawer-act-title">${actName}</div>`;
    const grid = document.createElement("div");
    grid.className = "drawer-act-grid";
    items.forEach((m) => {
      const btn = document.createElement("button");
      btn.className = "drawer-item";
      btn.dataset.idx = m.id;
      btn.innerHTML = `<span class="d-num">${m.id + 1}</span><span>${m.title}</span>`;
      btn.addEventListener("click", () => { drawer.classList.add("hidden"); goTo(m.id); });
      grid.appendChild(btn);
    });
    grp.appendChild(grid);
    drawerList.appendChild(grp);
  });

  function goTo(index) {
    if (index < 0 || index >= TOTAL) return;
    current = index;
    scenes.forEach((sc, i) => sc.classList.toggle("active", i === index));
    drawerList.querySelectorAll(".drawer-item").forEach((d) => d.classList.toggle("active", Number(d.dataset.idx) === index));

    const meta = D.CHAPTER_META[index];
    hud.classList.toggle("light-hud", meta.theme === "light" || meta.theme === "cream");
    progressFill.style.width = `${((index + 1) / TOTAL) * 100}%`;
    chapterLabel.textContent = `${index + 1} / ${TOTAL} · ${meta.title}`;

    FX.setContinuous(index === TOTAL - 1);
    if (index === 2) {
      document.getElementById("ch3-stage").classList.add("shake-it");
      setTimeout(() => FX.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 70), 180);
    }
    if (index === 4) runCh5Counters();
    if (index === TOTAL - 1) setTimeout(() => FX.burstConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 85), 200);
  }

  document.getElementById("btn-prev").addEventListener("click", () => goTo(current - 1));
  document.getElementById("btn-next-top").addEventListener("click", () => goTo(current + 1));
  document.getElementById("btn-chapter-map").addEventListener("click", () => drawer.classList.toggle("hidden"));
  document.getElementById("btn-close-drawer").addEventListener("click", () => drawer.classList.add("hidden"));

  document.querySelectorAll(".next-btn").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); SoundFX.chime(); goTo(Number(b.dataset.next)); }));
  document.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.jump))));
  document.getElementById("btn-sound").addEventListener("click", () => { document.getElementById("sound-icon").textContent = SoundFX.toggle() ? "🔊" : "🔇"; });

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("guestbook-modal").classList.contains("hidden")) { if (e.key === "Escape") closeGuestbookLetter(); return; }
    if (e.key === "ArrowRight") goTo(current + 1);
    if (e.key === "ArrowLeft") goTo(current - 1);
  });

  // Mobile swipe
  let swipeX = 0;
  document.getElementById("story-stage").addEventListener("touchstart", (e) => { swipeX = e.touches[0].clientX; }, { passive: true });
  document.getElementById("story-stage").addEventListener("touchend", (e) => {
    if (current === 7) return;
    const dx = e.changedTouches[0].clientX - swipeX;
    if (dx < -65) goTo(current + 1);
    if (dx > 65) goTo(current - 1);
  }, { passive: true });

  // -------------------- INTERACTIONS --------------------
  document.getElementById("ch1-enter").addEventListener("click", () => {
    SoundFX.chime(); FX.burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 45); goTo(1);
  });

  // Ch 2 Bow
  const bowArea = document.getElementById("bow-area");
  const bowstring = document.getElementById("bowstring");
  const arrowGroup = document.getElementById("arrow-group");
  const pullFill = document.getElementById("pull-meter-fill");
  const heartTarget = document.getElementById("heart-target");
  let pulling = false, startY = 0, pullAmt = 0, shotFired = false;

  function updateBow(p) {
    const c = Math.max(0, Math.min(50, p));
    bowstring.setAttribute("d", `M 35 90 Q 110 ${90 + c * 1.4} 185 90`);
    arrowGroup.setAttribute("transform", `translate(0, ${c * 0.8})`);
    pullFill.style.width = `${(c / 50) * 100}%`;
  }
  function shootBow() {
    if (shotFired) return;
    shotFired = true;
    bowstring.setAttribute("d", "M 35 90 L 110 90 L 185 90");
    let y = 0;
    const fly = () => {
      y -= 18;
      arrowGroup.setAttribute("transform", `translate(0, ${y})`);
      if (y > -200) requestAnimationFrame(fly);
      else {
        const r = heartTarget.getBoundingClientRect();
        heartTarget.classList.add("hit");
        SoundFX.chime();
        FX.burstHearts(r.left + r.width / 2, r.top + r.height / 2, 32);
        document.getElementById("ch2-msg").textContent = "Direct hit! 💘";
        setTimeout(() => goTo(2), 550);
      }
    };
    requestAnimationFrame(fly);
  }
  bowArea.addEventListener("pointerdown", (e) => { if (!shotFired) { pulling = true; startY = e.clientY; pullAmt = 0; bowArea.setPointerCapture(e.pointerId); } });
  bowArea.addEventListener("pointermove", (e) => { if (pulling && !shotFired) { pullAmt = Math.max(0, e.clientY - startY); updateBow(pullAmt); } });
  bowArea.addEventListener("pointerup", () => { if (!pulling || shotFired) return; pulling = false; if (pullAmt >= 18 || pullAmt < 6) shootBow(); else updateBow(0); });

  // Ch 4 Bouquet
  document.getElementById("bouquet-art").addEventListener("click", (e) => { SoundFX.chime(); FX.burstPetals(e.clientX, e.clientY, 26); });

  // Ch 5 Counters
  let ch5Ran = false;
  function runCh5Counters() {
    if (ch5Ran) return;
    ch5Ran = true;
    document.querySelectorAll(".ch5-num").forEach((el) => {
      const target = Number(el.dataset.target);
      let c = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const t = setInterval(() => { c += step; if (c >= target) { el.textContent = target.toLocaleString(); clearInterval(t); } else el.textContent = c.toLocaleString(); }, 25);
    });
  }

  // Ch 6 Cake
  document.getElementById("cake-tap-area").addEventListener("click", (e) => {
    if (e.target.closest(".next-btn")) return;
    SoundFX.wish();
    document.getElementById("ch6-wish").textContent = "Happy Birthday, Swara! Wish Sent ✨🎂";
    FX.burstConfetti(e.clientX, e.clientY, 65);
  });

  // Ch 7 Balloons
  let bPopped = 0;
  document.querySelectorAll("#ch7-rack .balloon-btn").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.classList.contains("popped")) return;
      const idx = b.dataset.idx, r = b.getBoundingClientRect();
      SoundFX.pop(); FX.burstConfetti(r.left + r.width / 2, r.top + 30, 32);
      b.classList.add("popped");
      document.querySelector(`#ch7-reasons .reason-card[data-idx="${idx}"]`).classList.add("visible");
      bPopped++;
      if (bPopped === 4) document.getElementById("ch7-sub").textContent = "Still nowhere near all the reasons ✨";
    });
  });

  // Ch 8 Memory Gallery (16 photos, single use)
  const pTrack = document.getElementById("polaroid-track");
  const pCards = Array.from(pTrack.children);
  let pIdx = 0;
  function focusPhoto(i) {
    pIdx = Math.max(0, Math.min(pCards.length - 1, i));
    pCards.forEach((c, idx) => c.classList.toggle("focused", idx === pIdx));
    pCards[pIdx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    document.getElementById("mem-counter").textContent = `${pIdx + 1} / ${pCards.length}`;
  }
  pCards.forEach((c, i) => c.addEventListener("click", () => focusPhoto(i)));
  document.getElementById("mem-prev").addEventListener("click", () => focusPhoto(pIdx - 1));
  document.getElementById("mem-next").addEventListener("click", () => focusPhoto(pIdx + 1));

  // Ch 9 20 Reasons
  let r20Idx = 0;
  function renderR20() {
    document.getElementById("r20-prog").textContent = `REASON ${r20Idx + 1} / 20`;
    document.getElementById("r20-text").textContent = D.TWENTY_REASONS[r20Idx];
  }
  renderR20();
  document.getElementById("r20-prev").addEventListener("click", () => { r20Idx = (r20Idx - 1 + 20) % 20; renderR20(); SoundFX.pop(); });
  document.getElementById("r20-next").addEventListener("click", () => { r20Idx = (r20Idx + 1) % 20; renderR20(); SoundFX.pop(); });

  // Ch 10 Watermelon Exact Letter
  let wmTimer = null;
  const fullWmText = D.WATERMELON_LETTER_PARAGRAPHS.join("\n\n");
  function finishWm() {
    if (wmTimer) clearTimeout(wmTimer);
    document.getElementById("wm-typed").textContent = fullWmText;
    document.getElementById("wm-sign").classList.remove("hidden");
    document.getElementById("wm-skip").classList.add("hidden");
  }
  document.getElementById("wm-env").addEventListener("click", () => {
    document.getElementById("wm-env").classList.add("opening");
    SoundFX.chime();
    setTimeout(() => {
      document.getElementById("wm-env-stage").classList.add("hidden");
      document.getElementById("wm-letter-wrap").classList.remove("hidden");
      let i = 0;
      const target = document.getElementById("wm-typed");
      target.textContent = "";
      function step() {
        if (i < fullWmText.length) { target.textContent += fullWmText[i++]; wmTimer = setTimeout(step, 18); }
        else finishWm();
      }
      step();
    }, 500);
  });
  document.getElementById("wm-skip").addEventListener("click", finishWm);

  // Ch 11 Squad Guestbook
  const gbGrid = document.getElementById("gb-envelopes-grid");
  const gbModal = document.getElementById("guestbook-modal");
  let gbTimer = null;

  function renderGuestbook() {
    gbGrid.innerHTML = "";
    D.WISHES_WALL.forEach((w) => {
      const card = document.createElement("button");
      card.className = "gb-env-card";
      card.innerHTML = `
        <span class="gb-env-icon">💌</span>
        <span class="gb-env-name">${w.name}</span>
      `;
      card.addEventListener("click", () => openGuestbookLetter(w));
      gbGrid.appendChild(card);
    });
  }

  function openGuestbookLetter(w) {
    if (gbTimer) clearTimeout(gbTimer);
    document.getElementById("gb-sender-badge").textContent = "💌 BIRTHDAY LETTER";
    document.getElementById("gb-sender-name").textContent = w.name;
    const body = document.getElementById("gb-message-body");
    const heart = document.getElementById("gb-heart-end");
    body.classList.toggle("has-hindi", /[\u0900-\u097F]/.test(w.message));
    body.textContent = "";
    heart.classList.add("hidden");
    gbModal.classList.remove("hidden");
    SoundFX.chime();

    setTimeout(() => {
      let i = 0;
      function type() {
        if (i < w.message.length) { body.textContent += w.message[i++]; gbTimer = setTimeout(type, 24); }
        else heart.classList.remove("hidden");
      }
      type();
    }, 550);
  }

  function closeGuestbookLetter() {
    if (gbTimer) clearTimeout(gbTimer);
    gbModal.classList.add("hidden");
  }
  document.getElementById("gb-close-btn").addEventListener("click", closeGuestbookLetter);
  renderGuestbook();

  // Ch 12 Replay
  document.getElementById("btn-replay").addEventListener("click", () => {
    shotFired = false; heartTarget.classList.remove("hit"); updateBow(0); arrowGroup.setAttribute("transform", "translate(0,0)");
    bPopped = 0; document.querySelectorAll("#ch7-rack .balloon-btn").forEach((b) => b.classList.remove("popped"));
    document.querySelectorAll("#ch7-reasons .reason-card").forEach((c) => c.classList.remove("visible"));
    goTo(0);
  });
})();
