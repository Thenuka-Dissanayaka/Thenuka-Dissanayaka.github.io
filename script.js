// =====================================
// 1. PAGE LOADER
// =====================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 400);
    }

});


// =====================================
// 2. DARK / LIGHT MODE
// =====================================

const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {

    if (!themeButton) return;

    const isDark = document.body.classList.contains("dark-mode");

    themeButton.textContent = isDark ? "☀️" : "🌙";

}

updateThemeButton();

themeButton?.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const theme = document.body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("portfolio-theme", theme);

    updateThemeButton();

});


// =====================================
// 3. MOBILE NAVIGATION
// =====================================

const menuButton = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

function closeMenu() {

    navLinks?.classList.remove("active");

    menuButton?.setAttribute("aria-expanded", "false");

    if (menuButton) {
        menuButton.textContent = "☰";
    }

}

menuButton?.addEventListener("click", () => {

    const opened = navLinks.classList.toggle("active");

    menuButton.textContent = opened ? "✕" : "☰";

    menuButton.setAttribute("aria-expanded", opened);

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        closeMenu();
    }

});


// =====================================
// 4. TYPING ANIMATION
// =====================================

const typingElement = document.getElementById("typing-text");

const words = [
    "Data Analyst",
    "BI Enthusiast",
    "Python Developer",
    "Data Explorer"
];

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    charIndex += deleting ? -1 : 1;

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;

        speed = 1800;

    } else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

if (typingElement) {

    if (reducedMotion) {

        typingElement.textContent = "Data Analyst";

    } else {

        typeEffect();

    }

}


// =====================================
// 5. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if (reducedMotion || !("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
        element.classList.add("show");
    });

} else {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


// =====================================
// 6. SCROLL PROGRESS BAR
// =====================================

const progressBar = document.getElementById("progress-bar");

let scrollPending = false;

function updateProgress() {

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const currentScroll = window.scrollY;

    const progress = totalHeight > 0
        ? (currentScroll / totalHeight) * 100
        : 0;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

    scrollPending = false;

}

window.addEventListener("scroll", () => {

    if (!scrollPending) {

        requestAnimationFrame(updateProgress);

        scrollPending = true;

    }

}, { passive: true });

updateProgress();


// =====================================
// 7. AI PARTICLE BACKGROUND
// =====================================

const canvas = document.getElementById("particles");

const ctx = canvas?.getContext("2d");

let particles = [];

let canvasWidth = 0;

let canvasHeight = 0;

let animationFrame = null;

let animationRunning = false;

let pageVisible = !document.hidden;


// PARTICLE SETTINGS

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

    const particleCount =
        window.innerWidth <= 768 ? 18 : 35;

    particles = [];

    for (let i = 0; i < particleCount; i++) {

        particles.push({

            x: Math.random() * canvasWidth,

            y: Math.random() * canvasHeight,

            vx: (Math.random() - 0.5) * particleSpeed,

            vy: (Math.random() - 0.5) * particleSpeed,

            radius: Math.random() * 1.2 + 0.5

        });

    }

}


// DRAW PARTICLES

function drawParticles() {

    if (!ctx) return;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const dark = document.body.classList.contains("dark-mode");

    const color = dark
        ? "96,165,250"
        : "37,99,235";

    const maxDistance =
        window.innerWidth <= 768 ? 65 : 95;

    particles.forEach((particle, index) => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvasWidth) {
            particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > canvasHeight) {
            particle.vy *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(${color},0.7)`;

        ctx.fill();


        // CONNECT NEARBY PARTICLES

        for (let j = index + 1; j < particles.length; j++) {

            const other = particles[j];

            const dx = particle.x - other.x;

            const dy = particle.y - other.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {

                const opacity = 1 - distance / maxDistance;

                ctx.beginPath();

                ctx.moveTo(particle.x, particle.y);

                ctx.lineTo(other.x, other.y);

                ctx.strokeStyle =
                    `rgba(${color},${opacity * 0.13})`;

                ctx.lineWidth = 1;

                ctx.stroke();

            }

        }

    });

}


// START ANIMATION

function animateParticles() {

    if (!pageVisible || reducedMotion) {

        animationRunning = false;

        return;

    }

    animationRunning = true;

    drawParticles();

    animationFrame = requestAnimationFrame(animateParticles);

}


// START / STOP

function startParticles() {

    if (animationRunning || !pageVisible || reducedMotion) {
        return;
    }

    animateParticles();

}

function stopParticles() {

    if (animationFrame !== null) {

        cancelAnimationFrame(animationFrame);

        animationFrame = null;

    }

    animationRunning = false;

}


// INITIALIZE PARTICLES

if (canvas && ctx && !reducedMotion) {

    resizeCanvas();

    startParticles();

} else if (canvas) {

    canvas.style.display = "none";

}


// RESIZE

window.addEventListener("resize", () => {

    if (!reducedMotion) {
        resizeCanvas();
    }

});


// =====================================
// 8. VIDEO BACKGROUND MANAGEMENT
// =====================================

const backgroundVideos = document.querySelectorAll(
    ".hero-video, .cinematic-banner video, .project-video"
);


// Only play videos close to the visible screen.

const videoObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            const video = entry.target;

            if (entry.isIntersecting && pageVisible) {

                video.play().catch(() => {
                    // Autoplay may be restricted by the browser.
                });

            } else {

                video.pause();

            }

        });

    },

    {
        threshold: 0.12
    }

);


// REGISTER VIDEOS

backgroundVideos.forEach(video => {

    video.muted = true;

    video.loop = true;

    video.playsInline = true;

    videoObserver.observe(video);

});


// =====================================
// 9. PAGE VISIBILITY MANAGEMENT
// =====================================

document.addEventListener("visibilitychange", () => {

    pageVisible = !document.hidden;

    if (!pageVisible) {

        stopParticles();

        backgroundVideos.forEach(video => {
            video.pause();
        });

    } else {

        startParticles();

        backgroundVideos.forEach(video => {

            const rect = video.getBoundingClientRect();

            const visibleOnScreen =
                rect.bottom > 0 &&
                rect.top < window.innerHeight;

            if (visibleOnScreen) {

                video.play().catch(() => {});

            }

        });

    }

});


// =====================================
// 10. INITIALIZE WEBSITE
// =====================================

console.log("Thenuka Portfolio Loaded Successfully!");