(() => {
  'use strict';

  // Warm luxury palette matching Espresso × Champagne Gold × Burnt Copper × Ivory
  const COLORS = ['#f5d79b', '#e6a952', '#d97736', '#faf5ec', '#c2854b', '#8aa38c'];

  // 1. PRELOADER ORBITAL SPARKS
  const preloader = document.getElementById('preloader');
  const pCanvas = document.getElementById('preloader-canvas');
  let preloaderRunning = true;

  if (pCanvas) {
    const ctx = pCanvas.getContext('2d');
    const size = 210;
    pCanvas.width = size * 2;
    pCanvas.height = size * 2;
    ctx.scale(2, 2);
    const orbs = Array.from({ length: 14 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 14,
      dist: 64 + (i % 3) * 13,
      speed: 0.026 + (i % 4) * 0.005,
      color: COLORS[i % COLORS.length],
      r: 2.6 + (i % 3) * 1.1,
    }));
    const drawPreloader = () => {
      if (!preloaderRunning) return;
      ctx.clearRect(0, 0, size, size);
      orbs.forEach((o) => {
        o.angle += o.speed;
        const x = size / 2 + Math.cos(o.angle) * o.dist;
        const y = size / 2 + Math.sin(o.angle) * o.dist;
        ctx.save();
        ctx.fillStyle = o.color;
        ctx.shadowColor = o.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, y, o.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(drawPreloader);
    };
    drawPreloader();
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('done');
      preloaderRunning = false;
      runSwarmBuilder();
    }, 620);
  });
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('done')) {
      preloader.classList.add('done');
      preloaderRunning = false;
      runSwarmBuilder();
    }
  }, 1900);

  // 2. SUBTLE WARM AMBER SPARKS ON REVEAL
  const sCanvas = document.getElementById('swarm-canvas');
  let sCtx = null;
  let sparks = [];
  const resizeSparks = () => {
    if (!sCanvas) return;
    sCanvas.width = window.innerWidth;
    sCanvas.height = window.innerHeight;
    sCtx = sCanvas.getContext('2d');
  };
  resizeSparks();
  window.addEventListener('resize', resizeSparks);

  function spawnSparkBurst(count = 8, targetY = null) {
    if (!sCanvas) return;
    for (let i = 0; i < count; i++) {
      sparks.push({
        x: Math.random() * window.innerWidth,
        y: targetY !== null ? targetY + (Math.random() - 0.5) * 160 : Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 4.2,
        vy: -1.0 - Math.random() * 2.8,
        life: 1,
        decay: 0.015 + Math.random() * 0.012,
        color: COLORS[i % COLORS.length],
        r: 1.8 + Math.random() * 2.4,
      });
    }
  }

  const animateSparks = () => {
    if (sCtx && sparks.length > 0) {
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
      sparks = sparks.filter((p) => p.life > 0.02);
      sparks.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.life -= p.decay;
        sCtx.save();
        sCtx.globalAlpha = Math.max(0, p.life * 0.8);
        sCtx.fillStyle = p.color;
        sCtx.shadowColor = p.color;
        sCtx.shadowBlur = 8;
        sCtx.beginPath();
        sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        sCtx.fill();
        sCtx.restore();
      });
    } else if (sCtx) {
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
    }
    requestAnimationFrame(animateSparks);
  };
  animateSparks();

  // 3. CRISP 3-LAYER EDITORIAL PARALLAX (ALL-TIME ARMS-FOLDED HERO — ZERO GHOSTING)
  const heroSec = document.getElementById('home');
  const heroSubject = document.getElementById('heroSubject');
  const heroWordBack = document.getElementById('heroWordBack');
  const heroWordFront = document.getElementById('heroWordFront');
  const heroCopy = document.getElementById('heroCopy');
  const heroGlow = document.getElementById('heroGlow');
  const scrollCue = document.getElementById('scrollCue');

  let ticking = false;
  const applyHeroParallax = () => {
    ticking = false;
    if (!heroSec || !heroSubject) return;
    const vh = Math.max(1, window.innerHeight || 800);
    const p = Math.min(1, Math.max(0, window.scrollY / vh));
    const isDesktop = window.innerWidth > 1024;

    if (isDesktop) {
      if (heroWordBack) {
        heroWordBack.style.transform = `translateX(-50%) translateY(${p * 72}px)`;
        heroWordBack.style.opacity = `${1 - p * 0.75}`;
      }
      if (heroWordFront) {
        heroWordFront.style.transform = `translateX(${-p * 64}px)`;
        heroWordFront.style.opacity = `${1 - p * 0.85}`;
      }
      heroSubject.style.transform = `translateY(${p * 42}px) scale(${1 - p * 0.04})`;
      heroSubject.style.opacity = `${1 - p * 0.45}`;
      if (heroCopy) {
        heroCopy.style.transform = `translateY(${-p * 34}px)`;
        heroCopy.style.opacity = `${1 - p * 0.78}`;
      }
      if (heroGlow) heroGlow.style.opacity = `${1 - p * 0.35}`;
    } else {
      if (heroWordBack) { heroWordBack.style.transform = 'translateX(-50%)'; heroWordBack.style.opacity = ''; }
      if (heroWordFront) { heroWordFront.style.transform = ''; heroWordFront.style.opacity = ''; }
      if (heroCopy) { heroCopy.style.transform = ''; heroCopy.style.opacity = ''; }
      if (heroGlow) heroGlow.style.opacity = '';
      heroSubject.style.transform = '';
      heroSubject.style.opacity = '';
    }

    if (scrollCue) scrollCue.style.opacity = p > 0.14 ? '0' : '1';
  };

  window.addEventListener('scroll', () => {
    if (isBuilding && window.scrollY > 40) clearBuilder();
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyHeroParallax);
    }
  }, { passive: true });
  window.addEventListener('resize', applyHeroParallax);
  applyHeroParallax();

  // 4. ACTIVE PILL NAVBAR
  const navLinks = Array.from(document.querySelectorAll('.pill-link'));
  const sections = ['home', 'about', 'work', 'stack', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => l.classList.toggle('active', l.dataset.sec === id));
        }
      });
    },
    { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
  );
  sections.forEach((s) => navObs.observe(s));

  // 5. SCROLL REVEAL + SUBTLE WIREFRAME TRACE + GOLDEN SPARK
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('in')) {
          const el = entry.target;
          el.classList.add('wf-flash');
          setTimeout(() => {
            el.classList.add('in');
            setTimeout(() => el.classList.remove('wf-flash'), 420);
          }, 80);
          const r = el.getBoundingClientRect();
          if (Math.random() < 0.45) spawnSparkBurst(3, Math.max(40, Math.min(window.innerHeight - 40, r.top)));
          revObs.unobserve(el);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

  // 6. ANIMATED 93.75% COUNTER
  const countEl = document.getElementById('countStat');
  if (countEl) {
    let counted = false;
    const cObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        const target = 93.75;
        const start = 62.0;
        const dur = 1250;
        const t0 = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          countEl.textContent = (start + (target - start) * eased).toFixed(2);
          if (t < 1) requestAnimationFrame(step);
          else countEl.textContent = '93.75';
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.4 });
    cObs.observe(countEl);
  }

  // 7. LIQUID-GOLD ORBITAL MEDALLION (ZERO BUBBLES OVER FACE!)
  const spFront = document.getElementById('sphere-canvas');
  const spBack = document.getElementById('sphere-back');
  if (spFront) {
    const fCtx = spFront.getContext('2d');
    const bCtx = spBack ? spBack.getContext('2d') : null;
    const W = spFront.width;
    const H = spFront.height;
    const cx = W / 2;
    const cy = H / 2;
    // Matches CSS .sphere-portrait (width: 68% -> radius = 0.34 * W = 156.4px)
    const portraitR = W * 0.34;
    const outerR = W * 0.43;

    // Soft ambient particles orbit STRICTLY in the outer ring BEHIND the medallion (never touch face!)
    const N = 46;
    const pts = [];
    for (let i = 0; i < N; i++) {
      pts.push({
        angle: (Math.PI * 2 * i) / N + Math.random() * 0.2,
        ring: portraitR + 22 + Math.random() * 44,
        speed: (0.002 + Math.random() * 0.0032) * (i % 2 === 0 ? 1 : -1),
        color: COLORS[i % COLORS.length],
        size: 1.8 + (i % 4) * 1.0,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    let speedBoost = 1;
    let targetBoost = 1;
    spFront.addEventListener('mouseenter', () => { targetBoost = 1.65; });
    spFront.addEventListener('mouseleave', () => { targetBoost = 1; });

    // Helper: organic molten liquid-gold flowing ribbon arc along the medallion border
    const drawLiquidArc = (ctx, baseR, startAng, arcLen, waveAmp, waveFreq, t, strokeW, isMain) => {
      const steps = 84;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const a = startAng + u * arcLen;
        const ripple =
          Math.sin(a * waveFreq + t * 2.4) * waveAmp +
          Math.cos(a * (waveFreq - 2) - t * 1.7) * (waveAmp * 0.45);
        const rr = baseR + ripple * Math.sin(u * Math.PI);
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const x0 = cx + Math.cos(startAng) * baseR;
      const y0 = cy + Math.sin(startAng) * baseR;
      const x1 = cx + Math.cos(startAng + arcLen) * baseR;
      const y1 = cy + Math.sin(startAng + arcLen) * baseR;
      const grad = ctx.createLinearGradient(x0, y0, x1, y1);
      if (isMain) {
        grad.addColorStop(0.0, 'rgba(230, 169, 82, 0)');
        grad.addColorStop(0.28, 'rgba(217, 119, 54, 0.72)');
        grad.addColorStop(0.65, 'rgba(245, 215, 155, 0.98)');
        grad.addColorStop(0.88, 'rgba(255, 248, 224, 1)');
        grad.addColorStop(1.0, 'rgba(230, 169, 82, 0)');
      } else {
        grad.addColorStop(0.0, 'rgba(217, 119, 54, 0)');
        grad.addColorStop(0.45, 'rgba(230, 169, 82, 0.65)');
        grad.addColorStop(0.85, 'rgba(245, 215, 155, 0.85)');
        grad.addColorStop(1.0, 'rgba(245, 215, 155, 0)');
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = strokeW;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowColor = isMain ? 'rgba(245, 200, 110, 0.92)' : 'rgba(217, 119, 54, 0.65)';
      ctx.shadowBlur = isMain ? 16 : 10;
      ctx.stroke();

      // Tiny gleaming liquid-gold droplet head at leading tip!
      if (isMain) {
        const tipA = startAng + arcLen * 0.88;
        const tipR = baseR + Math.sin(tipA * waveFreq + t * 2.4) * waveAmp * Math.sin(0.88 * Math.PI);
        const tx = cx + Math.cos(tipA) * tipR;
        const ty = cy + Math.sin(tipA) * tipR;
        ctx.beginPath();
        ctx.fillStyle = '#fff9e6';
        ctx.shadowColor = '#f5d79b';
        ctx.shadowBlur = 18;
        ctx.arc(tx, ty, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSphere = () => {
      speedBoost += (targetBoost - speedBoost) * 0.05;
      time += 0.014 * speedBoost;

      // 1. Back layer: soft warm aura + outer orbiting sparks (strictly OUTSIDE portrait circle!)
      if (bCtx) {
        bCtx.clearRect(0, 0, W, H);
        const g = bCtx.createRadialGradient(cx, cy, portraitR * 0.65, cx, cy, outerR + 30);
        g.addColorStop(0, 'rgba(230, 169, 82, 0.24)');
        g.addColorStop(0.55, 'rgba(217, 119, 54, 0.11)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        bCtx.fillStyle = g;
        bCtx.beginPath();
        bCtx.arc(cx, cy, outerR + 30, 0, Math.PI * 2);
        bCtx.fill();

        pts.forEach((p) => {
          p.angle += p.speed * speedBoost;
          const rWobble = p.ring + Math.sin(time * 1.4 + p.phase) * 5;
          const sx = cx + Math.cos(p.angle) * rWobble;
          const sy = cy + Math.sin(p.angle) * rWobble;
          bCtx.save();
          bCtx.globalAlpha = 0.28 + 0.35 * (0.5 + 0.5 * Math.sin(time * 2 + p.phase));
          bCtx.fillStyle = p.color;
          bCtx.shadowColor = p.color;
          bCtx.shadowBlur = 8;
          bCtx.beginPath();
          bCtx.arc(sx, sy, p.size, 0, Math.PI * 2);
          bCtx.fill();
          bCtx.restore();
        });
      }

      // 2. Front border layer ONLY: silky molten liquid-gold ring streams around medallion edge (face stays 100% CLEAR!)
      fCtx.clearRect(0, 0, W, H);

      // Subtle continuous hairline gold ring base
      fCtx.save();
      fCtx.beginPath();
      fCtx.arc(cx, cy, portraitR + 8, 0, Math.PI * 2);
      fCtx.strokeStyle = 'rgba(230, 169, 82, 0.18)';
      fCtx.lineWidth = 1.2;
      fCtx.stroke();
      fCtx.restore();

      // Primary molten liquid-gold wave stream
      fCtx.save();
      drawLiquidArc(fCtx, portraitR + 8, time * 1.15, Math.PI * 1.05, 3.2, 5, time, 3.2, true);
      fCtx.restore();

      // Counter-flowing secondary champagne-copper liquid stream
      fCtx.save();
      drawLiquidArc(fCtx, portraitR + 14, -time * 0.85 + Math.PI, Math.PI * 0.78, 2.4, 4, time + 1.4, 2.0, false);
      fCtx.restore();

      requestAnimationFrame(drawSphere);
    };
    drawSphere();
  }

  // 8. COPY EMAIL
  const copyBtn = document.getElementById('copyEmail');
  const copyTag = document.getElementById('copyTag');
  if (copyBtn && copyTag) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'shuraiqak2005@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          copyTag.textContent = 'Copied!';
          setTimeout(() => (copyTag.textContent = 'Copy'), 1800);
        }).catch(() => {
          window.location.href = `mailto:${email}`;
        });
      } else {
        window.location.href = `mailto:${email}`;
      }
    });
  }
  // 9. FIGMA / SWARM LIVE WIREFRAME BUILD SEQUENCE (EXACT VIDEO EFFECT!)
  const builderOverlay = document.getElementById('builder-overlay');
  const replayBtn = document.getElementById('replayBuild');
  let builderTimers = [];
  let isBuilding = false;

  const CURSOR_SVG = (color) =>
    `<svg viewBox="0 0 24 24" fill="${color}" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"><path d="M5 3l14 9-6.2 1.2L9.6 19.5 5 3z"/></svg>`;

  const AGENTS = [
    { name: 'architect', color: '#3b82f6' },
    { name: 'layout',    color: '#8b5cf6' },
    { name: 'placing',   color: '#f97316' },
    { name: 'type',      color: '#ec4899' },
    { name: 'style',     color: '#10b981' },
    { name: 'motion',    color: '#f59e0b' },
    { name: 'polish',    color: '#06b6d4' },
  ];

  function clearBuilder() {
    builderTimers.forEach((id) => clearTimeout(id));
    builderTimers = [];
    if (builderOverlay) {
      builderOverlay.innerHTML = '';
      builderOverlay.classList.remove('fade-out');
    }
    document.querySelectorAll('.build-wait, .build-wait-img, .build-wait-word').forEach((el) => {
      el.classList.remove('build-wait', 'build-wait-img', 'build-wait-word');
    });
    isBuilding = false;
  }

  function countHeroMetrics() {
    document.querySelectorAll('[data-hero-target]').forEach((el) => {
      const target = parseFloat(el.dataset.heroTarget || '0');
      const fmt = el.dataset.heroFmt || 'pad';
      const dur = 1150;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        if (fmt === 'dec') el.textContent = val.toFixed(2);
        else el.textContent = String(Math.round(val)).padStart(2, '0');
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = fmt === 'dec' ? target.toFixed(2) : String(Math.round(target)).padStart(2, '0');
      };
      requestAnimationFrame(tick);
    });
  }

  function runSwarmBuilder(forceReplay = false) {
    if (!builderOverlay) return;
    if (isBuilding && !forceReplay) return;
    if (window.scrollY > window.innerHeight * 0.45 && !forceReplay) return;

    clearBuilder();
    if (forceReplay && window.scrollY > 10) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    isBuilding = true;

    const specs = [
      { sel: '#heroWordBack span', tag: 'display',   color: '#3b82f6', kind: 'word', delay: 80  },
      { sel: '.avail-pill',        tag: 'badge',     color: '#8b5cf6', kind: 'el',   delay: 190 },
      { sel: '.hero-headline',     tag: 'h1',        color: '#3b82f6', kind: 'el',   delay: 320 },
      { sel: '.hero-desc',         tag: 'copy',      color: '#10b981', kind: 'el',   delay: 480 },
      { sel: '.hero-actions',      tag: 'cta',       color: '#f97316', kind: 'el',   delay: 640 },
      { sel: '#heroSubject',       tag: 'portrait',  color: '#3b82f6', kind: 'img',  delay: 520 },
      { sel: '.hero-metrics',      tag: 'metrics',   color: '#f59e0b', kind: 'el',   delay: 790 },
      { sel: '#heroWordFront',     tag: 'overlay',   color: '#ec4899', kind: 'el',   delay: 920 },
      { sel: '.pose-badge',        tag: 'status',    color: '#06b6d4', kind: 'el',   delay: 1020 },
    ];

    const targets = [];
    specs.forEach((sp) => {
      const el = document.querySelector(sp.sel);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width < 12 || r.height < 10) return;

      // Put element into initial wireframe-build state
      const imgEl = sp.kind === 'img' ? el.querySelector('img') : null;
      if (sp.kind === 'img' && imgEl) imgEl.classList.add('build-wait-img');
      else if (sp.kind === 'word') el.classList.add('build-wait-word');
      else el.classList.add('build-wait');

      // Draw crisp 1px Figma bounding box + tag + live pixel dimensions
      const frame = document.createElement('div');
      frame.className = 'wf-frame';
      const pad = sp.kind === 'word' ? 4 : 6;
      frame.style.left = `${Math.max(2, r.left - pad)}px`;
      frame.style.top = `${Math.max(2, r.top - pad)}px`;
      frame.style.width = `${Math.min(window.innerWidth - 4, r.width + pad * 2)}px`;
      frame.style.height = `${r.height + pad * 2}px`;

      const tag = document.createElement('span');
      tag.className = 'wf-tag';
      tag.style.background = sp.color;
      tag.textContent = sp.tag;
      frame.appendChild(tag);

      if (r.width > 95 && window.innerWidth > 640) {
        const dim = document.createElement('span');
        dim.className = 'wf-dim';
        dim.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        frame.appendChild(dim);
      }

      builderOverlay.appendChild(frame);
      targets.push({ sp, el, imgEl, frame, rect: r });
    });

    // Spawn 7 multiplayer cursors around the edges
    const cursors = AGENTS.map((ag, idx) => {
      const c = document.createElement('div');
      c.className = 'swarm-cursor';
      c.innerHTML = `${CURSOR_SVG(ag.color)}<span class="swarm-pill" style="background:${ag.color}">${ag.name}</span>`;
      const startX = idx % 2 === 0 ? -40 + idx * 80 : window.innerWidth - 60 - idx * 35;
      const startY = (idx / AGENTS.length) * window.innerHeight * 0.8 + 40;
      c.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
      c.style.opacity = '0';
      builderOverlay.appendChild(c);
      return c;
    });

    // Fade cursors in & animate each cursor onto its target box to "build" the page!
    builderTimers.push(setTimeout(() => {
      cursors.forEach((c) => (c.style.opacity = '1'));
      countHeroMetrics();
    }, 40));

    targets.forEach((t, idx) => {
      const cur = cursors[idx % cursors.length];
      const tx = Math.max(12, Math.min(window.innerWidth - 80, t.rect.left + t.rect.width * (0.25 + (idx % 3) * 0.25)));
      const ty = Math.max(18, Math.min(window.innerHeight - 40, t.rect.top + t.rect.height * (0.3 + (idx % 2) * 0.35)));

      // Show wireframe frame first
      builderTimers.push(setTimeout(() => {
        t.frame.classList.add('show');
        if (cur) cur.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }, t.sp.delay));

      // Lock element in (reveal filled word / sharp portrait / crisp copy)
      builderTimers.push(setTimeout(() => {
        t.frame.classList.add('locked');
        if (t.sp.kind === 'img' && t.imgEl) t.imgEl.classList.remove('build-wait-img');
        else if (t.sp.kind === 'word') t.el.classList.remove('build-wait-word');
        else t.el.classList.remove('build-wait');
      }, t.sp.delay + 520));
    });

    // Cleanly dissolve all wireframe guides & cursors after the build completes!
    builderTimers.push(setTimeout(() => {
      builderOverlay.classList.add('fade-out');
      spawnSparkBurst(14);
    }, 2050));

    builderTimers.push(setTimeout(() => {
      clearBuilder();
    }, 2650));
  }

  if (replayBtn) {
    replayBtn.addEventListener('click', () => runSwarmBuilder(true));
  }

  // 10. EVERY-SECTION SCROLL-DRIVEN FIGMA / SWARM BUILDER (DOCUMENT-LOCKED!)
  const scrollLayer = document.getElementById('scroll-swarm-layer');
  const sectionCooldown = new WeakMap();

  const SECTION_TARGETS = [
    { sec: '#about',     items: ['.section-meta', '.about-lead', '.af-row', '.pillar-card'], tags: ['section', 'h2', 'focus', 'card'] },
    { sec: '#work',      items: ['.work-header', '.work-featured', '.work-row'],             tags: ['header', 'featured', 'project'] },
    { sec: '#results',   items: ['.results-left', '.big-stat', '.timeline'],                 tags: ['impact', 'metric', 'timeline'] },
    { sec: '.manifesto', items: ['.display-title', '.quote-tilt'],                            tags: ['headline', 'quote'] },
    { sec: '#stack',     items: ['.stack-header', '.tool-card'],                             tags: ['section', 'toolkit'] },
    { sec: '#contact',   items: ['.contact-left', '#sphere-canvas'],                         tags: ['contact', '3d-sphere'] },
  ];

  function runSectionSwarm(secEl, cfg) {
    if (!scrollLayer || !secEl) return;
    const now = performance.now();
    const last = sectionCooldown.get(secEl) || 0;
    if (now - last < 2600) return;
    sectionCooldown.set(secEl, now);

    // Sync overlay height to full document height
    scrollLayer.style.height = `${document.documentElement.scrollHeight}px`;

    const els = [];
    cfg.items.forEach((sel, sIdx) => {
      secEl.querySelectorAll(sel).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 20 && r.height > 16) {
          els.push({ el, tag: cfg.tags[sIdx] || 'block', color: AGENTS[(els.length + sIdx) % AGENTS.length].color });
        }
      });
    });
    // Also support direct match when selector includes section class itself (e.g. .manifesto .display-title)
    if (els.length === 0) {
      cfg.items.forEach((sel, sIdx) => {
        document.querySelectorAll(sel).forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width > 20 && r.height > 16) {
            els.push({ el, tag: cfg.tags[sIdx] || 'block', color: AGENTS[els.length % AGENTS.length].color });
          }
        });
      });
    }
    if (els.length === 0) return;

    // Limit to 7 elements per section burst so animation stays razor-snappy
    const batch = els.slice(0, 7);
    const sx = window.scrollX || 0;
    const sy = window.scrollY || 0;

    const frames = [];
    const cursors = [];

    // Spawn 3-4 multiplayer cursors near the section edges in document coordinates
    const curCount = Math.min(4, Math.max(2, batch.length));
    const secRect = secEl.getBoundingClientRect();
    for (let i = 0; i < curCount; i++) {
      const ag = AGENTS[(i + Math.floor(now) % AGENTS.length) % AGENTS.length];
      const c = document.createElement('div');
      c.className = 'swarm-cursor abs';
      c.innerHTML = `${CURSOR_SVG(ag.color)}<span class="swarm-pill" style="background:${ag.color}">${ag.name}</span>`;
      const startX = i % 2 === 0 ? Math.max(10, secRect.left + sx - 16) : Math.min(document.documentElement.scrollWidth - 80, secRect.right + sx - 40);
      const startY = Math.max(20, secRect.top + sy + (i / curCount) * Math.min(340, secRect.height));
      c.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
      c.style.opacity = '0';
      scrollLayer.appendChild(c);
      cursors.push(c);
    }

    requestAnimationFrame(() => {
      cursors.forEach((c) => (c.style.opacity = '1'));
    });

    batch.forEach((item, idx) => {
      const r = item.el.getBoundingClientRect();
      const pad = 4;
      const fx = Math.max(2, r.left + sx - pad);
      const fy = Math.max(2, r.top + sy - pad);
      const fw = Math.min(document.documentElement.scrollWidth - 6, r.width + pad * 2);
      const fh = r.height + pad * 2;

      const frame = document.createElement('div');
      frame.className = 'wf-frame abs';
      frame.style.left = `${fx}px`;
      frame.style.top = `${fy}px`;
      frame.style.width = `${fw}px`;
      frame.style.height = `${fh}px`;

      const tag = document.createElement('span');
      tag.className = 'wf-tag';
      tag.style.background = item.color;
      tag.textContent = item.tag;
      frame.appendChild(tag);

      if (r.width > 110 && window.innerWidth > 640) {
        const dim = document.createElement('span');
        dim.className = 'wf-dim';
        dim.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        frame.appendChild(dim);
      }

      scrollLayer.appendChild(frame);
      frames.push(frame);

      const delay = idx * 110;
      const cur = cursors[idx % cursors.length];
      setTimeout(() => {
        frame.classList.add('show');
        if (cur) {
          const tx = Math.max(12, Math.min(document.documentElement.scrollWidth - 90, fx + fw * (0.22 + (idx % 3) * 0.24)));
          const ty = fy + fh * (0.28 + (idx % 2) * 0.34);
          cur.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        }
      }, delay);

      setTimeout(() => {
        frame.classList.add('locked');
      }, delay + 420);
    });

    // Cleanly fade & remove section overlay nodes after ~1.6s
    const totalMs = batch.length * 110 + 900;
    setTimeout(() => {
      frames.forEach((f) => f.classList.add('fade-gone'));
      cursors.forEach((c) => c.classList.add('fade-gone'));
    }, totalMs);
    setTimeout(() => {
      frames.forEach((f) => f.remove());
      cursors.forEach((c) => c.remove());
    }, totalMs + 560);
  }

  // Observe every section on BOTH scroll down AND scroll back up!
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cfg = SECTION_TARGETS.find((t) => entry.target.matches(t.sec));
          if (cfg) runSectionSwarm(entry.target, cfg);
        }
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
  );
  SECTION_TARGETS.forEach((t) => {
    const el = document.querySelector(t.sec);
    if (el) secObs.observe(el);
  });

  // 11. TOP MOLTEN-GOLD SCROLL PROGRESS BAR
  const progressBar = document.getElementById('scrollProgress');
  const updateProgress = () => {
    if (!progressBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progressBar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // 12. MOUSE-TRACKING WARM SPOTLIGHT ON CARDS
  document.querySelectorAll('.work-featured, .work-row, .pillar-card, .tool-card, .af-row').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // 13. LIVE BENGALURU (IST) CLOCK
  const clockEl = document.getElementById('istClock');
  const tickClock = () => {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());
      clockEl.textContent = `${fmt.toUpperCase()} IST`;
    } catch {
      clockEl.textContent = 'IST';
    }
  };
  tickClock();
  setInterval(tickClock, 30000);

  // 14. RECRUITER BRIEF ONE-CLICK COPY
  const RECRUITER_BRIEF =
    'Shuraique Ahmed Kamal — Software & Full-Stack Developer | AI, Data Science & Applied Security\n' +
    'Location: Bengaluru, India (Open to Remote) | B.E. CSE (Data Science), AITM (VTU, 2023–2027, 7.5 CGPA)\n' +
    'Highlights: 2 live Razorpay+Shiprocket stores (creamishglow.com, koreanglowbeauty.in), RetinaXAI (0.9244 ROC-AUC), ILMS, Face Vault.\n' +
    'Email: shuraiqak2005@gmail.com | Portfolio: https://shuraique.github.io/portfolio/ | GitHub: https://github.com/shuraique | LinkedIn: https://www.linkedin.com/in/shuraiq-ahmed';

  const copyText = (text, onDone) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => {});
    }
  };
  const briefBtn = document.getElementById('copyBrief');
  if (briefBtn) {
    briefBtn.addEventListener('click', () => {
      copyText(RECRUITER_BRIEF, () => {
        const orig = briefBtn.textContent;
        briefBtn.textContent = 'Brief Copied ✓';
        spawnSparkBurst(10);
        setTimeout(() => (briefBtn.textContent = orig), 2200);
      });
    });
  }

  // 15. COMMAND PALETTE (CTRL+K / ⌘K)
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const openCmd = document.getElementById('openCmd');
  const toggleCmd = (show) => {
    if (!cmdBackdrop) return;
    cmdBackdrop.hidden = !show;
  };
  if (openCmd) openCmd.addEventListener('click', () => toggleCmd(true));
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener('click', (e) => {
      if (e.target === cmdBackdrop) toggleCmd(false);
    });
    cmdBackdrop.querySelectorAll('[data-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.cmd || '';
        toggleCmd(false);
        if (act.startsWith('scroll:')) {
          const el = document.querySelector(act.slice(7));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else if (act.startsWith('open:')) {
          window.open(act.slice(5), '_blank', 'noopener');
        } else if (act === 'copy-email') {
          copyText('shuraiqak2005@gmail.com', () => spawnSparkBurst(8));
        } else if (act === 'copy-brief') {
          copyText(RECRUITER_BRIEF, () => spawnSparkBurst(12));
        } else if (act === 'replay') {
          runSwarmBuilder(true);
        }
      });
    });
  }
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      toggleCmd(cmdBackdrop ? cmdBackdrop.hidden : false);
    } else if (e.key === 'Escape') {
      toggleCmd(false);
      closeCase();
    }
  });

  // 16. INTERACTIVE CASE STUDY DOSSIER DRAWER
  const CASES = {
    retinaxai: {
      meta: 'CASE STUDY · EXPLAINABLE AI',
      title: 'RetinaXAI',
      metrics: ['0.9244 DME ROC-AUC', '85.76% Accuracy', '93.75% ≥G3 Recall', '6/6 Tests Passed'],
      problem: 'Diabetic Retinopathy and Macular Edema require rapid screening, yet black-box predictions lack clinician trust and fail to guide follow-up triage.',
      bullets: [
        'Engineered a multi-task EfficientNet-B3 model with Ben Graham normalization, class-weighted CrossEntropy (5-grade DR), and BCEWithLogits (binary DME) trained on 1,548 IDRiD scans (1,053 / 186 / 309).',
        'Integrated 4-panel Grad-CAM overlays, a non-retinal input gatekeeper (R/B ≥ 1.35), configurable screening thresholds, and 6-language UI including RTL Arabic & Urdu.',
        'Delivered automated clinical follow-up recommendations and passed 6/6 automated verification checks.',
      ],
      stack: ['PyTorch', 'timm', 'EfficientNet-B3', 'Grad-CAM', 'CLAHE', 'OpenCV', 'Streamlit', 'Flask'],
      links: [{ label: 'View GitHub Repo ↗', href: 'https://github.com/shuraique/RetinaXAI', primary: true }],
    },
    creamish: {
      meta: 'CASE STUDY · LIVE E-COMMERCE',
      title: 'Creamish Glow',
      metrics: ['Live Commercial Store', 'Razorpay Verified', 'Auto Admin Labels', 'Order Email Flow'],
      problem: 'Direct-to-consumer skincare stores lose hours manually generating courier labels, confirming orders, and reconciling payment statuses.',
      bullets: [
        'Designed and shipped a fast, responsive live storefront (creamishglow.com) handling catalog discovery, cart management, and checkout.',
        'Integrated Razorpay payment verification and Shiprocket APIs to automate shipment creation, tracking, and instant shipping-label delivery directly to admin.',
        'Implemented automated transactional order emails keeping both customers and store operators updated in real time.',
      ],
      stack: ['HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Razorpay', 'Shiprocket', 'Email Automation'],
      links: [
        { label: 'Visit Live Store ↗', href: 'https://creamishglow.com/', primary: true },
        { label: 'Showcase Repo ↗', href: 'https://github.com/shuraique/creamish-glow' },
      ],
    },
    koreanglow: {
      meta: 'CASE STUDY · LIVE E-COMMERCE',
      title: 'KoreanGlow Beauty',
      metrics: ['Live Commercial Store', 'Razorpay Payments', 'Shiprocket APIs', 'Zero Secret Leaks'],
      problem: 'Growing beauty brands need a reliable, mobile-first checkout experience backed by automated fulfillment and customer communications.',
      bullets: [
        'Built and deployed a production K-beauty storefront (koreanglowbeauty.in) with end-to-end cart, checkout, and order processing.',
        'Connected Razorpay checkout verification, Shiprocket courier automation with automatic admin shipping labels, and automated order email notifications.',
        'Kept private store backend & API credentials strictly off public GitHub, publishing a clean showcase repository.',
      ],
      stack: ['HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Razorpay', 'Shiprocket', 'Email Automation'],
      links: [
        { label: 'Visit Live Store ↗', href: 'https://koreanglowbeauty.in/', primary: true },
        { label: 'Showcase Repo ↗', href: 'https://github.com/shuraique/koreanglow-beauty' },
      ],
    },
    ilms: {
      meta: 'CASE STUDY · FULL-STACK WEB APP',
      title: 'ILMS — Library System',
      metrics: ['Member / Librarian / Admin', '100 Seeded Books', 'FIFO Queues', 'INR 5/day Fines'],
      problem: 'Manual library circulation tracking struggles with overdue fine calculation, multi-role permissions, and fair book reservation ordering.',
      bullets: [
        'Architected a Flask + SQLite backend paired with a Vite frontend communicating over REST JSON APIs with cookie sessions and CORS origin allow-listing.',
        'Implemented multi-field search (title, author, category, ISBN), 7-day loan issuing/returns, FIFO reservation queues, and automated overdue fine calculation.',
        'Built dedicated Member, Librarian (/librarian), and Admin (/admin) operational dashboards with Gunicorn and Pytest setup.',
      ],
      stack: ['Python', 'Flask', 'SQLite', 'Vite', 'REST JSON APIs', 'Gunicorn', 'Pytest'],
      links: [{ label: 'View GitHub Repo ↗', href: 'https://github.com/shuraique/ilms', primary: true }],
    },
    facevault: {
      meta: 'CASE STUDY · SOLO SECURITY BUILD',
      title: 'Face Vault',
      metrics: ['Solo End-to-End', 'OpenCV SFace', 'Local Encryption', 'Groq Q&A'],
      problem: 'Sensitive personal documents often sit unprotected on local drives or get uploaded to third-party cloud lockers.',
      bullets: [
        'Built a privacy-first biometric vault entirely end-to-end protecting local files and folders behind face enrollment and OpenCV SFace verification.',
        'Implemented in-place local encryption with an accessible interface (keyboard controls and reduced-motion support).',
        'Added a Groq-powered Ask workflow enabling fast Q&A over retrieved document snippets.',
      ],
      stack: ['Python', 'Streamlit', 'OpenCV SFace', 'HTML/CSS/JS', 'Groq API'],
      links: [{ label: 'View GitHub Repo ↗', href: 'https://github.com/shuraique/face-vault', primary: true }],
    },
  };

  const caseBackdrop = document.getElementById('caseBackdrop');
  const caseClose = document.getElementById('caseClose');
  function closeCase() {
    if (caseBackdrop) caseBackdrop.hidden = true;
  }
  function openCase(key) {
    const c = CASES[key];
    if (!c || !caseBackdrop) return;
    document.getElementById('caseMeta').textContent = c.meta;
    document.getElementById('caseTitle').textContent = c.title;
    document.getElementById('caseProblem').textContent = c.problem;
    document.getElementById('caseMetrics').innerHTML = c.metrics.map((m) => `<span>${m}</span>`).join('');
    document.getElementById('caseBullets').innerHTML = c.bullets.map((b) => `<li>${b}</li>`).join('');
    document.getElementById('caseStack').innerHTML = c.stack.map((s) => `<span>${s}</span>`).join('');
    document.getElementById('caseActions').innerHTML = c.links
      .map((l) => `<a class="${l.primary ? 'btn-gold' : 'btn-line'}" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`)
      .join('');
    caseBackdrop.hidden = false;
  }
  if (caseClose) caseClose.addEventListener('click', closeCase);
  if (caseBackdrop) {
    caseBackdrop.addEventListener('click', (e) => {
      if (e.target === caseBackdrop) closeCase();
    });
  }
  document.querySelectorAll('.case-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCase(btn.dataset.case);
    });
  });
})();
