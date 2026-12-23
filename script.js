(() => {
  'use strict';

  const COLORS = ['#ff2e2e', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#a855f7'];

  // 1. PRELOADER RADIATING CURSOR SPRITES + WIREFRAME BUILD
  const preloader = document.getElementById('preloader');
  const pCanvas = document.getElementById('preloader-canvas');
  let preloaderRunning = true;

  if (pCanvas) {
    const ctx = pCanvas.getContext('2d');
    const size = 220;
    pCanvas.width = size * 2;
    pCanvas.height = size * 2;
    ctx.scale(2, 2);
    const sprites = Array.from({ length: 14 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 14,
      dist: 62 + (i % 3) * 14,
      speed: 0.032 + (i % 4) * 0.006,
      color: COLORS[i % COLORS.length],
    }));
    const drawPreloader = () => {
      if (!preloaderRunning) return;
      ctx.clearRect(0, 0, size, size);
      sprites.forEach((s) => {
        s.angle += s.speed;
        const x = size / 2 + Math.cos(s.angle) * s.dist;
        const y = size / 2 + Math.sin(s.angle) * s.dist;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(s.angle + Math.PI / 2);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(4.5, 5);
        ctx.lineTo(0, 2.5);
        ctx.lineTo(-4.5, 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(drawPreloader);
    };
    drawPreloader();
  }

  window.addEventListener('load', () => {
    document.body.classList.add('wireframing');
    setTimeout(() => {
      if (preloader) preloader.classList.add('done');
      preloaderRunning = false;
      spawnSwarmBurst(18);
      setTimeout(() => document.body.classList.remove('wireframing'), 650);
    }, 850);
  });

  // Safety fallback in case load event fires slowly
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('done')) {
      preloader.classList.add('done');
      preloaderRunning = false;
      document.body.classList.remove('wireframing');
    }
  }, 2200);

  // 2. FLOATING CURSOR-SPRITE SWARM OVERLAY
  const sCanvas = document.getElementById('swarm-canvas');
  let sCtx = null;
  let particles = [];
  const resizeSwarm = () => {
    if (!sCanvas) return;
    sCanvas.width = window.innerWidth;
    sCanvas.height = window.innerHeight;
    sCtx = sCanvas.getContext('2d');
  };
  resizeSwarm();
  window.addEventListener('resize', resizeSwarm);

  function spawnSwarmBurst(count = 10, targetY = null) {
    if (!sCanvas) return;
    for (let i = 0; i < count; i++) {
      const x = Math.random() * window.innerWidth;
      const y = targetY !== null ? targetY + (Math.random() - 0.5) * 180 : Math.random() * window.innerHeight;
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 6.5,
        vy: (Math.random() - 0.5) * 5.0,
        rot: Math.random() * Math.PI * 2,
        life: 1,
        decay: 0.015 + Math.random() * 0.012,
        color: COLORS[i % COLORS.length],
        size: 6 + Math.random() * 4,
      });
    }
  }

  const animateSwarm = () => {
    if (sCtx && particles.length > 0) {
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
      particles = particles.filter((p) => p.life > 0.02);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.rot += 0.06;
        p.life -= p.decay;
        sCtx.save();
        sCtx.globalAlpha = Math.max(0, p.life);
        sCtx.translate(p.x, p.y);
        sCtx.rotate(p.rot);
        sCtx.fillStyle = p.color;
        sCtx.beginPath();
        sCtx.moveTo(0, -p.size);
        sCtx.lineTo(p.size * 0.65, p.size * 0.75);
        sCtx.lineTo(0, p.size * 0.35);
        sCtx.lineTo(-p.size * 0.65, p.size * 0.75);
        sCtx.closePath();
        sCtx.fill();
        sCtx.restore();
      });
    } else if (sCtx) {
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
    }
    requestAnimationFrame(animateSwarm);
  };
  animateSwarm();

  // 3. PINNED SCROLL-SCRUBBED ARMS-FOLD MORPH + DEPTH PARALLAX
  const heroSec = document.getElementById('home');
  const heroStage = document.getElementById('heroStage');
  const heroSubject = document.getElementById('heroSubject');
  const poseStand = document.getElementById('poseStand');
  const poseFold = document.getElementById('poseFold');
  const heroWord = document.getElementById('heroWord');
  const heroLeft = document.getElementById('heroLeft');
  const heroRight = document.getElementById('heroRight');
  const scrollCue = document.getElementById('scrollCue');

  const smoothstep = (edge0, edge1, x) => {
    const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  let ticking = false;
  const applyHeroFold = () => {
    ticking = false;
    if (!heroSec || !heroStage || !heroSubject) return;
    const totalScroll = Math.max(1, heroSec.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / totalScroll));

    // Phase 1 (0% -> 14%): Confident standing hero
    // Phase 2 (14% -> 56%): Silky smooth STANDING -> ARMS FOLDED morph!
    const foldT = smoothstep(0.14, 0.56, p);
    // Phase 3 (80% -> 100%): Graceful depth tuck into About section
    const exitT = smoothstep(0.80, 1.0, p);

    if (poseStand && poseFold) {
      poseStand.style.opacity = `${1 - foldT}`;
      poseFold.style.opacity = `${foldT}`;
      // Subtle matched breathing zoom as arms cross for real DSLR camera feel
      const microScale = 1 + foldT * 0.032;
      poseStand.style.transform = `scale(${microScale})`;
      poseFold.style.transform = `scale(${microScale})`;
    }

    const isDesktop = window.innerWidth > 1024;
    if (isDesktop) {
      heroSubject.style.transform = `perspective(1200px) translateY(${exitT * 42}px) rotateX(${exitT * 8}deg) scale(${1 + foldT * 0.03 - exitT * 0.08})`;
      heroSubject.style.opacity = `${1 - exitT * 0.72}`;

      if (heroWord) {
        heroWord.style.transform = `translateX(-50%) translateY(${p * 64}px) scale(${1 - foldT * 0.04 - exitT * 0.06})`;
        heroWord.style.opacity = `${1 - exitT * 0.85}`;
      }
      if (heroLeft) {
        heroLeft.style.transform = `translateX(${-exitT * 36}px) translateY(${-p * 16}px)`;
        heroLeft.style.opacity = `${1 - exitT * 0.85}`;
      }
      if (heroRight) {
        heroRight.style.transform = `translateX(${exitT * 36}px) translateY(${-p * 16}px)`;
        heroRight.style.opacity = `${1 - exitT * 0.85}`;
      }
    } else {
      heroSubject.style.transform = `scale(${1 + foldT * 0.02 - exitT * 0.05}) translateY(${exitT * 24}px)`;
      heroSubject.style.opacity = `${1 - exitT * 0.5}`;
    }

    if (scrollCue) {
      const cueSpan = scrollCue.querySelector('span');
      if (cueSpan) cueSpan.textContent = foldT > 0.65 ? 'CONTINUE' : 'SCROLL TO FOLD';
      scrollCue.style.opacity = p > 0.86 ? '0' : '1';
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyHeroFold);
    }
  }, { passive: true });
  applyHeroFold();

  // 4. STICKY PILL NAVBAR ACTIVE SECTION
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

  // 5. WIREFRAME REVEAL + MINI CURSOR BURST ON SCROLL
  const revealEls = document.querySelectorAll('.wf-reveal');
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('in')) {
          const el = entry.target;
          el.classList.add('wf-trace');
          const rect = el.getBoundingClientRect();
          if (Math.random() < 0.55) spawnSwarmBurst(4, Math.max(40, Math.min(window.innerHeight - 40, rect.top)));
          setTimeout(() => {
            el.classList.add('in');
            el.classList.remove('wf-trace');
          }, 90);
          revObs.unobserve(el);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revObs.observe(el));

  // 6. ANIMATED KPI COUNTER (93.75%)
  const countEl = document.getElementById('countStat');
  if (countEl) {
    let counted = false;
    const cObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        const target = 93.75;
        const start = 62.0;
        const dur = 1200;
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

  // 7. 3D MULTICOLORED CURSOR-PARTICLE SPHERE (CONTACT SECTION)
  const spCanvas = document.getElementById('sphere-canvas');
  if (spCanvas) {
    const ctx = spCanvas.getContext('2d');
    const W = spCanvas.width;
    const H = spCanvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = 162;
    const N = 84;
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
        size: 4.5 + (i % 4) * 1.4,
      });
    }
    let rotY = 0;
    let rotX = 0.28;
    let targetX = 0.28;
    spCanvas.addEventListener('mousemove', (e) => {
      const rect = spCanvas.getBoundingClientRect();
      targetX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
    });
    const drawSphere = () => {
      ctx.clearRect(0, 0, W, H);
      // Faint core crimson aura
      const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, R + 36);
      g.addColorStop(0, 'rgba(255,46,46,0.22)');
      g.addColorStop(0.65, 'rgba(220,38,38,0.06)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 36, 0, Math.PI * 2);
      ctx.fill();

      rotY += 0.008;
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
        const alpha = 0.25 + (p.z + 1) * 0.375;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.sx, p.sy);
        ctx.rotate(Math.atan2(p.sy - cy, p.sx - cx) + Math.PI / 2);
        ctx.fillStyle = p.color;
        const sz = p.size * p.scale;
        ctx.beginPath();
        ctx.moveTo(0, -sz);
        ctx.lineTo(sz * 0.65, sz * 0.72);
        ctx.lineTo(0, sz * 0.35);
        ctx.lineTo(-sz * 0.65, sz * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(drawSphere);
    };
    drawSphere();
  }

  // 8. COPY EMAIL BUTTON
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
})();
