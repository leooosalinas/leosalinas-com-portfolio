import { initProjects } from "./projects.js?v=20261216-project-link-hover1";
import { initPhotos } from "./photos.js?v=20261222-spanish-photo-preview1";
import { initPhotoSessions } from "./photos-sessions.js?v=20261222-session-preview-layout1";
import { initAboutCarousel } from "./about.js";

const pathSegments = window.location.pathname.split("/").filter(Boolean);
const isGitHubProjectPage = window.location.hostname.endsWith(".github.io")
    && pathSegments.length > 0
    && !["es", "en", "ca"].includes(pathSegments[0]);
const siteBasePath = isGitHubProjectPage ? `/${pathSegments[0]}` : "";

const interfaceText = {
    es: {
        portfolio: "Portfolio",
        photos: "Fotografías",
        photoGallery: "Galería",
        photoSessions: "Sesiones",
        about: "Sobre mí",
        contact: "Contacto",
        contactHeading: "¿Tienes un proyecto, una oferta de trabajo o sólo quieres saludar?",
        orMessage: "o un DM por",
        legal: "Aviso legal y privacidad",
        home: "Leo(nardo) Salinas, inicio",
        mainNavigation: "Navegación principal",
        languageSelection: "Selección de idioma",
        socialContact: "Redes y contacto",
        humanCurious: "Ser humano. Curioso.",
        footerIllustration: "Pulito Punky, de Leonardo Salinas",
        menu: "Menú",
        openMenu: "Abrir menú",
        close: "Cerrar",
        mobileNavigation: "Navegación móvil",
        fromBarcelona: "desde Barcelona con amor 🖤",
        backToTop: "Volver arriba"
    },
    en: {
        portfolio: "Portfolio",
        photos: "Photography",
        photoGallery: "Gallery",
        photoSessions: "Sessions",
        about: "About me",
        contact: "Contact",
        contactHeading: "Have a project, a job opportunity, or just want to say hello?",
        orMessage: "or send me a DM on",
        legal: "Legal notice and privacy",
        home: "Leo(nardo) Salinas, home",
        mainNavigation: "Main navigation",
        languageSelection: "Language selection",
        socialContact: "Social media and contact",
        humanCurious: "Human. Curious.",
        footerIllustration: "Pulito Punky, by Leonardo Salinas",
        menu: "Menu",
        openMenu: "Open menu",
        close: "Close",
        mobileNavigation: "Mobile navigation",
        fromBarcelona: "from Barcelona with love 🖤",
        backToTop: "Back to top"
    },
    ca: {
        portfolio: "Portfolio",
        photos: "Fotografies",
        photoGallery: "Galeria",
        photoSessions: "Sessions",
        about: "Sobre mi",
        contact: "Contacte",
        contactHeading: "Tens un projecte, una oferta de feina o simplement vols saludar?",
        orMessage: "o envia'm un DM per",
        legal: "Avís legal i privacitat",
        home: "Leo(nardo) Salinas, inici",
        mainNavigation: "Navegació principal",
        languageSelection: "Selecció d’idioma",
        socialContact: "Xarxes i contacte",
        humanCurious: "Humà. Curiós.",
        footerIllustration: "En Pulito Punky, de Leonardo Salinas",
        menu: "Menú",
        openMenu: "Obre el menú",
        close: "Tanca",
        mobileNavigation: "Navegació mòbil",
        fromBarcelona: "des de Barcelona amb amor 🖤",
        backToTop: "Torna a dalt"
    }
};

function getLanguage() {
    const language = document.documentElement.lang.slice(0, 2).toLowerCase();
    return Object.hasOwn(interfaceText, language) ? language : "en";
}

function sitePath(path) {
    return `${siteBasePath}/${path.replace(/^\/+/, "")}`;
}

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

function closeMobileNavigation(onClosed) {
    const navigation = document.querySelector("#mobile-navigation");
    if (!navigation?.classList.contains("show")) {
        onClosed();
        return;
    }

    navigation.addEventListener("hidden.bs.offcanvas", () => {
        window.setTimeout(onClosed, 0);
    }, { once: true });
    bootstrap.Offcanvas.getOrCreateInstance(navigation).hide();
}

function normalizeInternalLinks() {
    const language = getLanguage();

    document.querySelectorAll("[data-site-asset]").forEach(element => {
        element.setAttribute("src", sitePath(element.dataset.siteAsset));
        element.removeAttribute("data-site-asset");
    });

    document.querySelectorAll("[data-site-home]").forEach(link => {
        link.href = sitePath(`${language}/`);
    });
    document.querySelectorAll("[data-site-route]").forEach(link => {
        link.href = sitePath(`${language}/${link.dataset.siteRoute}/`);
        if (link.closest(".mobile-nav")) {
            link.addEventListener("click", event => {
                event.preventDefault();
                closeMobileNavigation(() => window.location.assign(link.href));
            });
        }
    });
    document.querySelectorAll("[data-site-contact]").forEach(link => {
        link.href = `${window.location.pathname}#contact`;
        link.addEventListener("click", event => {
            const contactSection = document.getElementById("contact");
            if (!contactSection) return;

            event.preventDefault();
            const scrollToContact = () => {
                window.history.pushState(null, "", link.href);
                contactSection.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
                });
            };
            if (link.closest(".mobile-nav")) {
                closeMobileNavigation(scrollToContact);
            } else {
                scrollToContact();
            }
        });
    });
    document.querySelectorAll("[data-language-switch]").forEach(link => {
        const targetLanguage = link.dataset.languageSwitch;
        const currentPath = window.location.pathname.slice(siteBasePath.length);
        const currentRoute = currentPath.replace(/^\/(?:es|en|ca)(?=\/|$)/, "");
        link.href = sitePath(`${targetLanguage}${currentRoute || "/"}`);
        if (targetLanguage === language) {
            link.setAttribute("aria-current", "page");
        }
        link.addEventListener("click", () => {
            try {
                localStorage.setItem("preferred-language", targetLanguage);
            } catch (error) {
                console.warn("Could not save the language preference.", error);
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.href = `${window.location.pathname}${link.getAttribute("href")}`;
    });

    const translations = interfaceText[language];
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const translation = translations[element.dataset.i18n];
        if (translation) element.textContent = translation;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        const translation = translations[element.dataset.i18nAriaLabel];
        if (translation) element.setAttribute("aria-label", translation);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(element => {
        const translation = translations[element.dataset.i18nAlt];
        if (translation) element.setAttribute("alt", translation);
    });
}

function initBackToTop() {
    const button = document.createElement("button");
    button.className = "back-to-top";
    button.type = "button";
    const backToTopLabel = interfaceText[getLanguage()].backToTop;
    button.setAttribute("aria-label", backToTopLabel);
    button.hidden = true;
    button.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 19V5m-7 7 7-7 7 7" />
        </svg>
        <span>${backToTopLabel}</span>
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
    window.siteTheme.init();
    initProjects();
    initPhotos();
    initPhotoSessions();
});
