"use strict";

(() => {
    const registry = window.TacoRegistry;

    if (!registry || !Array.isArray(registry.applications)) {
        console.error("Application registry unavailable.");
        return;
    }

    const applications = registry.applications;

    function create(tag, className, content) {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (content !== undefined && content !== null) {
            element.textContent = String(content);
        }

        return element;
    }

    function formatDate(date) {
        if (!date) {
            return "Date not recorded";
        }

        const parsed = new Date(date + "T12:00:00");

        if (Number.isNaN(parsed.getTime())) {
            return "Date not recorded";
        }

        return new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        }).format(parsed);
    }

    function statusLabel(channel) {
        const label = create(
            "span",
            "registry-status",
            channel
        );

        label.dataset.channel = channel;
        return label;
    }

    function metadata(label, value) {
        const item = create("div");

        item.append(
            create("small", "", label),
            create("strong", "", value)
        );

        return item;
    }

    function productLink(application, label) {
        const target = application.page || "";

        const valid = /^#[a-z0-9-]+$/.test(target) &&
            document.getElementById(target.slice(1));

        if (!valid) {
            const button = create(
                "button",
                "secondary-button",
                "Details unavailable"
            );

            button.disabled = true;
            return button;
        }

        const link = create(
            "a",
            "primary-button",
            label
        );

        link.href = target;
        return link;
    }

    function createCard(application) {
        const card = create("article", "card registry-card");
        const header = create("div", "registry-card-header");

        const icon = create("img");
        const iconPath = application.icon || "";

        icon.src = /^assets\/icons\/[a-zA-Z0-9_-]+\.svg$/.test(iconPath)
            ? iconPath
            : "assets/icons/package.svg";

        icon.alt = "";

        header.append(
            icon,
            statusLabel(application.channel)
        );

        const meta = create("div", "registry-meta");

        meta.append(
            metadata("Version", application.version),
            metadata("Platform", application.platform),
            metadata("Category", application.category),
            metadata("Distribution", application.distribution)
        );

        card.append(
            header,
            create("h2", "", application.name),
            create("p", "", application.description),
            meta,
            productLink(application, "View application")
        );

        return card;
    }

    function makeSelect(label, options) {
        const select = create("select");
        select.setAttribute("aria-label", label);

        options.forEach(([value, name]) => {
            const option = create("option", "", name);
            option.value = value;
            select.appendChild(option);
        });

        return select;
    }

    function uniqueValues(field) {
        return [...new Set(
            applications.map(application => application[field])
        )].filter(Boolean).sort();
    }

    function renderApplications() {
        const page = document.getElementById("applications");

        if (!page) return;

        const oldToolbar = page.querySelector(".toolbar");
        const oldGrid = page.querySelector(".applications-grid");
        const oldEmpty = page.querySelector("#empty-results");

        if (!oldToolbar || !oldGrid) return;

        const toolbar = create("div", "registry-toolbar");

        const search = create("input");
        search.type = "search";
        search.placeholder = "Search applications...";
        search.setAttribute("aria-label", "Search applications");

        const category = makeSelect("Category", [
            ["all", "All categories"],
            ...uniqueValues("category").map(value => [value, value])
        ]);

        const platform = makeSelect("Platform", [
            ["all", "All platforms"],
            ...uniqueValues("platform").map(value => [value, value])
        ]);

        const channel = makeSelect("Release channel", [
            ["all", "All channels"],
            ...uniqueValues("channel").map(value => [value, value])
        ]);

        const sort = makeSelect("Sort applications", [
            ["name", "Name A-Z"],
            ["reverse", "Name Z-A"],
            ["latest", "Latest release"]
        ]);

        toolbar.append(
            search,
            category,
            platform,
            channel,
            sort
        );

        const summary = create("p", "registry-summary");
        summary.setAttribute("aria-live", "polite");

        const grid = create("div", "applications-grid");

        oldToolbar.replaceWith(toolbar);
        oldGrid.replaceWith(summary, grid);

        if (oldEmpty) oldEmpty.remove();

        function refresh() {
            const query = search.value.trim().toLowerCase();

            const results = applications.filter(application => {
                const text = [
                    application.name,
                    application.description,
                    application.category,
                    application.platform,
                    application.channel,
                    application.version,
                    application.distribution
                ].join(" ").toLowerCase();

                return text.includes(query) &&
                    (category.value === "all" ||
                     application.category === category.value) &&
                    (platform.value === "all" ||
                     application.platform === platform.value) &&
                    (channel.value === "all" ||
                     application.channel === channel.value);
            });

            results.sort((a, b) => {
                if (sort.value === "reverse") {
                    return b.name.localeCompare(a.name);
                }

                if (sort.value === "latest") {
                    return (b.releaseDate || "")
                        .localeCompare(a.releaseDate || "");
                }

                return a.name.localeCompare(b.name);
            });

            grid.replaceChildren();

            summary.textContent =
                results.length + " of " +
                applications.length + " applications";

            if (!results.length) {
                grid.appendChild(create(
                    "div",
                    "card registry-empty",
                    "No matching applications."
                ));
                return;
            }

            results.forEach(application => {
                grid.appendChild(createCard(application));
            });
        }

        search.addEventListener("input", refresh);

        [category, platform, channel, sort].forEach(control => {
            control.addEventListener("change", refresh);
        });

        refresh();
    }

    function renderDashboard() {
        const metrics = document.querySelectorAll(
            "#overview .metrics-grid .metric"
        );

        if (metrics.length < 3) return;

        const available = applications.filter(
            application => application.status === "available"
        );

        const latest = [...applications]
            .filter(application => application.releaseDate)
            .sort((a, b) =>
                b.releaseDate.localeCompare(a.releaseDate)
            )[0];

        metrics[0].querySelector("strong").textContent =
            String(available.length).padStart(2, "0");

        metrics[1].querySelector("strong").textContent =
            latest ? latest.version : "-";

        metrics[1].querySelector("p").textContent =
            latest
                ? latest.name + " " + latest.channel
                : "No releases";

        const distributions = [...new Set(
            available.map(application => application.distribution)
        )];

        metrics[2].querySelector("strong").textContent =
            distributions.length === 1
                ? distributions[0]
                : distributions.length ? "Mixed" : "-";

        metrics[2].querySelector("p").textContent =
            "Distribution channels";
    }

    function renderReleases() {
        const page = document.getElementById("releases");

        if (!page) return;

        const heading = page.querySelector(".page-heading");

        if (!heading) return;

        const releases = applications.flatMap(application =>
            (application.releases || []).map(release => ({
                ...release,
                application
            }))
        );

        releases.sort((a, b) =>
            (b.date || "").localeCompare(a.date || "")
        );

        const filters = create(
            "div",
            "registry-release-filters"
        );

        const product = makeSelect("Application", [
            ["all", "All applications"],
            ...applications.map(application => [
                application.id,
                application.name
            ])
        ]);

        const channel = makeSelect("Release channel", [
            ["all", "All channels"],
            ...[...new Set(releases.map(release => release.channel))]
                .map(value => [value, value])
        ]);

        filters.append(product, channel);

        const list = create("div");

        page.replaceChildren(heading, filters, list);

        function refresh() {
            list.replaceChildren();

            const matches = releases.filter(release =>
                (product.value === "all" ||
                 release.application.id === product.value) &&
                (channel.value === "all" ||
                 release.channel === channel.value)
            );

            if (!matches.length) {
                list.appendChild(create(
                    "div",
                    "card registry-empty",
                    "No matching releases."
                ));
                return;
            }

            matches.forEach(release => {
                const card = create(
                    "article",
                    "card registry-release"
                );

                const header = create(
                    "div",
                    "registry-release-header"
                );

                header.append(
                    create(
                        "h2",
                        "",
                        release.application.name +
                        " " + release.version
                    ),
                    statusLabel(release.channel)
                );

                card.append(
                    header,
                    create("small", "", formatDate(release.date)),
                    create("p", "", release.description)
                );

                const changes = create("ul");

                (release.changes || []).forEach(change => {
                    changes.appendChild(create("li", "", change));
                });

                card.append(
                    changes,
                    productLink(
                        release.application,
                        "Product details"
                    )
                );

                list.appendChild(card);
            });
        }

        product.addEventListener("change", refresh);
        channel.addEventListener("change", refresh);

        refresh();
    }

    renderApplications();
    renderDashboard();
    renderReleases();

    console.info(
        "Taco Application Engine initialized:",
        applications.length,
        "applications"
    );
})();
