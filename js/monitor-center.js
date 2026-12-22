"use strict";

(() => {
    const hardwareIcons = {
        cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
        gpu: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><path d="M6 19v3h12v-3"/>',
        memory: '<rect x="2" y="6" width="20" height="11" rx="1"/><path d="M6 9v5m4-5v5m4-5v5m4-5v5M5 17v3m5-3v3m4-3v3m5-3v3"/>',
        storage: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="11" r="5"/><path d="m12 11 5 5M6 17h1"/>',
        network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
        battery: '<rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4M6 9v6m4-6v6m4-6v6"/>'
    };

    document.querySelectorAll("[data-icon]").forEach(element => {
        const path = hardwareIcons[element.dataset.icon];

        if (path) {
            element.innerHTML =
                '<svg width="20" height="20" viewBox="0 0 24 24" ' +
                'fill="none" stroke="currentColor" stroke-width="1.6" ' +
                'stroke-linecap="round" stroke-linejoin="round" ' +
                'aria-hidden="true">' + path + '</svg>';
        }
    });

    const tabs = document.querySelectorAll("[data-monitor-tab]");
    const panels = document.querySelectorAll("[data-monitor-panel]");

    function selectTab(name) {
        tabs.forEach(button => {
            const active = button.dataset.monitorTab === name;
            button.classList.toggle("selected", active);
            button.setAttribute("aria-pressed", String(active));
        });

        panels.forEach(panel => {
            panel.hidden = panel.dataset.monitorPanel !== name;
        });
    }

    tabs.forEach(button => {
        button.addEventListener("click", () => {
            selectTab(button.dataset.monitorTab);
        });
    });

    selectTab("features");

    document.querySelectorAll("[data-screenshot]").forEach(img => {
        const placeholder = img.parentElement.querySelector(
            ".gallery-placeholder"
        );

        img.addEventListener("load", () => {
            img.hidden = false;
            placeholder.hidden = true;
        });

        img.addEventListener("error", () => {
            img.hidden = true;
            placeholder.hidden = false;
        });

        img.src = "assets/images/monitor/" +
            img.dataset.screenshot;
    });
})();
