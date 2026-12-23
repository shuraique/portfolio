// Typing role rotator
const roles = [
  "Software & Full-Stack Developer",
  "Explainable AI & ML Builder",
  "E-Commerce Automation Engineer",
  "Applied Security Developer"
];
const typedEl = document.getElementById("typedRole");
let rIdx = 0, cIdx = roles[0].length, deleting = true;

function typeLoop() {
  const current = roles[rIdx];
  if (deleting) {
    cIdx--;
    typedEl.textContent = current.slice(0, cIdx);
    if (cIdx <= 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
      return setTimeout(typeLoop, 320);
    }
    setTimeout(typeLoop, 30);
  } else {
    cIdx++;
    typedEl.textContent = current.slice(0, cIdx);
    if (cIdx >= current.length) {
      deleting = true;
      return setTimeout(typeLoop, 2200);
    }
    setTimeout(typeLoop, 52);
  }
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(typeLoop, 1800);
}

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}));

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Project filters
const filterBtns = document.querySelectorAll(".filter-btn");
const projCards = document.querySelectorAll(".proj-card");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projCards.forEach(card => {
      const cats = card.dataset.cat.split(" ");
      card.classList.toggle("hidden", f !== "all" && !cats.includes(f));
    });
  });
});

// Case Study Modal Data
const PROJECTS = {
  retinaxai: {
    tag: "FINAL YEAR MAJOR PROJECT · 2026",
    title: "RetinaXAI — Explainable DR & DME Screening",
    img: "assets/poster-retinaxai.jpg",
    desc: "Multi-task deep learning platform simultaneously classifying 5-grade Diabetic Retinopathy (DR) severity and binary Diabetic Macular Edema (DME) from retinal fundus photographs.",
    points: [
      "Shared EfficientNet-B3 backbone trained in PyTorch/timm on 1,548 IDRiD fundus images (1,053 train / 186 val / 309 unseen test).",
      "DME Detection: 0.9244 ROC-AUC, 85.76% accuracy, 0.8706 F1, 89.16% precision.",
      "DR Grading: 0.6452 QWK, 88.02% referable DR (≥ Grade 2) & 93.75% sight-threatening DR (≥ Grade 3) referral sensitivity.",
      "Grad-CAM heatmaps, lesion bounding-box localization, non-retinal input gatekeeper (R/B ≥ 1.35), and 6-language clinical UI including RTL Arabic & Urdu.",
      "100% implemented with 6/6 end-to-end test cases passing."
    ],
    tags: ["PyTorch", "timm", "EfficientNet-B3", "Grad-CAM", "OpenCV", "Streamlit", "IDRiD"],
    actions: [{ label: "View GitHub Repo ↗", url: "https://github.com/shuraique/RetinaXAI", primary: true }]
  },
  creamish: {
    tag: "LIVE COMMERCIAL E-COMMERCE · 2026",
    title: "Creamish Glow — Luxury Skincare Storefront",
    img: "assets/poster-creamish.jpg",
    desc: "End-to-end production skincare e-commerce platform engineered as a Freelance Full-Stack Developer with complete payment, shipping, and admin automation.",
    points: [
      "Responsive storefront with dedicated product detail pages, cart, checkout, and order tracking.",
      "Integrated Razorpay payment gateway with checkout & transaction verification workflows.",
      "Automated Shiprocket fulfillment with automatic shipping-label generation delivered directly to store admin.",
      "Automated order-confirmation emails sent to both customers and admin via Nodemailer + PDFKit/QR support.",
      "Production source code and credentials are kept private; public showcase repo available on GitHub."
    ],
    tags: ["HTML5", "CSS3", "Tailwind CSS", "Node.js", "Razorpay", "Shiprocket", "Nodemailer"],
    actions: [
      { label: "Visit creamishglow.com ↗", url: "https://creamishglow.com/", primary: true },
      { label: "Showcase Repo ↗", url: "https://github.com/shuraique/creamish-glow", primary: false }
    ]
  },
  koreanglow: {
    tag: "LIVE COMMERCIAL E-COMMERCE · 2025",
    title: "KoreanGlow Beauty — Live E-Commerce Store",
    img: "assets/poster-koreanglow.jpg",
    desc: "Live commercial beauty storefront built and deployed end-to-end with integrated payment processing, courier logistics, and automated order communications.",
    points: [
      "Complete customer journey from product browsing and cart to checkout and order confirmation.",
      "Razorpay payment gateway integration for secure digital transactions.",
      "Shiprocket API integration with automatic admin shipping-label generation.",
      "Automated customer & admin email notifications for every order event.",
      "Showcase repo documents architecture safely with zero private credentials exposed."
    ],
    tags: ["HTML5", "CSS3", "Tailwind CSS", "Node.js", "Razorpay", "Shiprocket"],
    actions: [
      { label: "Visit koreanglowbeauty.in ↗", url: "https://koreanglowbeauty.in/", primary: true },
      { label: "Showcase Repo ↗", url: "https://github.com/shuraique/koreanglow-beauty", primary: false }
    ]
  },
  ilms: {
    tag: "FULL-STACK WEB APPLICATION · 2025",
    title: "ILMS — Integrated Library Management System",
    img: "assets/poster-ilms.jpg",
    desc: "Full-stack library operations platform featuring separate dashboards for Members, Librarians, and Administrators over a clean REST JSON API.",
    points: [
      "100 auto-seeded demo books with multi-field search across title, author, category, and ISBN.",
      "7-day loan issuing/returns, FIFO reservation queues with hold notifications, and automated INR 5/day overdue fines.",
      "Cookie-based sessions, CORS origin allow-listing, Gunicorn WSGI config, and Pytest test coverage.",
      "Dedicated operational desks at /librarian and /admin for catalog and active-record management."
    ],
    tags: ["Python", "Flask", "SQLite", "Vite", "Gunicorn", "Pytest", "REST API"],
    actions: [{ label: "View GitHub Repo ↗", url: "https://github.com/shuraique/ilms", primary: true }]
  },
  facevault: {
    tag: "APPLIED SECURITY · SOLO BUILD · 2026",
    title: "Face Vault — Biometric Digital Vault",
    img: "assets/poster-face-vault.jpg",
    desc: "Privacy-first local utility designed to secure and encrypt sensitive files and folders behind OpenCV SFace facial verification.",
    points: [
      "Supports face enrollment, in-place file/folder encryption, and local face-verified unlock on Windows.",
      "Accessible, keyboard-operable landing UI with reduced-motion support and lightweight canvas effects.",
      "Includes a Groq-powered Ask Q&A assistant answering questions over retrieved document snippets."
    ],
    tags: ["Python", "OpenCV SFace", "Streamlit", "HTML/CSS/JS", "Groq API"],
    actions: [{ label: "View GitHub Repo ↗", url: "https://github.com/shuraique/face-vault", primary: true }]
  }
};

const modal = document.getElementById("projectModal");
function openModal(id) {
  const p = PROJECTS[id];
  if (!p) return;
  document.getElementById("modalImg").src = p.img;
  document.getElementById("modalImg").alt = p.title;
  document.getElementById("modalTag").textContent = p.tag;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalPoints").innerHTML = p.points.map(x => `<li>${x}</li>`).join("");
  document.getElementById("modalTags").innerHTML = p.tags.map(x => `<span>${x}</span>`).join("");
  document.getElementById("modalActions").innerHTML = p.actions
    .map(a => `<a class="btn ${a.primary ? 'btn-primary' : 'btn-outline'}" href="${a.url}" target="_blank" rel="noopener">${a.label}</a>`)
    .join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
projCards.forEach(c => {
  c.addEventListener("click", () => openModal(c.dataset.id));
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(c.dataset.id); } });
});
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCloseBg").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// Copy Email button
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("shuraiqak2005@gmail.com");
    copyBtn.textContent = "✓ Copied: shuraiqak2005@gmail.com";
    setTimeout(() => copyBtn.textContent = "Copy Email: shuraiqak2005@gmail.com", 2200);
  } catch {
    window.location.href = "mailto:shuraiqak2005@gmail.com";
  }
});

// Subtle constellation canvas background
const canvas = document.getElementById("bg-canvas");
if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = canvas.getContext("2d");
  let w, h, pts;
  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(58, Math.floor((w * h) / 26000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.6
    }));
  }
  resize();
  window.addEventListener("resize", resize);
  let raf;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.fillStyle = "rgba(56,189,248,0.45)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(56,189,248,${(1 - d / 130) * 0.14})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf); else draw();
  });
  draw();
}
