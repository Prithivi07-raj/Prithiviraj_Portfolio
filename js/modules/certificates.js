
/* =========================================
   NEON PORTFOLIO
   CERTIFICATES MODULE
   3D CAROUSEL + INTERACTIVE VIEWER
========================================= */

export function initCertificates() {

    /* =====================================
       1. DOM ELEMENTS
    ===================================== */

    const stage = document.getElementById("cert-stage");
    const counter = document.getElementById("cert-counter");

    const previousButton = document.getElementById("cert-prev");
    const nextButton = document.getElementById("cert-next");

    const modal = document.getElementById("cert-modal");
    const modalImage = document.getElementById("cert-modal-image");
    const modalTitle = document.getElementById("cert-modal-title");

    if (
        !stage ||
        !counter ||
        !previousButton ||
        !nextButton ||
        !modal ||
        !modalImage ||
        !modalTitle
    ) {
        console.warn("Certificate carousel elements not found.");
        return;
    }

    const cards = Array.from(
        stage.querySelectorAll(".cert-card")
    );

    if (cards.length === 0) {
        console.warn("No certificate cards found.");
        return;
    }

    /* =====================================
       2. STATE
    ===================================== */

    let activeIndex = 0;
    let activeViewerIndex = 0;

    let isAnimating = false;
    let previousFocus = null;
    let animationTimer = null;

    const animationDuration = 750;

    // Swipe tracking
    let pointerStartX = 0;
    let pointerStartY = 0;
    let isPointerDown = false;

    const swipeThreshold = 55;

    /* =====================================
       3. COUNTER
    ===================================== */

    function updateCounter() {

        const current = String(activeIndex + 1).padStart(2, "0");
        const total = String(cards.length).padStart(2, "0");

        counter.textContent = `${current} / ${total}`;

    }

    /* =====================================
       4. INITIALIZE CAROUSEL
    ===================================== */

    function initializeCards() {

        cards.forEach((card, index) => {

            card.dataset.position =
                index === activeIndex ? "active" : "next";

            card.setAttribute(
                "aria-hidden",
                index === activeIndex ? "false" : "true"
            );

        });

        updateCounter();

    }

    /* =====================================
       5. CAROUSEL NAVIGATION
    ===================================== */

    function changeCertificate(direction) {

        if (isAnimating || cards.length < 2) return;

        isAnimating = true;

        const outgoingCard = cards[activeIndex];

        const nextIndex =
            (activeIndex + direction + cards.length) %
            cards.length;

        const incomingCard = cards[nextIndex];

        // Set the incoming card's starting position.
        incomingCard.dataset.position =
            direction === 1 ? "next" : "previous";

        incomingCard.setAttribute("aria-hidden", "false");

        // Apply the starting position before transition.
        void incomingCard.offsetWidth;

        // Move the outgoing card away.
        outgoingCard.dataset.position =
            direction === 1 ? "previous" : "next";

        outgoingCard.setAttribute("aria-hidden", "true");

        // Bring the incoming card to the centre.
        incomingCard.dataset.position = "active";

        activeIndex = nextIndex;

        updateCounter();

        // Finish transition.
        animationTimer = window.setTimeout(() => {

            outgoingCard.dataset.position = "next";

            isAnimating = false;
            animationTimer = null;

        }, animationDuration);

    }

    /* =====================================
       6. CAROUSEL BUTTONS
    ===================================== */

    previousButton.addEventListener("click", () => {
        changeCertificate(-1);
    });

    nextButton.addEventListener("click", () => {
        changeCertificate(1);
    });

    /* =====================================
       7. UPDATE VIEWER CONTENT
    ===================================== */

    function updateViewer(index) {

        activeViewerIndex =
            (index + cards.length) % cards.length;

        const card = cards[activeViewerIndex];

        const image = card.querySelector(
            ".cert-image-frame img"
        );

        const title = card.querySelector(
            ".cert-card-info h3"
        );

        if (!image || !title) return;

        modalImage.src = image.src;
        modalImage.alt = image.alt || "Certificate preview";

        modalTitle.textContent = title.textContent.trim();

    }

    /* =====================================
       8. OPEN CERTIFICATE VIEWER
    ===================================== */

    function openCertificate(index, trigger) {

        if (!cards[index]) return;

        previousFocus = trigger || document.activeElement;

        updateViewer(index);

        modal.classList.add("is-open");

        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        const closeButton = modal.querySelector(
            ".cert-modal-close"
        );

        if (closeButton) {
            closeButton.focus();
        }

    }

    /* =====================================
       9. CLOSE CERTIFICATE VIEWER
    ===================================== */

    function closeCertificate() {

        if (!modal.classList.contains("is-open")) return;

        modal.classList.remove("is-open");

        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        modalImage.removeAttribute("src");

        modalTitle.textContent = "";

        if (previousFocus && previousFocus.isConnected) {
            previousFocus.focus();
        }

        previousFocus = null;

    }

    /* =====================================
       10. VIEW CERTIFICATE BUTTONS
    ===================================== */

    stage.querySelectorAll("[data-view-cert]").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.viewCert);

            if (!Number.isInteger(index)) return;

            // Only open the currently active card.
            if (index !== activeIndex) return;

            openCertificate(index, button);

        });

    });

    /* =====================================
       11. VIEWER PREVIOUS / NEXT BUTTONS
       
       Optional HTML buttons:
       #cert-view-prev
       #cert-view-next
    ===================================== */

    const viewerPrevious = modal.querySelector(
        "#cert-view-prev"
    );

    const viewerNext = modal.querySelector(
        "#cert-view-next"
    );

    if (viewerPrevious) {

        viewerPrevious.addEventListener("click", () => {

            updateViewer(activeViewerIndex - 1);

        });

    }

    if (viewerNext) {

        viewerNext.addEventListener("click", () => {

            updateViewer(activeViewerIndex + 1);

        });

    }

    /* =====================================
       12. MODAL CLOSE BUTTONS
    ===================================== */

    modal.querySelectorAll("[data-close-cert]").forEach(element => {

        element.addEventListener("click", closeCertificate);

    });

    /* =====================================
       13. SWIPE SUPPORT
       MOBILE + TABLET
    ===================================== */

    const viewerPanel = modal.querySelector(
        ".cert-modal-content"
    );

    if (viewerPanel) {

        viewerPanel.addEventListener("pointerdown", event => {

            if (!modal.classList.contains("is-open")) return;

            if (
                event.pointerType !== "touch" &&
                event.pointerType !== "pen"
            ) return;

            pointerStartX = event.clientX;
            pointerStartY = event.clientY;

            isPointerDown = true;

        });

        viewerPanel.addEventListener("pointerup", event => {

            if (!isPointerDown) return;

            isPointerDown = false;

            const deltaX = event.clientX - pointerStartX;
            const deltaY = event.clientY - pointerStartY;

            // Ignore small movements.
            if (Math.abs(deltaX) < swipeThreshold) return;

            // Ignore vertical scrolling gestures.
            if (Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;

            // Swipe left = next certificate.
            if (deltaX < 0) {

                updateViewer(activeViewerIndex + 1);

            }

            // Swipe right = previous certificate.
            else {

                updateViewer(activeViewerIndex - 1);

            }

        });

        viewerPanel.addEventListener("pointercancel", () => {

            isPointerDown = false;

        });

    }

    /* =====================================
       14. KEYBOARD SUPPORT
    ===================================== */

    document.addEventListener("keydown", event => {

        const modalIsOpen = modal.classList.contains("is-open");

        const target = event.target;

        const isTyping =
            target instanceof HTMLElement &&
            (
                target.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(
                    target.tagName
                )
            );

        if (modalIsOpen) {

            if (event.key === "Escape") {

                event.preventDefault();

                closeCertificate();

                return;

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                updateViewer(activeViewerIndex + 1);

                return;

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                updateViewer(activeViewerIndex - 1);

                return;

            }

            return;

        }

        if (isTyping) return;

        // Background carousel keyboard navigation.
        if (event.key === "ArrowRight") {

            changeCertificate(1);

        }

        if (event.key === "ArrowLeft") {

            changeCertificate(-1);

        }

    });

    /* =====================================
       15. CLEANUP
    ===================================== */

    window.addEventListener("beforeunload", () => {

        if (animationTimer !== null) {

            window.clearTimeout(animationTimer);

        }

    });

    /* =====================================
       16. INITIALIZE MODULE
    ===================================== */

    initializeCards();

    console.log(
        "CERTIFICATE CAROUSEL + VIEWER INITIALIZED"
    );

}
