"use strict";

const icons = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    apps: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    roadmap: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 7v12h10M6 12h8a4 4 0 0 0 4-4V5"/>',
    support: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m6 6 3 3m6 6 3 3m0-12-3 3m-6 6-3 3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 0-4h-1a2 2 0 0 1 0-4h5a3 3 0 0 0 3-3c0-4-4-7-9-7Z"/><path d="M7 10h.01M10 6h.01M15 7h.01"/>',
    shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
};

document.querySelectorAll("[data-icon]").forEach(element => {
    const icon = icons[element.dataset.icon];

    if (icon) {
        element.innerHTML =
            '<svg width="20" height="20" viewBox="0 0 24 24" ' +
            'fill="none" stroke="currentColor" stroke-width="1.7" ' +
            'stroke-linecap="round" stroke-linejoin="round" ' +
            'aria-hidden="true">' + icon + '</svg>';
    }
});

const defaults = {
    theme: "dark",
    accent: "#ff8c42",
    density: "normal",
    animations: true,
    collapsed: false
};

const accents = {
    Orange: "#ff8c42",
    Blue: "#60a5fa",
    Purple: "#a78bfa",
    Green: "#4ade80",
    Red: "#f87171",
    White: "#eeeeee",
    Pink: "#f472b6"
};

let settings = {...defaults};

try {
    const saved = JSON.parse(
        localStorage.getItem("tacotechlab-settings") || "{}"
    );

    if (saved && typeof saved === "object") {
        settings = {...defaults, ...saved};
    }
} catch {
    settings = {...defaults};
}

if (!["dark","black","light"].includes(settings.theme)) {
    settings.theme = defaults.theme;
}

if (!Object.values(accents).includes(settings.accent)) {
    settings.accent = defaults.accent;
}

if (!["compact","normal","comfort"].includes(settings.density)) {
    settings.density = defaults.density;
}

settings.animations = settings.animations !== false;
settings.collapsed = settings.collapsed === true;

const root = document.documentElement;
const shell = document.getElementById("app-shell");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("mobile-overlay");
const collapse = document.getElementById("collapse-button");

function saveSettings() {
    try {
        localStorage.setItem(
            "tacotechlab-settings",
            JSON.stringify(settings)
        );
    } catch {
        // Settings remain available for the current session.
    }
}

function applySettings() {
    root.dataset.theme = settings.theme;
    root.dataset.density = settings.density;
    root.dataset.animations = String(settings.animations);

    root.style.setProperty("--accent", settings.accent);

    shell.classList.toggle("collapsed", settings.collapsed);
    collapse.setAttribute(
        "aria-expanded",
        String(!settings.collapsed)
    );

    document.getElementById("density-select").value =
        settings.density;

    document.getElementById("animations-toggle").checked =
        settings.animations;

    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        const selected = button.dataset.themeChoice === settings.theme;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    document.querySelectorAll("[data-accent]").forEach(button => {
        const selected = button.dataset.accent === settings.accent;
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", String(selected));
    });

    saveSettings();
}

function closeMobileMenu() {
    sidebar.classList.remove("mobile-open");
    overlay.hidden = true;
    document.getElementById("mobile-menu")
        .setAttribute("aria-expanded", "false");
}

function navigate(pageName) {
    const page = document.getElementById(pageName);

    if (!page || !page.classList.contains("page")) {
        return;
    }

    document.querySelectorAll(".page").forEach(element => {
        element.hidden = element.id !== pageName;
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        const active = button.dataset.page === pageName;

        button.classList.toggle("active", active);

        if (active) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });

    const title = page.querySelector("h1").textContent;

    document.getElementById("breadcrumb").textContent = title;
    document.title = title + " | TacoTechLab";

    closeMobileMenu();
    window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-item").forEach(button => {
    button.setAttribute(
        "aria-label",
        button.querySelector(".nav-text").textContent
    );

    button.title = button.getAttribute("aria-label");

    button.addEventListener("click", () => {
        location.hash = button.dataset.page;
        navigate(button.dataset.page);
    });
});

window.addEventListener("hashchange", () => {
    navigate(location.hash.slice(1) || "overview");
});

collapse.addEventListener("click", () => {
    settings.collapsed = !settings.collapsed;
    applySettings();
});

document.getElementById("mobile-menu")
    .addEventListener("click", () => {
        sidebar.classList.add("mobile-open");
        overlay.hidden = false;
        document.getElementById("mobile-menu")
            .setAttribute("aria-expanded", "true");
    });

overlay.addEventListener("click", closeMobileMenu);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});

document.querySelectorAll("[data-theme-choice]").forEach(button => {
    button.addEventListener("click", () => {
        settings.theme = button.dataset.themeChoice;
        applySettings();
    });
});

const accentContainer = document.getElementById("accent-options");

Object.entries(accents).forEach(([name, color]) => {
    const button = document.createElement("button");

    button.className = "accent-option";
    button.dataset.accent = color;
    button.style.background = color;
    button.title = name;
    button.setAttribute("aria-label", name);

    button.addEventListener("click", () => {
        settings.accent = color;
        applySettings();
    });

    accentContainer.appendChild(button);
});

document.getElementById("density-select")
    .addEventListener("change", event => {
        settings.density = event.target.value;
        applySettings();
    });

document.getElementById("animations-toggle")
    .addEventListener("change", event => {
        settings.animations = event.target.checked;
        applySettings();
    });

document.getElementById("reset-settings")
    .addEventListener("click", () => {
        settings = {...defaults};
        applySettings();
    });

const search = document.getElementById("app-search");
const filter = document.getElementById("app-filter");

function filterApplications() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;

    document.querySelectorAll(".application-card").forEach(card => {
        const matchesText = card.dataset.search.includes(query);
        const matchesStatus = filter.value === "all" ||
            filter.value === card.dataset.status;

        card.hidden = !(matchesText && matchesStatus);

        if (!card.hidden) {
            visible++;
        }
    });

    document.getElementById("empty-results").hidden = visible > 0;
}

search.addEventListener("input", filterApplications);
filter.addEventListener("change", filterApplications);

applySettings();

const initialPage = location.hash.slice(1);

navigate(
    Array.from(document.querySelectorAll(".page"))
        .some(page => page.id === initialPage)
        ? initialPage
        : "overview"
);
