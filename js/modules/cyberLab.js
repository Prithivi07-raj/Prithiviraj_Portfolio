
/* =========================================
   NEON PORTFOLIO
   CYBER LAB — INTERACTION MODULE
========================================= */

export function initCyberLab() {

    const lab = document.querySelector("#cyber-lab");

    if (!lab) return;

    /* =====================================
       1. CYBERSECURITY DOMAIN DATA
    ===================================== */

    const topics = {

        web: {
            index: "DOMAIN / 01",
            number: "01",
            kicker: "APPLICATION SECURITY",
            title: "Web Application Security",
            description:
                "Explore how web applications can be protected by understanding common vulnerabilities, secure development practices and application security concepts.",
            tags: ["XSS", "CSRF", "IDOR", "OWASP"]
        },

        network: {
            index: "DOMAIN / 02",
            number: "02",
            kicker: "NETWORK DEFENCE",
            title: "Network Security",
            description:
                "Understand how devices communicate, how networks are protected, and how security technologies help identify and monitor suspicious network activity.",
            tags: ["Networking", "Firewalls", "IDS / IPS"]
        },

        threat: {
            index: "DOMAIN / 03",
            number: "03",
            kicker: "THREAT INTELLIGENCE",
            title: "Threat Intelligence",
            description:
                "Explore threat intelligence concepts, threat hunting approaches and security operations workflows used to understand potential cyber threats.",
            tags: ["Threat Hunting", "Threat Intel", "SOC"]
        },

        testing: {
            index: "DOMAIN / 04",
            number: "04",
            kicker: "SECURITY ASSESSMENT",
            title: "Security Testing",
            description:
                "Learn about security assessment methods, vulnerability testing and tools used to evaluate the security of applications and systems.",
            tags: ["Burp Suite", "Vulnerability Testing", "Red Team Basics"]
        }

    };


    /* =====================================
       2. DOMAIN SELECTION
    ===================================== */

    const topicButtons =
        lab.querySelectorAll(".cyber-topic-button");

    const detailContent =
        lab.querySelector("#cyber-detail-content");

    const detailIndex =
        lab.querySelector("#cyber-detail-index");

    const detailIcon =
        lab.querySelector("#cyber-detail-icon");

    const detailKicker =
        lab.querySelector("#cyber-detail-kicker");

    const detailTitle =
        lab.querySelector("#cyber-detail-title");

    const detailDescription =
        lab.querySelector("#cyber-detail-description");

    const detailTags =
        lab.querySelector("#cyber-detail-tags");


    function selectTopic(topicKey) {

        const topic = topics[topicKey];

        if (!topic) return;

        // Update selected topic button
        topicButtons.forEach(button => {

            const isActive =
                button.dataset.topic === topicKey;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        // Restart detail animation
        if (detailContent) {

            detailContent.classList.remove("is-changing");

            void detailContent.offsetWidth;

            detailContent.classList.add("is-changing");

        }

        // Update information
        if (detailIndex) {
            detailIndex.textContent = topic.index;
        }

        const iconNumber = detailIcon?.querySelector("span");

        if (iconNumber) {
            iconNumber.textContent = topic.number;
        }

        if (detailKicker) {
            detailKicker.textContent = topic.kicker;
        }

        if (detailTitle) {
            detailTitle.textContent = topic.title;
        }

        if (detailDescription) {
            detailDescription.textContent = topic.description;
        }

        // Rebuild tags
        if (detailTags) {

            detailTags.replaceChildren();

            topic.tags.forEach(tag => {

                const tagElement =
                    document.createElement("span");

                tagElement.textContent = tag;

                detailTags.appendChild(tagElement);

            });

        }

    }


    topicButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectTopic(button.dataset.topic);

        });

    });


    /* =====================================
       3. ARCHIVE ELEMENTS
    ===================================== */

    const archiveToggle =
        lab.querySelector("#cyber-archive-toggle");

    const archiveToggleText =
        lab.querySelector("#cyber-archive-toggle-text");

    const archiveContent =
        lab.querySelector("#cyber-archive-content");


    /* =====================================
       4. PRECISE CYBER LAB SCROLL POSITION
    ===================================== */

    function returnToCyberLab() {

        const heading =
            lab.querySelector(".cyber-heading");

        const header =
            document.querySelector(".site-header");

        if (!heading) return;

        requestAnimationFrame(() => {

            // Measure the actual navigation height
            const headerHeight = header
                ? header.getBoundingClientRect().height
                : 0;

            const spacing = 0;

            // Calculate the heading's exact document position
            const targetPosition =
                heading.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                spacing;

            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       5. ARCHIVE OPEN / CLOSE
    ===================================== */

    function toggleArchive() {

        if (!archiveToggle || !archiveContent) return;

        const isOpen =
            archiveToggle.getAttribute("aria-expanded") === "true";


        if (isOpen) {

            // CLOSE ARCHIVE

            archiveToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            if (archiveToggleText) {
                archiveToggleText.textContent = "OPEN ARCHIVE";
            }

            archiveContent.classList.remove("is-open");

            // Collapse archive before calculating scroll position
            archiveContent.hidden = true;

            // Return to the Cyber Lab heading
            returnToCyberLab();

        } else {

            // OPEN ARCHIVE

            archiveContent.hidden = false;

            archiveContent.classList.remove("is-open");

            // Restart group entrance animations
            void archiveContent.offsetWidth;

            archiveContent.classList.add("is-open");

            archiveToggle.setAttribute(
                "aria-expanded",
                "true"
            );

            if (archiveToggleText) {
                archiveToggleText.textContent = "CLOSE ARCHIVE";
            }

        }

    }


    if (archiveToggle) {

        archiveToggle.addEventListener(
            "click",
            toggleArchive
        );

    }


    /* =====================================
       6. TRYHACKME ROOM INFORMATION
    ===================================== */

    const rooms = {

        foothold: {
            title: "Threat Hunting Foothold",
            description:
                "Explore introductory threat-hunting concepts and how analysts begin investigating suspicious activity."
        },

        "threat-intro": {
            title: "Threat Hunting Introduction",
            description:
                "Learn the fundamentals of proactive threat hunting and how security analysts investigate potential threats."
        },

        "threat-soc": {
            title: "Threat Intelligence for SOC",
            description:
                "Understand how threat intelligence can support security operations and help analysts interpret potential threats."
        },

        "red-team": {
            title: "Red Team Fundamentals",
            description:
                "Explore the purpose of red-team exercises and how they help organisations evaluate their security posture."
        },

        burp: {
            title: "Burp Suite Repeater",
            description:
                "Learn about Burp Suite Repeater as a tool for inspecting and testing HTTP requests in authorised web-security labs."
        },

        vuln: {
            title: "Vulnerabilities 101",
            description:
                "Understand what software vulnerabilities are, why they matter and how security weaknesses are assessed."
        },

        defensive: {
            title: "Defensive Security Intro",
            description:
                "Explore defensive security principles, monitoring and the role of security teams in protecting systems."
        },

        offensive: {
            title: "Offensive Security Intro",
            description:
                "Learn the fundamentals of authorised security testing and how controlled assessments help identify weaknesses."
        },

        google: {
            title: "Google Dorking",
            description:
                "Understand advanced search operators and their role in security research and identifying publicly exposed information."
        },

        csrf: {
            title: "CSRF",
            description:
                "Understand Cross-Site Request Forgery, why it is a web-security concern and how applications defend against it."
        },

        xss: {
            title: "XSS",
            description:
                "Explore Cross-Site Scripting, its different forms and the importance of safe input handling and output encoding."
        },

        owasp: {
            title: "OWASP Learning Modules",
            description:
                "Explore OWASP security guidance and learn about common web application security risks and defensive practices."
        }

    };


    /* =====================================
       7. ROOM SELECTION
    ===================================== */

    const roomButtons =
        lab.querySelectorAll(".cyber-room-button");

    const roomTitle =
        lab.querySelector("#cyber-room-title");

    const roomDescription =
        lab.querySelector("#cyber-room-description");

    const roomDetail =
        lab.querySelector("#cyber-room-detail");


    roomButtons.forEach(button => {

        button.addEventListener("click", () => {

            const room = rooms[button.dataset.room];

            if (!room) return;

            // Update active room
            roomButtons.forEach(roomButton => {

                roomButton.classList.toggle(
                    "active",
                    roomButton === button
                );

            });

            // Update room information
            if (roomTitle) {
                roomTitle.textContent = room.title;
            }

            if (roomDescription) {
                roomDescription.textContent = room.description;
            }

            // Restart information animation
            if (roomDetail) {

                roomDetail.style.animation = "none";

                void roomDetail.offsetWidth;

                roomDetail.style.animation = "";

            }

        });

    });


    /* =====================================
       8. INITIAL STATE
    ===================================== */

    // Ensure archive starts closed
    if (archiveContent && archiveToggle) {

        archiveContent.hidden = true;

        archiveToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

    // Display first cybersecurity domain
    selectTopic("web");

}
