import { initProjects } from "./projects.js?v=20261214-assets-dir";
import { initPhotos } from "./photos.js?v=20261214-assets-dir";
import { initAboutCarousel } from "./about.js";

async function loadComponents() {
    const includes = [...document.querySelectorAll("[data-include]")];
    await Promise.all(includes.map(async element => {
        const response = await fetch(element.dataset.include, { cache: "no-cache" });
        if (!response.ok) {
            throw new Error(`No se pudo cargar ${element.dataset.include}: ${response.status}`);
        }
        element.outerHTML = await response.text();
    }));
}

function normalizeInternalLinks() {
    const currentPath = window.location.pathname.replace(/index\.html$/, "");
    const sectionPath = currentPath.match(/^(.*\/)(?:about|portfolio|photos|legal)\/?$/);
    const basePath = sectionPath?.[1] ?? (currentPath.endsWith("/") ? currentPath : `${currentPath}/`);

    document.querySelectorAll("[data-site-asset]").forEach(element => {
        element.setAttribute("src", `${basePath}${element.dataset.siteAsset}`);
        element.removeAttribute("data-site-asset");
    });

    document.querySelectorAll('a[href^="/"]').forEach(link => {
        const href = link.getAttribute("href");
        if (href.startsWith("//")) return;
        link.setAttribute("href", `${basePath}${href.slice(1)}`);
    });
}

function initBackToTop() {
    const button = document.createElement("button");
    button.className = "back-to-top";
    button.type = "button";
    button.setAttribute("aria-label", "Volver arriba");
    button.hidden = true;
    button.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 19V5m-7 7 7-7 7 7" />
        </svg>
        <span>Volver arriba</span>
    `;
    document.body.append(button);

    const updateVisibility = () => {
        button.hidden = window.scrollY < 400;
    };

    window.addEventListener("scroll", updateVisibility, { passive: true });
    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    });
    updateVisibility();
}

document.addEventListener("DOMContentLoaded", async () => {
    initBackToTop();
    initAboutCarousel();

    try {
        await loadComponents();
    } catch (error) {
        console.error("Error al cargar los componentes de la página.", error);
        return;
    }

    normalizeInternalLinks();
    initProjects();
    initPhotos();
});
