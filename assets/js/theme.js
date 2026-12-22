(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const labels = {
        es: { dark: "Cambiar al modo oscuro", light: "Cambiar al modo claro" },
        ca: { dark: "Canvia al mode fosc", light: "Canvia al mode clar" },
        en: { dark: "Switch to dark mode", light: "Switch to light mode" }
    };
    let preference = null;

    try {
        const saved = localStorage.getItem("preferred-theme");
        if (saved === "dark" || saved === "light") preference = saved;
    } catch (error) {
        console.warn("Could not read the saved theme preference.", error);
    }

    function applyTheme() {
        const theme = preference || (systemTheme.matches ? "dark" : "light");
        root.dataset.theme = theme;
        const button = document.querySelector(".theme-toggle");
        if (button) {
            const language = root.lang.slice(0, 2).toLowerCase();
            button.setAttribute("aria-label", (labels[language] || labels.en)[theme === "dark" ? "light" : "dark"]);
        }
        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) themeColor.content = theme === "dark" ? "#1c1b1a" : "#fffaf7";
    }

    applyTheme();
    systemTheme.addEventListener("change", () => {
        if (!preference) applyTheme();
    });

    window.siteTheme = {
        init() {
            const button = document.querySelector(".theme-toggle");
            if (!button) return;
            applyTheme();
            button.addEventListener("click", () => {
                preference = root.dataset.theme === "dark" ? "light" : "dark";
                try {
                    localStorage.setItem("preferred-theme", preference);
                } catch (error) {
                    console.warn("Could not save the theme preference.", error);
                }
                applyTheme();
            });
        }
    };
})();
