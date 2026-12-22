"use strict";

(() => {
    const page = document.getElementById("monitor");

    if (!page || document.getElementById("private-distribution")) {
        return;
    }

    const translations = {
        "Private distribution": "Sukromna distribucia",
        "Restricted access": "Obmedzeny pristup",
        "Available only to approved users.": "Dostupne iba schvalenym pouzivatelom.",
        "Download - Coming soon": "Stahovanie - uz coskoro",
        "Request Access": "Poziadat o pristup",
        "The installer is currently undergoing distribution review.": "Instalator aktualne prechadza kontrolou distribucie."
    };

    Object.assign(
        window.TacoTranslations || (window.TacoTranslations = {}),
        translations
    );

    const card = document.createElement("section");
    card.id = "private-distribution";
    card.className = "distribution-card";

    const status = document.createElement("span");
    status.className = "distribution-status";
    status.textContent = "Restricted access";

    const title = document.createElement("h2");
    title.textContent = "Private distribution";

    const description = document.createElement("p");
    description.textContent = "Available only to approved users.";

    const actions = document.createElement("div");
    actions.className = "distribution-actions";

    const download = document.createElement("button");
    download.className = "distribution-button";
    download.disabled = true;
    download.textContent = "Download - Coming soon";

    const request = document.createElement("a");
    request.className = "distribution-button distribution-request";
    request.href = "mailto:TacoTechLab@proton.me?subject=Taco%20Monitor%20Access%20Request";
    request.textContent = "Request Access";

    const note = document.createElement("small");
    note.className = "distribution-note";
    note.textContent = "The installer is currently undergoing distribution review.";

    actions.append(download, request);
    card.append(status, title, description, actions, note);
    page.append(card);
})();
