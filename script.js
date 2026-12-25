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

  // 7. TRUE 3D SPLIT-DEPTH PARTICLE SPHERE (ORBITING BEHIND + IN FRONT OF ARMS-FOLDED PORTRAIT!)
  const spFront = document.getElementById('sphere-canvas');
  const spBack = document.getElementById('sphere-back');
  if (spFront) {
    const fCtx = spFront.getContext('2d');
    const bCtx = spBack ? spBack.getContext('2d') : null;
    const W = spFront.width;
    const H = spFront.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = 176;
    const N = 86;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push({
        x: Math.cos(theta) * rad,
        y,
        z: Math.sin(theta) * rad,
        color: COLORS[i % COLORS.length],
        size: 3.0 + (i % 4) * 1.1,
      });
    }
    let rotY = 0;
    let rotX = 0.22;
    let targetX = 0.22;
    spFront.addEventListener('mousemove', (e) => {
      const rect = spFront.getBoundingClientRect();
      targetX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.85;
    });

    const drawParticle = (ctx, p) => {
      const alpha = 0.24 + (p.z + 1) * 0.38;
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.z > 0.15 ? 9 : 4;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, p.size * p.scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawSphere = () => {
      fCtx.clearRect(0, 0, W, H);
      if (bCtx) {
        bCtx.clearRect(0, 0, W, H);
        const g = bCtx.createRadialGradient(cx, cy, 24, cx, cy, R + 42);
        g.addColorStop(0, 'rgba(230, 169, 82, 0.28)');
        g.addColorStop(0.58, 'rgba(217, 119, 54, 0.10)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        bCtx.fillStyle = g;
        bCtx.beginPath();
        bCtx.arc(cx, cy, R + 42, 0, Math.PI * 2);
        bCtx.fill();
      }

      rotY += 0.0065;
      rotX += (targetX - rotX) * 0.04;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = pts.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const scale = 420 / (420 - z2 * R);
        return { sx: cx + x1 * R * scale, sy: cy + y2 * R * scale, z: z2, scale, color: p.color, size: p.size };
      }).sort((a, b) => a.z - b.z);

      projected.forEach((p) => {
        if (p.z < 0 && bCtx) drawParticle(bCtx, p);
        else drawParticle(fCtx, p);
      });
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
})();
