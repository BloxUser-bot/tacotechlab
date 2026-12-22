"use strict";

(() => {
    const email = "TacoTechLab@proton.me";

    const support = document.getElementById("support");

    if (!support) return;

    function create(tag, className, content) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (content !== undefined) {
            element.textContent = content;
        }

        return element;
    }

    const card = create("article", "card contact-card");
    card.id = "contact-card";

    const header = create("div", "contact-header");

    const icon = create("div", "contact-icon");

    icon.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="3"/>
            <path d="m3 7 9 6 9-6"/>
        </svg>
    `;

    const heading = create("div");

    heading.append(
        create("h2", "", "Get in touch"),
        create("p", "", "Official contact")
    );

    header.append(icon, heading);

    const description = create(
        "p",
        "",
        "Contact TacoTechLab for technical support, feedback, bug reports or general inquiries."
    );

    const emailBox = create("div", "contact-email-box");

    const emailLink = create(
        "a",
        "contact-email-address",
        email
    );

    emailLink.href = "mailto:" + email;

    emailBox.append(
        create("small", "", "Contact email"),
        emailLink
    );

    const actions = create("div", "contact-actions");

    const send = create(
        "a",
        "primary-button",
        "Send email"
    );

    send.href = "mailto:" + email;

    const copy = create(
        "button",
        "contact-copy",
        "Copy email"
    );

    copy.type = "button";

    const feedback = create("p", "contact-feedback");
    feedback.setAttribute("role", "status");

    let feedbackTimer;

    copy.addEventListener("click", async () => {
        let success = false;

        try {
            if (!navigator.clipboard) {
                throw new Error("Clipboard API unavailable");
            }

            await navigator.clipboard.writeText(email);
            success = true;
        } catch {
            const field = document.createElement("textarea");

            field.value = email;
            field.style.position = "fixed";
            field.style.opacity = "0";

            document.body.appendChild(field);

            field.select();

            try {
                success = document.execCommand("copy");
            } catch {
                success = false;
            } finally {
                field.remove();
                copy.focus();
            }
        }

        feedback.textContent = success
            ? "Copied"
            : "Copy unavailable";

        clearTimeout(feedbackTimer);

        feedbackTimer = setTimeout(() => {
            feedback.textContent = "";
        }, 2500);
    });

    actions.append(send, copy);

    const topics = create("div", "contact-topics");

    [
        "Technical support",
        "Bug reports",
        "Feedback",
        "General inquiries"
    ].forEach(topic => {
        topics.appendChild(
            create("div", "contact-topic", topic)
        );
    });

    const note = create(
        "p",
        "contact-note",
        "Please do not include passwords or sensitive personal information in your message."
    );

    card.append(
        header,
        description,
        emailBox,
        actions,
        feedback,
        topics,
        note
    );

    const pageHeading = support.querySelector(".page-heading");

    if (pageHeading) {
        pageHeading.after(card);
    } else {
        support.prepend(card);
    }

    const footer = document.querySelector("footer");

    if (footer) {
        const link = create(
            "a",
            "footer-contact",
            email
        );

        link.href = "mailto:" + email;

        footer.appendChild(link);
    }

    console.info("Taco Contact Center initialized.");
})();
