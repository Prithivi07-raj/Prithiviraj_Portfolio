
export function initExperienceTimeline() {

    const timeline = document.querySelector(".experience-timeline");
    const popup = document.getElementById("experiencePopup");

    if (!timeline || !popup) return;

    const panel = popup.querySelector(".experience-popup-panel");

    const popupTitle = document.getElementById("popupTitle");
    const popupLabel = document.getElementById("popupLabel");
    const popupDate = document.getElementById("popupDate");
    const popupSubtitle = document.getElementById("popupSubtitle");
    const popupDescription = document.getElementById("popupDescription");
    const popupTags = document.getElementById("popupTags");
    const popupCounter = document.getElementById("popupCounter");

    const previousButton = document.getElementById("previousMilestone");
    const nextButton = document.getElementById("nextMilestone");

    const milestoneButtons = timeline.querySelectorAll(
        ".timeline-milestone"
    );

    const closeButtons = popup.querySelectorAll("[data-popup-close]");

    const milestones = [
        {
            key: "education",
            number: "01",
            date: "2024 — 2028",
            title: "B.E. Computer Science Engineering",
            subtitle: "Rajalakshmi Engineering College",
            description:
                "Pursuing Computer Science Engineering with a Cyber Security specialization. Building a foundation in computing and exploring security-focused technologies.",
            tags: [
                "Computer Science",
                "Cyber Security",
                "Education"
            ]
        },
        {
            key: "internship",
            number: "02",
            date: "2025 — 2026",
            title: "Cybersecurity Internship",
            subtitle: "InternPe",
            description:
                "Gained professional exposure through a cybersecurity-focused internship and developed a stronger interest in understanding and securing digital systems.",
            tags: [
                "Cybersecurity",
                "Internship",
                "Professional Exposure"
            ]
        },
        {
            key: "iot",
            number: "03",
            date: "June — July 2026",
            title: "IoT Training",
            subtitle: "Pantech Solutions",
            description:
                "Explored Internet of Things concepts through technical training and gained exposure to connected technologies.",
            tags: [
                "Internet of Things",
                "Technical Training",
                "Pantech Solutions"
            ]
        },
        {
            key: "projects",
            number: "04",
            date: "ONGOING",
            title: "Building Practical Applications",
            subtitle: "Learning Through Projects",
            description:
                "Turning technical concepts into practical applications through project development and continuous experimentation.",
            tags: [
                "CloudVault",
                "LinkSentinel",
                "FindIt",
                "Logistics Dashboard"
            ]
        }
    ];

    let currentIndex = 0;
    let previousFocus = null;
    let isAnimating = false;


    function renderMilestone(index) {

        const data = milestones[index];

        currentIndex = index;

        popupLabel.textContent = `MILESTONE / ${data.number}`;
        popupDate.textContent = data.date;
        popupTitle.textContent = data.title;
        popupSubtitle.textContent = data.subtitle;
        popupDescription.textContent = data.description;
        popupCounter.textContent = `${data.number} / 04`;

        popupTags.replaceChildren();

        data.tags.forEach(tag => {

            const tagElement = document.createElement("span");
            tagElement.textContent = tag;

            popupTags.appendChild(tagElement);

        });

        previousButton.disabled = index === 0;
        nextButton.disabled = index === milestones.length - 1;

    }


    function openPopup(key) {

        const index = milestones.findIndex(
            item => item.key === key
        );

        if (index === -1) return;

        previousFocus = document.activeElement;

        renderMilestone(index);

        popup.hidden = false;
        popup.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        panel.classList.remove("popup-fade-out");
        panel.classList.add("popup-fade-in");

        popup.querySelector(".popup-close")?.focus();

    }


    function closePopup() {

        if (popup.hidden || isAnimating) return;

        popup.hidden = true;
        popup.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        panel.classList.remove("popup-fade-in", "popup-fade-out");

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }

    }


    function changeMilestone(direction) {

        if (popup.hidden || isAnimating) return;

        const nextIndex = currentIndex + direction;

        if (nextIndex < 0 || nextIndex >= milestones.length) {
            return;
        }

        isAnimating = true;

        panel.classList.remove("popup-fade-in");
        panel.classList.add("popup-fade-out");

        panel.addEventListener("animationend", function handleFadeOut() {

            panel.classList.remove("popup-fade-out");

            renderMilestone(nextIndex);

            panel.classList.add("popup-fade-in");

            isAnimating = false;

        }, { once: true });

    }


    milestoneButtons.forEach(button => {

        button.addEventListener("click", () => {
            openPopup(button.dataset.milestone);
        });

    });


    closeButtons.forEach(button => {
        button.addEventListener("click", closePopup);
    });


    previousButton.addEventListener("click", () => {
        changeMilestone(-1);
    });

/* =========================================
   TOUCH / SWIPE MILESTONE NAVIGATION
========================================= */

let touchStartX = 0;
let touchStartY = 0;

const swipeThreshold = 55;

panel.addEventListener("pointerdown", event => {

    if (event.pointerType !== "touch") return;

    touchStartX = event.clientX;
    touchStartY = event.clientY;

});

panel.addEventListener("pointerup", event => {

    if (event.pointerType !== "touch") return;

    const differenceX = event.clientX - touchStartX;
    const differenceY = event.clientY - touchStartY;

    // Ignore mostly vertical movements
    if (Math.abs(differenceX) < swipeThreshold) return;
    if (Math.abs(differenceX) < Math.abs(differenceY)) return;

    if (differenceX < 0) {
        // Swipe left = Next
        changeMilestone(1);
    } else {
        // Swipe right = Previous
        changeMilestone(-1);
    }

});

panel.addEventListener("pointercancel", () => {
    touchStartX = 0;
    touchStartY = 0;
});


    nextButton.addEventListener("click", () => {
        changeMilestone(1);
    });


    document.addEventListener("keydown", event => {

        if (popup.hidden) return;

        if (event.key === "Escape") {
            closePopup();
        }

        if (event.key === "ArrowRight") {
            changeMilestone(1);
        }

        if (event.key === "ArrowLeft") {
            changeMilestone(-1);
        }

    });

}
