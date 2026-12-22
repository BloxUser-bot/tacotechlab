"use strict";

(() => {
    const dictionary = window.TacoTranslations || {};

    let language = "en";

    try {
        language = localStorage.getItem(
            "tacotechlab-language"
        ) || "en";
    } catch {}

    if (!["en", "sk"].includes(language)) {
        language = "en";
    }

    const originals = new WeakMap();
    const attributeOriginals = new WeakMap();

    function translate(value) {
        if (language === "en") {
            return value;
        }

        const key = value.trim().replace(/\s+/g, " ");

        if (dictionary[key]) {
            return dictionary[key];
        }

        const count = key.match(
            /^(\d+) of (\d+) applications$/
        );

        if (count) {
            return count[1] + " z " + count[2] + " aplikácií";
        }

        const version = key.match(/^Version (\d.*)$/);

        if (version) {
            return "Verzia " + version[1];
        }

        return value;
    }

    function translateText(node) {
        if (!node.nodeValue.trim()) return;

        let record = originals.get(node);

        if (!record || node.nodeValue !== record.rendered) {
            record = {
                original: node.nodeValue,
                rendered: node.nodeValue
            };
        }

        const value = record.original;
        const leading = value.match(/^\s*/)[0];
        const trailing = value.match(/\s*$/)[0];

        const translated = translate(value.trim());

        record.rendered = leading + translated + trailing;
        originals.set(node, record);

        if (node.nodeValue !== record.rendered) {
            node.nodeValue = record.rendered;
        }
    }

    function translateAttributes() {
        document.querySelectorAll(
            "[placeholder], [aria-label], [title]"
        ).forEach(element => {
            if (element.closest(".language-control")) return;

            let records = attributeOriginals.get(element);

            if (!records) {
                records = {};
                attributeOriginals.set(element, records);
            }

            ["placeholder", "aria-label", "title"].forEach(name => {
                if (!element.hasAttribute(name)) return;

                const current = element.getAttribute(name);
                let record = records[name];

                if (!record || current !== record.rendered) {
                    record = {
                        original: current,
                        rendered: current
                    };
                }

                record.rendered = translate(record.original);
                records[name] = record;

                if (current !== record.rendered) {
                    element.setAttribute(name, record.rendered);
                }
            });
        });
    }

    let scheduled = false;

    const observer = new MutationObserver(() => {
        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {
            scheduled = false;
            applyLanguage();
        });
    });

    function applyLanguage() {
        observer.disconnect();

        document.documentElement.lang = language;

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode(node) {
                    const parent = node.parentElement;

                    if (!parent || parent.closest(
                        "script, style, svg, textarea, .language-control"
                    )) {
                        return NodeFilter.FILTER_REJECT;
                    }

                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        let node;

        while ((node = walker.nextNode())) {
            translateText(node);
        }

        translateAttributes();

        const activePage = document.querySelector(
            ".page:not([hidden]) h1"
        );

        if (activePage) {
            document.title =
                activePage.textContent + " | TacoTechLab";
        }

        observer.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true
        });
    }

    const topbar = document.querySelector(".topbar");
    const localStatus = document.querySelector(".local-status");

    if (!topbar) return;

    const tools = document.createElement("div");
    tools.className = "topbar-tools";

    const control = document.createElement("div");
    control.className = "language-control";

    const select = document.createElement("select");
    select.setAttribute("aria-label", "Language / Jazyk");

    [
        ["en", "EN"],
        ["sk", "SK"]
    ].forEach(([value, label]) => {
        const option = document.createElement("option");

        option.value = value;
        option.textContent = label;

        select.appendChild(option);
    });

    select.value = language;

    control.appendChild(select);

    if (localStatus) {
        tools.appendChild(localStatus);
    }

    tools.appendChild(control);
    topbar.appendChild(tools);

    select.addEventListener("change", () => {
        language = select.value;

        try {
            localStorage.setItem(
                "tacotechlab-language",
                language
            );
        } catch {}

        applyLanguage();
    });

    applyLanguage();

    console.info("Taco Language Engine initialized.");
})();

