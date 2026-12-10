
/* =========================================
   NEON PORTFOLIO
   APPLICATION ENTRY POINT
========================================= */

import { initBinaryWorld } from "./modules/binary-world.js";

import { initNavigation } from "./modules/navigation.js";
import { initScrollAnimations } from "./modules/animations.js";
import { initInteractions } from "./modules/interactions.js";
import { initProjects } from "./modules/project.js";
import { initCyberLab } from "./modules/cyberlab.js";
import { initCertificates } from "./modules/certificates.js";
import { initExperienceTimeline } from "./modules/experience.js";

function initializePortfolio() {

    // Binary World arrival animation
    initBinaryWorld();

    // Existing portfolio modules
    initNavigation();
    initScrollAnimations();
    initInteractions();
    initProjects();
    initCyberLab();
    initCertificates();
    initExperienceTimeline();

    console.log("PRITHIVI RAJ — PORTFOLIO INITIALIZED");
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio,
        { once: true }
    );

} else {

    initializePortfolio();

}
