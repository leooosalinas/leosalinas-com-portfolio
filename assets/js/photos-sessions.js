import { siteAsset } from "./site-assets.js?v=20261214-i18n2";
import { shuffleItems } from "./array-utils.js";

const photoSessions = [
    {
        title: {
            es: "Pepa Poduje",
            en: "Pepa Poduje",
            ca: "Pepa Poduje"
        },
        description: {
            es: "Técnica en Nutrición y Dietética, yogaterapeuta y especialista en nutrigenética y nutrigenómica, Pepa acompaña procesos de salud desde una mirada integradora. Esta sesión de retrato profesional refleja su vínculo con la nutrición y el movimiento. Más sobre su trabajo en <a href=\"https://123-nutricionymovimiento.com\" target=\"_blank\" rel=\"noopener noreferrer\">123-nutricionymovimiento.com</a>.",
            en: "A Nutrition and Dietetics Technician, yoga therapist, and specialist in nutrigenetics and nutrigenomics, Pepa takes an integrative approach to health. This professional portrait session captures her connection to nutrition and movement. Learn more at <a href=\"https://123-nutricionymovimiento.com\" target=\"_blank\" rel=\"noopener noreferrer\">123-nutricionymovimiento.com</a>.",
            ca: "Tècnica en Nutrició i Dietètica, iogaterapeuta i especialista en nutrigenètica i nutrigenòmica, la Pepa acompanya processos de salut amb una mirada integradora. Aquesta sessió de retrat professional reflecteix el seu vincle amb la nutrició i el moviment. Descobreix-ne més a <a href=\"https://123-nutricionymovimiento.com\" target=\"_blank\" rel=\"noopener noreferrer\">123-nutricionymovimiento.com</a>."
        },
        tags: {
            es: ["Retrato profesional", "Nutrición y bienestar", "Barcelona"],
            en: ["Professional portrait", "Nutrition and wellbeing", "Barcelona"],
            ca: ["Retrat professional", "Nutrició i benestar", "Barcelona"]
        },
        images: [
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-06.webp", "landscape"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-10.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-03.webp", "landscape"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-08.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-11.webp", "landscape"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-12.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-07.webp", "landscape"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-04.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-02.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-01.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-09.webp", "portrait"],
            ["assets/img/photos/sessions/pepa-poduje-photo-session-leonardo-salinas-05.webp", "portrait"]
        ]
    },
    {
        title: {
            es: "2026 Open Greencourt ITF Future M25 Sabadell",
            en: "2026 Open Greencourt ITF Future M25 Sabadell",
            ca: "2026 Open Greencourt ITF Future M25 Sabadell"
        },
        description: {
            es: "Con el apoyo de la organización del torneo y la dirección de marketing del Club Tennis Sabadell, fotografié el 2026 Open Greencourt ITF M25 Sabadell, torneo profesional celebrado durante la última semana de septiembre. <a href=\"https://www.world.tennis/en/tournament/m25-sabadell/esp/2026/m-itf-esp-2026-047/draws-and-results/\" target=\"_blank\" rel=\"noopener noreferrer\">Consulta el torneo y sus resultados</a>.",
            en: "With the support of the tournament organizers and the marketing team at Club Tennis Sabadell, I photographed the 2026 Open Greencourt ITF M25 Sabadell, a professional tournament held during the last week of September. <a href=\"https://www.world.tennis/en/tournament/m25-sabadell/esp/2026/m-itf-esp-2026-047/draws-and-results/\" target=\"_blank\" rel=\"noopener noreferrer\">View the tournament and its results</a>.",
            ca: "Amb el suport de l’organització del torneig i de la direcció de màrqueting del Club Tennis Sabadell, vaig fotografiar el 2026 Open Greencourt ITF M25 Sabadell, un torneig professional celebrat durant l’última setmana de setembre. <a href=\"https://www.world.tennis/en/tournament/m25-sabadell/esp/2026/m-itf-esp-2026-047/draws-and-results/\" target=\"_blank\" rel=\"noopener noreferrer\">Consulta el torneig i els resultats</a>."
        },
        tags: {
            es: ["Tenis", "Fotografía deportiva", "Sabadell"],
            en: ["Tennis", "Sports photography", "Sabadell"],
            ca: ["Tennis", "Fotografia esportiva", "Sabadell"]
        },
        images: [
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-09.webp", "landscape"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-03.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-06.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-08.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-07.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-05.webp", "landscape"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-02.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-11.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-04.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-12.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-01.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-10.webp", "portrait"],
            ["assets/img/photos/sessions/open-greencourt-2026-itf-m25-sabadell-leonardo-salinas-13.webp", "landscape"]
        ]
    },
    {
        title: {
            es: "Hailukong Barcelona",
            en: "Hailukong Barcelona",
            ca: "Hailukong Barcelona"
        },
        description: {
            es: "El Hailukong Barcelona me ha contratado en distintas ocasiones para fotografiar algunos de sus partidos de fútbol amateur en la Quarta Catalana y de su equipo infantil. Una mirada a la pasión, el esfuerzo y el compañerismo dentro y fuera del campo.",
            en: "Hailukong Barcelona has occasionally hired me to photograph some of its amateur football matches in the Quarta Catalana, as well as games played by its youth team. A look at the passion, effort and teamwork on and off the pitch.",
            ca: "El Hailukong Barcelona m’ha contractat ocasionalment per fotografiar alguns dels seus partits de futbol amateur a la Quarta Catalana i de l’equip infantil. Una mirada a la passió, l’esforç i el companyerisme dins i fora del camp."
        },
        tags: {
            es: ["Fútbol base", "Fotografía deportiva", "Barcelona"],
            en: ["Youth football", "Sports photography", "Barcelona"],
            ca: ["Futbol base", "Fotografia esportiva", "Barcelona"]
        },
        images: [
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-09.webp", "landscape"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-03.webp", "portrait"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-05.webp", "landscape"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-02.webp", "portrait"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-11.webp", "landscape"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-04.webp", "portrait"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-06.webp", "landscape"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-07.webp", "portrait"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-01.webp", "landscape"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-10.webp", "portrait"],
            ["assets/img/photos/sessions/hailukong-barcelona-futbol-leonardo-salinas-08.webp", "portrait"]
        ]
    },
    {
        title: {
            es: "Cal Fruitós",
            en: "Cal Fruitós",
            ca: "Cal Fruitós"
        },
        description: {
            es: "Trabajo en Cal Fruitós Travessera de Dalt y, con ganas de aportar más allá de mi día a día, propuse crear fotografías para su perfil de Google y contenido para sus redes sociales. Descubre la tienda en <a href=\"https://www.instagram.com/calfruitostravessera/\" target=\"_blank\" rel=\"noopener noreferrer\">@calfruitostravessera</a>.",
            en: "I work at Cal Fruitós Travessera de Dalt and, eager to contribute beyond my day-to-day role, I created photographs for its Google profile and content for its social media. Visit the shop on Instagram: <a href=\"https://www.instagram.com/calfruitostravessera/\" target=\"_blank\" rel=\"noopener noreferrer\">@calfruitostravessera</a>.",
            ca: "Treballo a Cal Fruitós Travessera de Dalt i, amb ganes d’aportar més enllà del meu dia a dia, vaig proposar crear fotografies per al seu perfil de Google i contingut per a les xarxes socials. Descobreix la botiga a <a href=\"https://www.instagram.com/calfruitostravessera/\" target=\"_blank\" rel=\"noopener noreferrer\">@calfruitostravessera</a>."
        },
        tags: {
            es: ["Comercio local", "Fotografía de producto", "Barcelona"],
            en: ["Local business", "Product photography", "Barcelona"],
            ca: ["Comerç local", "Fotografia de producte", "Barcelona"]
        },
        images: [
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-05.webp", "landscape"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-03.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-02.webp", "landscape"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-09.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-01.webp", "landscape"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-08.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-13.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-04.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-11.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-07.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-12.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-06.webp", "portrait"],
            ["assets/img/photos/sessions/cal-fruitos-photo-session-leonardo-salinas-10.webp", "portrait"]
        ]
    }
];

const sessionText = {
    es: {
        sample: "Imágenes de ejemplo",
        imageAlt: (title, isSample) => isSample ? `Imagen de ejemplo para la sesión ${title}` : `Fotografía de la sesión ${title}`,
        galleryLabel: title => `Fotografías de la sesión ${title}`
    },
    en: {
        sample: "Sample images",
        imageAlt: (title, isSample) => isSample ? `Sample image for the ${title} photo session` : `Photograph from the ${title} photo session`,
        galleryLabel: title => `Photographs from the ${title} session`
    },
    ca: {
        sample: "Imatges de mostra",
        imageAlt: (title, isSample) => isSample ? `Imatge de mostra de la sessió ${title}` : `Fotografia de la sessió ${title}`,
        galleryLabel: title => `Fotografies de la sessió ${title}`
    }
};

function localized(value, language) {
    return value[language] ?? value.es;
}

function renderSessionImage(path, orientation, alt) {
    return `
        <figure class="photo-session-image photo-session-image--${orientation}">
            <img
                src="${siteAsset(path)}"
                alt="${alt}"
                loading="lazy"
                decoding="async"
                width="${orientation === "landscape" ? 1200 : 800}"
                height="${orientation === "landscape" ? 800 : 1200}">
        </figure>
    `;
}

export function initPhotoSessions() {
    const container = document.querySelector("[data-photo-sessions]");
    const previewContainer = document.querySelector("[data-photo-session-preview]");
    if (!container && !previewContainer) return;

    const language = document.documentElement.lang.slice(0, 2);
    const text = sessionText[language] ?? sessionText.en;

    if (container) container.innerHTML = photoSessions.map(session => {
        const title = localized(session.title, language);
        const description = localized(session.description, language);
        const tags = localized(session.tags, language);
        const images = session.images.map(([path, orientation]) =>
            renderSessionImage(path, orientation, text.imageAlt(title, session.isSample))
        ).join("");

        return `
            <article class="photo-session">
                <header class="photo-session-heading">
                    <h2>${title}</h2>
                    ${session.isSample ? `<span class="photo-session-sample">${text.sample}</span>` : ""}
                    <div class="photo-session-tags" aria-label="${language === "es" ? "Etiquetas" : language === "ca" ? "Etiquetes" : "Tags"}">
                        ${tags.map(tag => `<span>${tag}</span>`).join("")}
                    </div>
                    <p class="photo-session-description">${description}</p>
                </header>
                <div class="photo-session-gallery" aria-label="${text.galleryLabel(title)}">
                    ${images}
                </div>
            </article>
        `;
    }).join("");

    if (previewContainer) {
        const images = photoSessions.flatMap(session => session.images.map(([path, orientation]) => ({
            path,
            orientation,
            title: localized(session.title, language),
            isSample: session.isSample
        })));
        const landscapes = shuffleItems(images.filter(image => image.orientation === "landscape")).slice(0, 4);
        const portraits = shuffleItems(images.filter(image => image.orientation === "portrait")).slice(0, 8);
        const previewCount = Math.min(landscapes.length, Math.floor(portraits.length / 2));
        const previewImages = Array.from({ length: previewCount * 3 }, (_, index) =>
            index % 3 === 0
                ? landscapes[Math.floor(index / 3)]
                : portraits[Math.floor(index / 3) * 2 + (index % 3) - 1]
        );

        previewContainer.innerHTML = previewImages.map(image => renderSessionImage(
            image.path,
            image.orientation,
            text.imageAlt(image.title, image.isSample)
        )).join("");
    }
}
