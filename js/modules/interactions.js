
/* =========================================
   NEON PORTFOLIO
   GENERAL INTERACTIONS
========================================= */

export function initInteractions() {

    // Automatically update footer year.
    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Prevent empty placeholder links from jumping to the top.
    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();
        });

    });

}
