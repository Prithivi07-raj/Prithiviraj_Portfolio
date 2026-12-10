
/* =========================================
   NEON PORTFOLIO
   SCROLL ANIMATIONS
========================================= */

export function initScrollAnimations() {

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-main-card, " +
        ".about-info-card, " +
        ".projects-grid, " +
        ".skills-grid, " +
        ".timeline, " +
        ".contact-content"
    );

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}
