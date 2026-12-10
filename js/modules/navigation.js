
/* =========================================
   NEON PORTFOLIO
   RESPONSIVE SMART NAVIGATION
   ALL DEVICES
========================================= */

export function initNavigation() {

    const header = document.querySelector(".site-header");
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (!header || !navbar || !navLinks) {
        console.warn("Navigation elements not found.");
        return;
    }

    if (!navLinks.id) {
        navLinks.id = "primary-navigation";
    }

    let menuToggle = navbar.querySelector(".menu-toggle");

    if (!menuToggle) {
        menuToggle = document.createElement("button");
        menuToggle.className = "menu-toggle";
        navbar.appendChild(menuToggle);
    }

    menuToggle.type = "button";
    menuToggle.setAttribute("aria-controls", navLinks.id);

    menuToggle.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    const navItems = navLinks.querySelectorAll("a");

    const mobileBreakpoint = 900;
    const compactScrollPosition = 80;

    let isMenuOpen = false;

    /* =====================================
       NAVIGATION STATE
    ===================================== */

    
    function updateNavigation() {
        const hasScrolled = window.scrollY > compactScrollPosition;

        header.classList.toggle("is-compact", hasScrolled);

        if (!hasScrolled) {
        closeMenu();
        }
    }


    /* =====================================
       MENU CONTROLS
    ===================================== */

    function openMenu() {

        if (!header.classList.contains("is-compact")) return;

        isMenuOpen = true;

        header.classList.add("is-menu-open");
        navLinks.classList.add("is-open");
        menuToggle.classList.add("is-active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );
    }

    function closeMenu() {

        isMenuOpen = false;

        header.classList.remove("is-menu-open");
        navLinks.classList.remove("is-open");
        menuToggle.classList.remove("is-active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }

    function toggleMenu() {

        if (isMenuOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    menuToggle.addEventListener("click", toggleMenu);

    /* =====================================
       SECTION NAVIGATION
       PRECISE POSITIONING — ALL DEVICES
    ===================================== */

    
function navigateToSection(target, targetId) {

    // Close the navigation menu first.
    closeMenu();

    requestAnimationFrame(() => {

        // Get the actual top boundary of the selected section.
        const sectionRect = target.getBoundingClientRect();

        const sectionTop =
            window.scrollY + sectionRect.top;

        // Update the URL without creating duplicate history entries.
        if (window.location.hash !== targetId) {
            window.history.pushState(
                null,
                "",
                targetId
            );
        }

        // Align the selected section with the top of the viewport.
        window.scrollTo({
            top: Math.max(0, sectionTop),
            behavior: "smooth"
        });

    });
}

    /* =====================================
       NAVIGATION LINKS
    ===================================== */

    navItems.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            navigateToSection(target, targetId);

        });

    });

    /* =====================================
       KEYBOARD SUPPORT
    ===================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && isMenuOpen) {

            closeMenu();
            menuToggle.focus();

        }

    });

    /* =====================================
       OUTSIDE CLICK
    ===================================== */

    document.addEventListener("click", event => {

        if (!isMenuOpen) return;

        if (!header.contains(event.target)) {
            closeMenu();
        }

    });

    /* =====================================
       SCROLL & RESIZE
    ===================================== */

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateNavigation
    );

    updateNavigation();

}
