// 1. PAGE LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) setTimeout(() => loader.classList.add("hide"), 400);
});

// 2. DARK / LIGHT MODE
const themeButton = document.getElementById("theme-toggle");
let savedTheme = null;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (e) {}
if (savedTheme === "dark") document.body.classList.add("dark-mode");

function updateThemeButton() {
  if (!themeButton) return;
  themeButton.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
}
updateThemeButton();

themeButton?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  try {
    localStorage.setItem("portfolio-theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
  } catch (e) {}
  updateThemeButton();
});

// 3. MOBILE NAVIGATION
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {
  navLinks?.classList.remove("active");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}

menuButton?.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("active");
  menuButton.textContent = opened ? "✕" : "☰";
  menuButton.setAttribute("aria-expanded", opened);
});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => { if (window.innerWidth > 768) closeMenu(); });

// 4. TYPING ANIMATION
const typingElement = document.getElementById("typing-text");
const words = ["Data Analyst", "BI Enthusiast", "Python Developer", "Data Explorer"];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let wordIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  if (!typingElement) return;
  const currentWord = words[wordIndex];
  charIndex += deleting ? -1 : 1;
  typingElement.textContent = currentWord.substring(0, charIndex);
  let speed = deleting ? 60 : 110;
  if (!deleting && charIndex === currentWord.length) { deleting = true; speed = 1800; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; speed = 400; }
  setTimeout(typeEffect, speed);
}
if (typingElement) {
  if (reducedMotion) typingElement.textContent = "Data Analyst";
  else typeEffect();
}

// 5. SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach(el => el.classList.add("show"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  revealElements.forEach(el => revealObserver.observe(el));
}

// 6. SCROLL PROGRESS BAR
const progressBar = document.getElementById("progress-bar");
let scrollPending = false;

function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
  if (progressBar) progressBar.style.width = progress + "%";
  scrollPending = false;
}
window.addEventListener("scroll", () => {
  if (!scrollPending) { requestAnimationFrame(updateProgress); scrollPending = true; }
}, { passive: true });
updateProgress();

// 7. ACTIVE NAV LINK (highlights the section you are viewing)
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = [...navAnchors]
  .map(a => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => navObserver.observe(s));
}

// 8. PARTICLE BACKGROUND
const canvas = document.getElementById("particles");
const ctx = canvas?.getContext("2d");
let particles = [], canvasWidth = 0, canvasHeight = 0;
let animationFrame = null, animationRunning = false, pageVisible = !document.hidden;
const particleSpeed = 0.08;

function resizeCanvas() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;
  canvas.width = canvasWidth * dpr;
  canvas.height = canvasHeight * dpr;
  canvas.style.width = canvasWidth + "px";
  canvas.style.height = canvasHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = window.innerWidth <= 768 ? 18 : 35;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    vx: (Math.random() - 0.5) * particleSpeed,
    vy: (Math.random() - 0.5) * particleSpeed,
    radius: Math.random() * 1.2 + 0.5
  }));
}

function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  const color = document.body.classList.contains("dark-mode") ? "96,165,250" : "37,99,235";
  const maxDistance = window.innerWidth <= 768 ? 65 : 95;

  particles.forEach((p, index) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvasWidth) p.vx *= -1;
    if (p.y < 0 || p.y > canvasHeight) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color},0.7)`;
    ctx.fill();

    for (let j = index + 1; j < particles.length; j++) {
      const o = particles[j];
      const dist = Math.hypot(p.x - o.x, p.y - o.y);
      if (dist < maxDistance) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(o.x, o.y);
        ctx.strokeStyle = `rgba(${color},${(1 - dist / maxDistance) * 0.13})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  });
}

function animateParticles() {
  if (!pageVisible || reducedMotion) { animationRunning = false; return; }
  animationRunning = true;
  drawParticles();
  animationFrame = requestAnimationFrame(animateParticles);
}
function startParticles() {
  if (animationRunning || !pageVisible || reducedMotion) return;
  animateParticles();
}
function stopParticles() {
  if (animationFrame !== null) { cancelAnimationFrame(animationFrame); animationFrame = null; }
  animationRunning = false;
}

if (canvas && ctx && !reducedMotion) { resizeCanvas(); startParticles(); }
else if (canvas) canvas.style.display = "none";

window.addEventListener("resize", () => { if (!reducedMotion) resizeCanvas(); });

// 9. VIDEOS: play only when visible
const backgroundVideos = document.querySelectorAll(".hero-video, .cinematic-banner video, .project-video");

if ("IntersectionObserver" in window) {
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting && pageVisible) video.play().catch(() => {});
      else video.pause();
    });
  }, { threshold: 0.12 });

  backgroundVideos.forEach(video => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    videoObserver.observe(video);
  });
}

// 10. PAUSE EVERYTHING WHEN THE TAB IS HIDDEN
document.addEventListener("visibilitychange", () => {
  pageVisible = !document.hidden;
  if (!pageVisible) {
    stopParticles();
    backgroundVideos.forEach(v => v.pause());
  } else {
    startParticles();
    backgroundVideos.forEach(v => {
      const r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) v.play().catch(() => {});
    });
  }
});

// 11. TOOL ICONS: show the old emoji if an icon fails to load (offline / blocked)
document.querySelectorAll("img[data-fallback]").forEach(img => {
  const useFallback = () => {
    const span = document.createElement("span");
    span.textContent = img.dataset.fallback;
    img.replaceWith(span);
  };
  img.addEventListener("error", useFallback);
  if (img.complete && img.naturalWidth === 0) useFallback();
});
