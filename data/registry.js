"use strict";

window.TacoRegistry = {
    schemaVersion: 1,

    applications: [
        {
            id: "monitor",
            name: "Taco Monitor",
            description: "Advanced hardware monitoring and system diagnostics.",
            version: "1.0.0",
            channel: "Beta",
            status: "available",
            category: "System Utilities",
            platform: "Windows",
            distribution: "Private",
            icon: "assets/icons/monitor.svg",
            page: "#monitor",
            releaseDate: "2026-12-22",
            featured: true,

            releases: [
                {
                    version: "1.0.0",
                    channel: "Beta",
                    date: "2026-12-22",
                    description: "First functional private beta release.",
                    changes: [
                        "Unified hardware monitoring",
                        "System diagnostics",
                        "Customizable appearance",
                        "Performance statistics",
                        "Windows installer"
                    ]
                },
                {
                    version: "0.9.5",
                    channel: "RC",
                    date: null,
                    description: "Release candidate and stability testing.",
                    changes: [
                        "Performance improvements",
                        "Stability benchmark",
                        "Security review"
                    ]
                },
                {
                    version: "0.9.2",
                    channel: "Development",
                    date: null,
                    description: "Development release.",
                    changes: [
                        "Interface improvements",
                        "Performance testing"
                    ]
                }
            ]
        }
    ]
};
