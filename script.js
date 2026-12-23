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
      spawnSparkBurst(16);
    }, 780);
  });
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('done')) {
      preloader.classList.add('done');
      preloaderRunning = false;
    }
  }, 2000);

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

  // 3. EDITORIAL 3-LAYER DEPTH PARALLAX + STANDING -> ARMS FOLDED SCROLL MORPH
  const heroSec = document.getElementById('home');
  const heroSubject = document.getElementById('heroSubject');
  const poseStand = document.getElementById('poseStand');
  const poseFold = document.getElementById('poseFold');
  const poseLabel = document.getElementById('poseLabel');
  const heroWordBack = document.getElementById('heroWordBack');
  const heroWordFront = document.getElementById('heroWordFront');
  const heroCopy = document.getElementById('heroCopy');
  const heroGlow = document.getElementById('heroGlow');
  const scrollCue = document.getElementById('scrollCue');
  const scrollCueTxt = document.getElementById('scrollCueTxt');

  const smoothstep = (e0, e1, x) => {
    const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  let ticking = false;
  const applyHeroScroll = () => {
    ticking = false;
    if (!heroSec || !heroSubject) return;
    const total = Math.max(1, heroSec.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / total));

    // Smooth Standing -> Arms Folded morph between 14% and 56% scroll
    const foldT = smoothstep(0.14, 0.56, p);
    // Graceful depth exit between 80% and 100%
    const exitT = smoothstep(0.80, 1.0, p);

    if (poseStand && poseFold) {
      poseStand.style.opacity = `${1 - foldT}`;
      poseFold.style.opacity = `${foldT}`;
      const dolly = 1 + foldT * 0.036;
      poseStand.style.transform = `scale(${dolly})`;
      poseFold.style.transform = `scale(${dolly})`;
    }

    if (poseLabel) {
      poseLabel.textContent = foldT > 0.52 ? '02 / READY TO SHIP' : '01 / INTRODUCING';
    }

    // TRUE 3-LAYER TEXT x SUBJECT DEPTH SANDWICH PARALLAX
    const isDesktop = window.innerWidth > 1024;
    if (isDesktop) {
      if (heroWordBack) {
        // Back massive word rises softly behind shoulders
        heroWordBack.style.transform = `translateX(-50%) translateY(${-p * 42}px) scale(${1 + foldT * 0.04})`;
        heroWordBack.style.opacity = `${1 - exitT * 0.85}`;
      }
      if (heroWordFront) {
        // Hollow foreground word glides gently left without colliding with scroll cue
        heroWordFront.style.transform = `translateX(${-p * 68}px)`;
        heroWordFront.style.opacity = `${1 - exitT * 0.9}`;
      }
      heroSubject.style.transform = `perspective(1200px) translateY(${exitT * 36}px) scale(${1 + foldT * 0.025 - exitT * 0.06})`;
      heroSubject.style.opacity = `${1 - exitT * 0.72}`;
      if (heroCopy) {
        heroCopy.style.transform = `translateY(${-p * 22 - exitT * 16}px)`;
        heroCopy.style.opacity = `${1 - exitT * 0.88}`;
      }
      if (heroGlow) {
        heroGlow.style.opacity = `${1 - exitT * 0.45}`;
      }
    } else {
      // Reset desktop inline transforms cleanly (fixes desktop->mobile resize bug)
      if (heroWordBack) {
        heroWordBack.style.transform = 'translateX(-50%)';
        heroWordBack.style.opacity = `${1 - exitT * 0.75}`;
      }
      if (heroWordFront) {
        heroWordFront.style.transform = '';
        heroWordFront.style.opacity = '';
      }
      if (heroCopy) {
        heroCopy.style.transform = '';
        heroCopy.style.opacity = `${1 - exitT * 0.55}`;
      }
      if (heroGlow) heroGlow.style.opacity = '';
      heroSubject.style.transform = `scale(${1 + foldT * 0.02 - exitT * 0.04})`;
      heroSubject.style.opacity = `${1 - exitT * 0.5}`;
    }

    if (scrollCue && scrollCueTxt) {
      scrollCueTxt.textContent = foldT > 0.65 ? 'CONTINUE' : 'SCROLL TO FOLD';
      scrollCue.style.opacity = p > 0.86 ? '0' : '1';
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyHeroScroll);
    }
  }, { passive: true });
  window.addEventListener('resize', applyHeroScroll);
  applyHeroScroll();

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

  // 5. SCROLL REVEAL + SUBTLE GOLDEN SPARK
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('in')) {
          entry.target.classList.add('in');
          const r = entry.target.getBoundingClientRect();
          if (Math.random() < 0.4) spawnSparkBurst(3, Math.max(40, Math.min(window.innerHeight - 40, r.top)));
          revObs.unobserve(entry.target);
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

  // 7. 3D WARM GOLD / COPPER / IVORY PARTICLE SPHERE
  const spCanvas = document.getElementById('sphere-canvas');
  if (spCanvas) {
    const ctx = spCanvas.getContext('2d');
    const W = spCanvas.width;
    const H = spCanvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = 160;
    const N = 92;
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
    let rotX = 0.25;
    let targetX = 0.25;
    spCanvas.addEventListener('mousemove', (e) => {
      const rect = spCanvas.getBoundingClientRect();
      targetX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
    });
    const drawSphere = () => {
      ctx.clearRect(0, 0, W, H);
      const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, R + 38);
      g.addColorStop(0, 'rgba(230, 169, 82, 0.24)');
      g.addColorStop(0.65, 'rgba(217, 119, 54, 0.06)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R + 38, 0, Math.PI * 2);
      ctx.fill();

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
        const alpha = 0.22 + (p.z + 1) * 0.39;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.z > 0.2 ? 8 : 0;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.size * p.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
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
})();
