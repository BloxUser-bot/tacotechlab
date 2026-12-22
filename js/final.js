"use strict";

(() => {
    const translations = window.TacoTranslations || {};

    Object.assign(translations, {
        "Official Release": "Oficiálne vydanie",
        "Software Center 1.0.0": "Softvérové centrum 1.0.0",
        "Independent Software Development": "Nezávislý vývoj softvéru",
        "Welcome to TacoTechLab Software Center.": "Vitaj v softvérovom centre TacoTechLab.",
        "Website release": "Vydanie webu"
    });

    const overview = document.getElementById("overview");

    if (!overview) return;

    overview.querySelectorAll(".release-notice").forEach(
        element => element.remove()
    );

    const notice = document.createElement("article");
    notice.className = "official-release";

    const info = document.createElement("div");
    info.className = "official-release-info";

    const icon = document.createElement("div");
    icon.className = "official-release-icon";

    icon.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="m8 12 3 3 5-6"/>
        </svg>
    `;

    const text = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = "Official Release";

    const description = document.createElement("p");
    description.textContent =
        "Welcome to TacoTechLab Software Center.";

    text.append(title, description);
    info.append(icon, text);

    const version = document.createElement("span");
    version.className = "official-version";
    version.textContent = "Software Center 1.0.0";

    notice.append(info, version);

    const heading = overview.querySelector(".page-heading");

    if (heading) {
        heading.after(notice);
    }

    document.querySelectorAll("img").forEach(image => {
        image.decoding = "async";
    });

    console.info(
        "TacoTechLab Software Center 1.0.0 initialized."
    );
})();
