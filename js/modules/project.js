
/* =========================================
   NEON PORTFOLIO
   INTERACTIVE PROJECT SHOWCASE
========================================= */

export function initProjects() {

    const options = document.querySelectorAll(".project-option");

    const detail = document.querySelector(".project-detail");
    const image = document.getElementById("project-image");
    const fallback = document.getElementById("project-image-fallback");
    const fallbackName = document.getElementById("fallback-project-name");

    const category = document.getElementById("project-category");
    const index = document.getElementById("project-index");
    const title = document.getElementById("project-title");
    const description = document.getElementById("project-description");
    const stack = document.getElementById("project-stack");
    const type = document.getElementById("project-type");
    const github = document.getElementById("project-github");

    if (!options.length || !detail || !image || !fallback) {
        console.error("Projects section elements are missing.");
        return;
    }

    const projects = {

        cloudvault: {
            number: "01",
            name: "CloudVault",
            category: "CLOUD SECURITY",
            type: "CLOUD APPLICATION",
            description: "A secure file management application built with Flask, featuring cloud storage integration and Azure deployment.",
            image: "assets/images/projects/cloudvault.png",
            technologies: ["Python", "Flask", "Azure", "Pytest"],
            github: "https://github.com/Prithivi07-raj/CloudVault"
        },

        logistics: {
            number: "02",
            name: "Logistics Dashboard",
            category: "DATA VISUALIZATION",
            type: "DASHBOARD",
            description: "A dashboard project focused on presenting logistics information and making operational data easier to understand.",
            image: "assets/images/projects/logistics-dashboard.png",
            technologies: ["Dashboard", "Web Development"],
            github: "https://github.com/Prithivi07-raj/logistics-dashboard"
        },

        findit: {
            number: "03",
            name: "FindIt",
            category: "WEB APPLICATION",
            type: "WEB APPLICATION",
            description: "A web application designed to help users find information through a simple and accessible interface.",
            image: "assets/images/projects/findit.png",
            technologies: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/Prithivi07-raj/FindIt"
        },

        linksentinel: {
            number: "04",
            name: "LinkSentinel",
            category: "CYBERSECURITY",
            type: "SECURITY PROJECT",
            description: "An offline cybersecurity application featuring URL analysis, rule-based verdicts, scan history, QR analysis, and security evidence export.",
            image: "assets/images/projects/linksentinel.png",
            technologies: ["URL Analysis", "Rule Engine", "QR Analysis", "JSON Export"],
            github: "https://github.com/Prithivi07-raj/LinkSentinel"
        }

    };

    let changeTimer;

    function showImage(project) {

        image.classList.remove("is-loaded");

        fallback.hidden = false;
        fallbackName.textContent = project.name.toUpperCase();

        image.onload = () => {
            image.classList.add("is-loaded");
            fallback.hidden = true;
        };

        image.onerror = () => {
            image.classList.remove("is-loaded");
            fallback.hidden = false;
            console.error("Image not found:", project.image);
        };

        image.alt = `${project.name} project screenshot`;
        image.src = project.image;

        if (image.complete && image.naturalWidth > 0) {
            image.classList.add("is-loaded");
            fallback.hidden = true;
        }
    }

    function selectProject(projectId, selectedButton) {

        const project = projects[projectId];

        if (!project) return;

        options.forEach(button => {

            const active = button === selectedButton;

            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));

        });

        detail.classList.add("is-changing");

        clearTimeout(changeTimer);

        changeTimer = setTimeout(() => {

            category.textContent = project.category;
            index.textContent = `PROJECT / ${project.number}`;

            title.textContent = project.name;
            description.textContent = project.description;

            type.textContent = project.type;
            github.href = project.github;

            stack.replaceChildren();

            project.technologies.forEach(technology => {

                const tag = document.createElement("span");

                tag.textContent = technology;

                stack.appendChild(tag);

            });

            showImage(project);

            detail.classList.remove("is-changing");

        }, 160);
    }

    options.forEach(button => {

        button.addEventListener("click", () => {

            selectProject(button.dataset.project, button);

        });

        button.addEventListener("keydown", event => {

            const current = [...options].indexOf(button);
            let next = current;

            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                next = (current + 1) % options.length;
            }

            if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                next = (current - 1 + options.length) % options.length;
            }

            if (next !== current) {

                event.preventDefault();

                options[next].focus();
                options[next].click();

            }

        });

    });

    const initialButton = document.querySelector(
        '.project-option[data-project="cloudvault"]'
    );

    if (initialButton) {
        selectProject("cloudvault", initialButton);
    }

}
