"use strict";

(() => {
    const translations = window.TacoTranslations || {};

    Object.assign(translations, {
        "Screenshot viewer": "Prehliadač snímok",
        "Previous": "Predchádzajúca",
        "Next": "Nasledujúca",
        "Close": "Zavrieť",
        "Open screenshot": "Otvoriť snímku",
        "Keyboard shortcuts": "Klávesové skratky",
        "Search applications": "Vyhľadať aplikácie"
    });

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

    function button(label) {
        const element = create(
            "button",
            "viewer-button",
            label
        );

        element.type = "button";
        return element;
    }

    const dialog = create("dialog", "image-viewer");

    dialog.setAttribute(
        "aria-label",
        "Screenshot viewer"
    );

    const header = create("div", "viewer-header");

    const heading = create(
        "strong",
        "",
        "Screenshot viewer"
    );

    const close = button("Close");

    header.append(heading, close);

    const imageArea = create(
        "div",
        "viewer-image-area"
    );

    const preview = create("img");
    preview.alt = "";

    imageArea.appendChild(preview);

    const footer = create("div", "viewer-footer");

    const previous = button("Previous");
    const next = button("Next");
    const counter = create("span", "viewer-counter");

    counter.setAttribute("aria-live", "polite");

    footer.append(previous, counter, next);

    dialog.append(header, imageArea, footer);
    document.body.appendChild(dialog);

    const screenshots = [];
    let current = 0;
    let lastTrigger = null;

    function availableScreenshots() {
        return screenshots.filter(item =>
            !item.image.hidden &&
            item.image.complete &&
            item.image.naturalWidth > 0
        );
    }

    function render() {
        const items = availableScreenshots();

        if (!items.length) return;

        current = Math.max(
            0,
            Math.min(current, items.length - 1)
        );

        const item = items[current];

        preview.src = item.image.src;
        preview.alt = item.title;

        heading.textContent = item.title;

        counter.textContent =
            (current + 1) + " / " + items.length;

        previous.disabled = current === 0;
        next.disabled = current === items.length - 1;
    }

    function openViewer(item) {
        const items = availableScreenshots();
        const index = items.indexOf(item);

        if (index < 0) return;

        current = index;
        lastTrigger = item.trigger;

        render();

        if (typeof dialog.showModal === "function") {
            if (!dialog.open) {
                dialog.showModal();
            }
        } else {
            window.open(item.image.src, "_blank", "noopener");
        }
    }

    document.querySelectorAll(
        "img[data-screenshot]"
    ).forEach(image => {
        const names = {
            "dashboard.png": "Dashboard",
            "processor.png": "Processor",
            "graphics.png": "Graphics",
            "appearance.png": "Appearance"
        };

        const title =
            names[image.dataset.screenshot] ||
            "Screenshot viewer";

        const trigger = create(
            "button",
            "gallery-open"
        );

        trigger.type = "button";

        trigger.setAttribute(
            "aria-label",
            "Open screenshot"
        );

        image.parentNode.insertBefore(trigger, image);
        trigger.appendChild(image);

        const item = {
            image,
            trigger,
            title
        };

        screenshots.push(item);

        function syncVisibility() {
            trigger.hidden =
                image.hidden ||
                !image.complete ||
                image.naturalWidth === 0;
        }

        image.addEventListener("load", syncVisibility);
        image.addEventListener("error", syncVisibility);

        trigger.addEventListener("click", () => {
            openViewer(item);
        });

        syncVisibility();
    });

    previous.addEventListener("click", () => {
        current--;
        render();
    });

    next.addEventListener("click", () => {
        current++;
        render();
    });

    close.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;

        const bounds = dialog.getBoundingClientRect();

        if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
        ) {
            dialog.close();
        }
    });

    dialog.addEventListener("close", () => {
        preview.removeAttribute("src");

        if (lastTrigger) {
            lastTrigger.focus();
        }
    });

    document.addEventListener("keydown", event => {
        if (dialog.open) {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                current--;
                render();
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();
                current++;
                render();
            }

            return;
        }

        if (
            event.altKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            event.key.toLowerCase() === "k"
        ) {
            event.preventDefault();

            window.location.hash = "applications";

            requestAnimationFrame(() => {
                const search = document.querySelector(
                    "#applications input[type='search']"
                );

                if (search) search.focus();
            });
        }
    });

    const applications =
        document.getElementById("applications");

    if (applications) {
        const toolbar =
            applications.querySelector(".registry-toolbar");

        if (toolbar) {
            const hint = create("div", "shortcut-hint");
            const key = create("kbd", "", "Alt + K");

            hint.append(
                key,
                document.createTextNode(
                    " Search applications"
                )
            );

            toolbar.before(hint);
        }
    }

    console.info(
        "Taco Professional UI initialized."
    );
})();
