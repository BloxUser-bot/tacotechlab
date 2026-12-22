"use strict";

(() => {
    const privacy = document.getElementById("privacy");

    if (!privacy) return;

    const translations = window.TacoTranslations || {};

    Object.assign(translations, {
        "Website hosting": "Hosting webovej stránky",
        "Hosting provider": "Poskytovateľ hostingu",
        "GitHub Pages may process technical information associated with website visits, including IP addresses.":
            "GitHub Pages môže spracúvať technické informácie súvisiace s návštevami webu vrátane IP adries.",
        "TacoTechLab does not intentionally use analytics, advertising or tracking scripts.":
            "TacoTechLab zámerne nepoužíva analytické, reklamné ani sledovacie skripty.",
        "Interface preferences are stored locally in your browser.":
            "Predvoľby rozhrania sa ukladajú lokálne v prehliadači.",
        "GitHub Privacy Statement":
            "Zásady ochrany súkromia GitHubu"
    });

    function create(tag, className, value) {
        const element = document.createElement(tag);

        if (className) element.className = className;
        if (value) element.textContent = value;

        return element;
    }

    const card = create("article", "card hosting-card");

    card.appendChild(create("h2", "", "Website hosting"));

    const provider = create("div", "hosting-provider");

    provider.appendChild(
        create("span", "", "Hosting provider")
    );

    provider.appendChild(
        create("strong", "", "GitHub Pages")
    );

    card.appendChild(provider);

    [
        "GitHub Pages may process technical information associated with website visits, including IP addresses.",
        "TacoTechLab does not intentionally use analytics, advertising or tracking scripts.",
        "Interface preferences are stored locally in your browser."
    ].forEach(value => {
        card.appendChild(create("p", "", value));
    });

    const link = create(
        "a",
        "",
        "GitHub Privacy Statement"
    );

    link.href = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    card.appendChild(link);
    privacy.appendChild(card);

    console.info("Taco Hosting Privacy initialized.");
})();
