
/* =========================================
   BINARY WORLD
   CINEMATIC PORTFOLIO ARRIVAL
   Total experience: ~7.5 seconds
========================================= */

export function initBinaryWorld() {

    const intro = document.getElementById("binaryIntro");
    const canvas = document.getElementById("binaryCanvas");
    const content = intro?.querySelector(".binary-intro-content");
    const countdown = document.getElementById("binaryCountdown");
    const progress = document.getElementById("binaryProgress");

    if (!intro || !canvas || !content || !countdown || !progress) {
        console.warn("Binary World: Required intro elements not found.");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    /* =====================================
       CONFIGURATION
    ===================================== */

    const DURATION = 6500;
    const TRANSITION_DURATION = 1000;

    const FORMATION_END = 3000;
    const MESSAGE_START = 3500;
    const COUNTDOWN_START = 4000;
    const COUNTDOWN_INTERVAL = 800;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let particles = [];

    let animationFrame = null;
    let startTime = null;
    let finished = false;

    let transitionStart = null;

    const random = (min, max) =>
        Math.random() * (max - min) + min;

    /* =====================================
       CANVAS SETUP
    ===================================== */

    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    /* =====================================
       PARTICLE GENERATION
    ===================================== */

    function createParticles() {

        particles = [];

        const count = Math.min(
            260,
            Math.max(110, Math.floor(width * height / 6500))
        );

        for (let i = 0; i < count; i++) {

            const u = random(-1, 1);
            const theta = random(0, Math.PI * 2);
            const spread = Math.sqrt(1 - u * u);

            const x = spread * Math.cos(theta);
            const y = u;
            const z = spread * Math.sin(theta);

            particles.push({

                x,
                y,
                z,

                size: random(9, 15),

                digit: Math.random() > 0.5 ? "0" : "1",

                startX: random(-width * 0.8, width * 1.8),
                startY: random(-height, height * 2),

                delay: random(0, 0.45),

                exitX: random(-width * 0.8, width * 1.8),
                exitY: random(-height, height * 2),

                exitRotation: random(-3, 3)
            });
        }
    }

    /* =====================================
       EASING FUNCTIONS
    ===================================== */

    function easeOutCubic(value) {
        return 1 - Math.pow(1 - value, 3);
    }

    function easeInOutCubic(value) {
        return value < 0.5
            ? 4 * value * value * value
            : 1 - Math.pow(-2 * value + 2, 3) / 2;
    }

    /* =====================================
       BACKGROUND
    ===================================== */

    function drawBackground(exitProgress = 0) {

        ctx.fillStyle = "#080610";
        ctx.fillRect(0, 0, width, height);

        const glow = ctx.createRadialGradient(
            width / 2,
            height / 2,
            10,
            width / 2,
            height / 2,
            Math.max(width, height) * 0.55
        );

        glow.addColorStop(0, "rgba(80, 25, 130, 0.17)");
        glow.addColorStop(0.5, "rgba(15, 35, 80, 0.08)");
        glow.addColorStop(1, "rgba(8, 6, 16, 0)");

        ctx.globalAlpha = 1 - exitProgress * 0.65;
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
        ctx.globalAlpha = 1;
    }

    /* =====================================
       BINARY EARTH
    ===================================== */

    function drawBinaryEarth(elapsed, exitProgress = 0) {

        const centerX = width / 2;
        const centerY = height / 2;

        const radius = Math.min(width, height) * 0.245;

        const rotation = prefersReducedMotion
            ? 0.35
            : elapsed * 0.00018;

        const formation = Math.min(
            1,
            Math.max(0, elapsed / FORMATION_END)
        );

        const perspective = Math.max(450, width * 0.9);

        /* GLOBE GLOW */

        const globeGlow = ctx.createRadialGradient(
            centerX,
            centerY,
            radius * 0.1,
            centerX,
            centerY,
            radius * 1.6
        );

        globeGlow.addColorStop(0, "rgba(80, 35, 150, 0.12)");
        globeGlow.addColorStop(0.65, "rgba(20, 210, 235, 0.035)");
        globeGlow.addColorStop(1, "rgba(8, 6, 16, 0)");

        ctx.fillStyle = globeGlow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 1.6, 0, Math.PI * 2);
        ctx.fill();

        /* BINARY PARTICLES */

        particles.forEach((particle) => {

            const localProgress = Math.max(
                0,
                Math.min(
                    1,
                    (formation - particle.delay) / (1 - particle.delay)
                )
            );

            const eased = easeOutCubic(localProgress);

            const rotatedX =
                particle.x * Math.cos(rotation) -
                particle.z * Math.sin(rotation);

            const rotatedZ =
                particle.x * Math.sin(rotation) +
                particle.z * Math.cos(rotation);

            const targetX = rotatedX * radius;
            const targetY = particle.y * radius;

            const flyX = particle.startX +
                (centerX + targetX - particle.startX) * eased;

            const flyY = particle.startY +
                (centerY + targetY - particle.startY) * eased;

            const flyScale = 0.3 + eased * 0.7;

            const projectedZ = rotatedZ * radius;

            const scale = perspective / (perspective + projectedZ);

            const globeX = centerX + targetX * scale;
            const globeY = centerY + targetY * scale;

            let x = flyX * (1 - eased) + globeX * eased;
            let y = flyY * (1 - eased) + globeY * eased;

            let size = particle.size * flyScale * scale;

            let alpha = (0.25 + eased * 0.75) *
                Math.max(0.18, Math.min(1, (rotatedZ + 1.4) / 2.1));

            /* CINEMATIC PARTICLE DISSOLVE */

            if (exitProgress > 0) {

                const exitEase = easeInOutCubic(exitProgress);

                const direction = Math.atan2(
                    y - centerY,
                    x - centerX
                );

                const outwardDistance = radius * 1.8 * exitEase;

                x += Math.cos(direction) * outwardDistance;
                y += Math.sin(direction) * outwardDistance;

                x += (particle.exitX - x) * exitEase * 0.18;
                y += (particle.exitY - y) * exitEase * 0.18;

                size *= 1 + exitEase * 0.45;
                alpha *= 1 - exitEase;
            }

            ctx.save();

            ctx.globalAlpha = Math.max(0, alpha);

            ctx.font = `600 ${size}px monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.shadowBlur = exitProgress > 0 ? 20 : 12;

            ctx.shadowColor = particle.digit === "0"
                ? "#12e8ee"
                : "#a855f7";

            ctx.fillStyle = particle.digit === "0"
                ? "#38e8f1"
                : "#b56cff";

            ctx.fillText(particle.digit, x, y);

            ctx.restore();
        });

        /* ORBITAL OUTLINE */

        if (formation > 0.75 && exitProgress < 0.65) {

            ctx.save();

            ctx.globalAlpha =
                (formation - 0.75) * 1.8 * (1 - exitProgress);

            ctx.strokeStyle = "rgba(18, 232, 238, 0.35)";
            ctx.lineWidth = 1;

            ctx.beginPath();

            ctx.ellipse(
                centerX,
                centerY,
                radius * 1.22,
                radius * 0.35,
                -0.25,
                0,
                Math.PI * 2
            );

            ctx.stroke();

            ctx.restore();
        }
    }

    /* =====================================
       INTERFACE
    ===================================== */

    function updateInterface(elapsed) {

        const messageOpacity = Math.max(
            0,
            Math.min(1, (elapsed - MESSAGE_START) / 300)
        );

        content.style.opacity = messageOpacity;

        const progressValue = Math.min(
            100,
            (elapsed / DURATION) * 100
        );

        progress.style.width = `${progressValue}%`;

        if (elapsed >= COUNTDOWN_START) {

            const countdownStep = Math.min(
                2,
                Math.floor(
                    (elapsed - COUNTDOWN_START) / COUNTDOWN_INTERVAL
                )
            );

            countdown.textContent = String(3 - countdownStep);

        } else {

            countdown.textContent = "";
        }
    }

    /* =====================================
       CINEMATIC PORTFOLIO TRANSITION
    ===================================== */

    function startPortfolioTransition(timestamp) {

        if (transitionStart === null) {
            transitionStart = timestamp;
        }

        const elapsed = timestamp - transitionStart;

        const progressValue = Math.min(
            1,
            elapsed / TRANSITION_DURATION
        );

        const eased = easeInOutCubic(progressValue);

        // Dissolve the Binary Earth into particles.
        drawBackground(eased);
        drawBinaryEarth(DURATION, eased);

        // Fade out the intro text.
        content.style.opacity = 1 - eased;

        // Slightly zoom the intro for a cinematic exit.
        intro.style.transform = `scale(${1 + eased * 0.08})`;
        intro.style.filter = `blur(${eased * 10}px)`;

        // Reveal the existing portfolio.
        document.body.style.setProperty(
            "--binary-reveal",
            String(eased)
        );

        if (progressValue >= 1) {
            finishIntro();
            return;
        }

        animationFrame = requestAnimationFrame(
            startPortfolioTransition
        );
    }

    /* =====================================
       FINISH INTRO
    ===================================== */

    function finishIntro() {

        if (finished) return;

        finished = true;

        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
        }

        document.body.classList.remove("binary-world-loading");
        document.body.classList.add("binary-world-ready");

        intro.classList.add("is-exiting");

        document.body.style.overflow = "";

        window.removeEventListener("resize", resizeCanvas);

        window.setTimeout(() => {
            intro.remove();

            document.body.style.removeProperty("--binary-reveal");

        }, 1000);
    }

    /* =====================================
       MAIN ANIMATION LOOP
    ===================================== */

    function animate(timestamp) {

        if (finished) return;

        if (startTime === null) {
            startTime = timestamp;
        }

        const elapsed = timestamp - startTime;

        drawBackground();

        drawBinaryEarth(elapsed);

        updateInterface(elapsed);

        if (elapsed >= DURATION) {

            if (prefersReducedMotion) {
                finishIntro();
            } else {
                animationFrame = requestAnimationFrame(
                    startPortfolioTransition
                );
            }

            return;
        }

        animationFrame = requestAnimationFrame(animate);
    }

    /* =====================================
       INITIALIZE
    ===================================== */

    document.body.classList.add("binary-world-loading");

    document.body.style.overflow = "hidden";

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    animationFrame = requestAnimationFrame(animate);
}
