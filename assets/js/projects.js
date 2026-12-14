// Edita estos cuatro proyectos: media, metadatos, etiquetas, título y tamaño visual.
// Usa layout: "wide" para una columna o layout: "half" para compartir la fila.
import { siteAsset } from "./site-assets.js?v=20261214-assets-dir";

const projects = [
    {
        title: "Co-fundador de una plataforma de noticias y contenido de esports en Latinoamérica",
        description: "Encabecé la dirección editorial y estratégica de <mark>Juegaesports.com</mark>, un medio digital especializado en esports, definiendo su línea de contenidos y cobertura competitiva. Coordiné al equipo creativo y gestioné el desarrollo web y SEO para optimizar su crecimiento orgánico.",
        href: "#",
        newTab: false,
        date: "2025",
        location: "Latinoamérica",
        tags: ["Esports", "Dirección", "Branding", "Contenidos"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/juegaesports-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/juegaesports-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Juegaesports.com, noticias y contenido de esports en Latam"
        }
    },
    {
        title: "Aportando al lanzamiento de un nuevo evento de boxeo entre celebridades en México",
        description: "Estuve a cargo del levantamiento de marca y el desarrollo narrativo durante la fase de prelanzamiento de <mark>Ring Royale</mark>, un nuevo evento de boxeo entre celebridades, realizado en Monterrey, México. Definí la estrategia de comunicación inicial y storytelling para conectar con audiencias digitales.",
        href: "#",
        newTab: false,
        date: "Oct-Dic 2025",
        location: "México",
        tags: ["Estrategia de marca", "Comunicación", "Eventos en vivo"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/ring-royale-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/ring-royale-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Teaser Ring Royale"
        }
    },
    {
        title: "Liderando la comunicación, contenido y storytelling para una organización profesional de Artes Marciales Mixtas",
        description: "A través de la agencia Mashin, dirigí la estrategia de comunicación digital, narrativa y difusión de eventos en vivo para <mark>LUX Fight League</mark>, la organización de MMA más importante de Latinoamérica. Supervisé la producción audiovisual previa y durante sus eventos en vivo, alcanzando millones de visualizaciones en redes sociales.",
        href: "#",
        newTab: false,
        date: "2021-2023",
        location: "México",
        tags: ["MMA", "Comunicación", "Contenidos", "Eventos en Vivo"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/reel-lux-fight-league-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/reel-lux-fight-league-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel LUX Fight League, liga profesional de Artes Marciales Mixtas (MMA)"
        }
    },
    {
        title: "Trayendo de regreso a la escena competitiva a un club de esports de Chile",
        description: "Lideré el relanzamiento estratégico y operativo de <mark>Kaos Latin Gamers (KLG)</mark>, un reconocido club de esports, estructurando su identidad visual y presencia digital. Fui parte de la apertura de divisiones (Valorant, EA SPORTS FC, Pokémon TCG) y la contratación de jugadores y staff.",
        href: "#",
        newTab: false,
        date: "2024-2025",
        location: "Chile (Remoto)",
        tags: ["Esports", "Gaming", "Dirección de Proyecto"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/kaos-latin-gamers-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/kaos-latin-gamers-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Kaos Latin Gamers KLG"
        }
    },
    {
        title: "Desarrollando el branding y presencia corporativa para proyecto de casino en el metaverso a través de realidad virtual",
        description: "Desarrollé el branding, la estrategia de comunicación y la presencia corporativa del proyecto <mark>Land Vegas</mark>, un casino inmersivo en realidad virtual vinculado a la industria del gaming. Construí su narrativa digital para acercar una propuesta tecnológica innovadora al sector del entretenimiento y el iGaming.",
        href: "#",
        newTab: false,
        date: "2022-2023",
        location: "Chile (Remoto)",
        tags: ["iGaming", "VR", "Branding", "Comunicación Corporativa"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/land-vegas-vr-gaming-metaverse-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/land-vegas-vr-gaming-metaverse-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Land Vegas, VR Gaming Metaverse"
        }
    },
    {
        title: "Dirigiendo actividades y contenidos para un evento masivo de videojuegos y cultura gaming en Chile y Colombia",
        description: "Lideré, durante años, la dirección de contenidos y programación integral de <mark>FestiGame</mark>, el mayor festival gamer de Sudamérica (+40.000 asistentes en Santiago de Chile y +25.000 asistentes en Bogotá, Colombia), coordinando actividades y equipos humanos detrás de ellos. Articulé activaciones inéditas con gigantes globales como PlayStation, Nintendo, Xbox, Twitch, EA, Ubisoft, 2K, Konami, Warner Bros y Epic Games, entre otros.",
        href: "#",
        newTab: false,
        date: "2013-2019",
        location: "Chile",
        tags: ["Gaming", "Eventos Masivos", "Dirección de Contenidos"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/festigame-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/festigame-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel FestiGame Chile"
        }
    },
    {
        title: "Realizando sesiones de fotografía comercial, deportiva y de retrato para marcas y profesionales",
        description: "Selección de proyectos fotográficos realizados para <mark>locales comerciales, competiciones deportivas y retratos para clientes particulares</mark>. Un recorrido visual enfocado en capturar la acción del deporte en vivo, la identidad de espacios gastronómicos y la naturalidad en sesiones de retrato profesional.",
        href: "#",
        newTab: false,
        date: "2023-Presente",
        location: "Freelance",
        tags: ["Fotografía Profesional", "Contenido Visual", "Retrato"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/sesion-fotos-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/sesion-fotos-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Sesiones de Fotos x Leo(nardo) Salinas"
        }
    },
    {
        title: "Produciendo reels y piezas audiovisuales para comercios locales y música en vivo en Barcelona",
        description: "Creación de contenido audiovisual en formato corto para potenciar la identidad digital de negocios de barrio en Barcelona, tales como <mark>Atòmïc Bar, Entre Latas, Llibreria Sonora y Broken Heart Tattoo</mark>, sumando registros audiovisuales de las visitas de <mark>Acid Coco y Jazztick</mark> a la escena local.",
        href: "#",
        newTab: false,
        date: "2023-Presente",
        location: "Freelance",
        tags: ["Producción Audiovisual", "Contenido Digital", "Comercio Local", "Música en Vivo"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/videos-locales-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/videos-locales-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel de Vídeos x Leo(nardo) Salinas"
        }
    },
    {
        title: "Gestionando la comunicación corporativa y digital para una empresa de live casino",
        description: "Estuve a cargo de la comunicación corporativa y la estrategia de contenidos en redes sociales para <mark>Sprint Gaming</mark>, un proyecto de casino en vivo con estudios en San Lorenzo, Paraguay. Definí su narrativa digital para posicionar la marca dentro de la industria del entretenimiento y el iGaming.",
        href: "#",
        newTab: false,
        date: "2023",
        location: "Paraguay",
        tags: ["Live Casino", "iGaming", "Comunicación Corporativa", "Contenidos"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/sprint-gaming-live-roulette-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/sprint-gaming-live-roulette-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Sprint Gaming"
        }
    },
    {
        title: "Renovando la imagen, web y contenido digital de una pastelería artesanal en Barcelona",
        description: "Desarrollé la renovación de imagen, estrategia de comunicación y presencia digital de <mark>Symi Pastisseria</mark>, una pastelería 100% artesanal ubicada en el barrio de Sants, Barcelona. Desarrollé su nuevo sitio web junto con la producción de fotografía, vídeo y contenido para redes sociales.",
        href: "#",
        newTab: false,
        date: "2024-2025",
        location: "Barcelona, España",
        tags: ["Pastisseria", "Redes Sociales", "Fotos", "Vídeos"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/symi-pastisseria-videos-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/symi-pastisseria-videos-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Symi Pastisseria"
        }
    },
    {
        title: "Desarrollando la identidad integral, diseño de local y web para un comercio gastronómico de Palamós",
        description: "Creé desde cero la identidad visual, la carta y el diseño completo de tienda (frontis e interiores) para <mark>Rostisseria Tony's</mark>, en Palamós, Girona. Además, desarrollé su sitio web con optimización SEO y el contenido inicial para el lanzamiento de sus redes sociales.",
        href: "#",
        newTab: false,
        date: "2020-2021",
        location: "Girona, España",
        tags: ["Rostisseria", "Branding", "Web", "Contenidos"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/rostisseria-tonys-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/rostisseria-tonys-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Rostisseria Tony's, Pollastre a l'Ast i molt plat més. Palamós, Girona."
        }
    },
    {
        title: "Creando contenido audiovisual y la carta digital multilingüe con QR para un bar en Gràcia",
        description: "Produje fotografías y reels para potenciar la presencia digital en redes sociales y el perfil de google de <mark>Atòmïc Bar</mark>, un bar íntimo ubicado en el barrio de Gràcia, Barcelona. Adicionalmente, desarrollé su carta online en tres idiomas con sistema de acceso mediante código QR.",
        href: "#",
        newTab: false,
        date: "2024",
        location: "Barcelona, España",
        tags: ["Bar", "Contenido Audiovisual", "Redes Sociales", "QR Menu", "Web"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/atomic-bar-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/atomic-bar-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "QR Menu Atòmïc Bar, en el barrio de Gràcia, en Barcelona."
        }
    },
    {
        title: "Liderando el lanzamiento de marca y estrategia visual para un salón de belleza en El Prat",
        description: "Estuve a cargo del branding y lanzamiento de marca de <mark>Nailash Experience</mark> (ahora 'La Femme Beauty'), un centro de estética ubicado en El Prat de Llobregat, Barcelona. Produje sesiones de fotografía, vídeos y contenido estratégico para construir su comunidad y presencia en redes sociales.",
        href: "#",
        newTab: false,
        date: "2021",
        location: "Barcelona, España",
        tags: ["Salón de Belleza", "Branding", "Contenido", "Redes Sociales"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/nailash-experience-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/nailash-experience-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Nailash Experience (ahora La Femme Beauty), un salón de belleza ubicado en El Prat de Llobregat, Barcelona, España."
        }
    },
    {
        title: "Potenciando la imagen y comunicación digital de un espacio de coworking en Girona",
        description: "Desarrollé el mejoramiento de imagen y una nueva línea de contenidos para redes sociales en <mark>Coworking Epicentre Palamós</mark>, un espacio de oficinas en Palamós, Girona. Realizamos vídeo tours de los espacios, fotografía de instalaciones, piezas informativas y creatividades para atraer profesionales y empresas.",
        href: "#",
        newTab: false,
        date: "2020",
        location: "Girona, España",
        tags: ["Coworking", "Contenido", "Redes Sociales"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/coworking-epicentre-palamos-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/coworking-epicentre-palamos-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Coworking Epicentre Palamós, espacio de estudio, trabajo y networking, ubicado en Palamós, Girona, España."
        }
    },
    {
        title: "Coordinando comunicaciones oficiales como FIA Runner en carrera internacional de Formula E",
        description: "Me desempeñé como FIA Runner, contratado por FADECH, durante el <mark>Formula E Santiago ePrix 2020</mark>, realizado en Santiago de Chile. Gestioné el flujo de información crítica y documentación oficial entre la dirección de carrera y los equipos competidores en un entorno deportivo de alta exigencia.",
        href: "#",
        newTab: false,
        date: "2020",
        location: "Santiago de Chile",
        tags: ["Racing", "FIA", "FADECH", "Comunicación"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/formula-e-runner-race-control-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/formula-e-runner-race-control-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "FIA Runner para el Santiago ePrix 2020 de la Formula E."
        }
    },
    {
        title: "Dirigiendo los contenidos de un evento gamer televisado a nivel nacional en Teletón",
        description: "En trabajo en conjunto entre el área de contenidos de Teletón y FestiGame, estuve a cargo de los contenidos, la parrilla de escenario y las actividades para asistentes de <mark>Gamertón by FestiGame 2018</mark>, transmitido en cadena nacional dentro de la Teletón. El espacio superó los 48 puntos de rating, consolidándose como uno de los bloques más vistos de la jornada televisiva.",
        href: "#",
        newTab: false,
        date: "2018",
        location: "Chile",
        tags: ["Gaming", "Cosplay", "Influencers", "Evento TV en vivo"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/gamerton-teleton-festigame-2018-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/gamerton-teleton-festigame-2018-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Gamertón by FestiGame 2018, bloque de entretenimiento para Teletón 2018, en vivo por televisión a nivel nacional."
        }
    },
    {
        title: "Representando y gestionando la carrera de un jugador profesional de esports",
        description: "Fui representante de <mark>Camilo 'Olimaclan' Lara</mark>, uno de los jugadores profesionales de EA FIFA más destacados de Chile y Latinoamérica. Estuve a cargo de su gestión comercial, posicionamiento de marca personal y desarrollo de oportunidades dentro de la escena competitiva.",
        href: "#",
        newTab: false,
        date: "2017-2018",
        location: "Chile",
        tags: ["Gaming", "EA FIFA", "Representación de talento"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/olimaclan-uc-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/olimaclan-uc-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Representación de Camilo 'Olimaclan' Lara, jugador profesional de EA FIFA."
        }
    },
    {
        title: "Co-produciendo y liderando el rescate comunicacional de un festival por la diversidad",
        description: "Asumí la co-producción general y gestión de crisis comunicacional para <mark>Expo Diversidad 2018</mark>, evento realizado en Estación Mapocho, Santiago de Chile, enfocado en unir y visibilizar a la comunidad LGBTIQ+. Reestructuré su narrativa y apoyo para venta de entradas en tiempo récord para asegurar la convocatoria.",
        href: "#",
        newTab: false,
        date: "2018",
        location: "Santiago de Chile",
        tags: ["Comunidad LGBTIQ+", "Co-Producción", "Evento"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/expo-diversidad-2018-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/expo-diversidad-2018-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Expo Diversidad 2018, evento realizado en Estación Mapocho, en Santiago de Chile."
        }
    },
    {
        title: "Apoyando las comunicaciones para ciclo de innovación social y música en Chile",
        description: "Realicé labores para el ciclo <mark>'fiiS emergente'</mark>, parte de la programación oficial de <mark>fiiS 2016</mark> en Santiago de Chile. Fui parte del equipo de comunicaciones, apoyando en la difusión y visibilidad de artistas y proyectos emergentes dentro de este encuentro de innovación social.",
        href: "#",
        newTab: false,
        date: "2016",
        location: "Santiago de Chile",
        tags: ["Charlas", "Evento", "Comunicación"],
        layout: "half",
        media: {
            type: "image",
            src: siteAsset("assets/img/portfolio/fiis-2016-charlas-leonardo-salinas.webp"),
            alt: "Charlas de fiiS 2016, ciclo fiiS emergente."
        }
    },
    {
        title: "Co-produciendo contenidos tecnológicos y educativos para feria escolar ministerial",
        description: "Fui parte del equipo de contenidos de <mark>ExpoNauta 2014 & 2015</mark>, encuentro sobre robótica y nuevas tecnologías organizado por el departamento Enlaces del Ministerio de Educación de Chile (MINEDUC). En conjunto, diseñamos experiencias que convocaron a más de 1.000 estudiantes de enseñanza básica.",
        href: "#",
        newTab: false,
        date: "2014-2015",
        location: "Santiago de Chile",
        tags: ["Evento educativo", "Co-Producción de Contenidos", "MINEDUC"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/exponauta-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/exponauta-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel ExpoNauta, evento para estudiantes, organizado por el Ministerio de Educación de Chile."
        }
    },
    {
        title: "Co-produciendo un encuentro de innovación tecnológica y robótica para docentes",
        description: "Participé en la producción y desarrollo de contenidos para <mark>ExpoEnlaces 2015</mark>, evento educativo impulsado por el departamento Enlaces del Ministerio de Educación de Chile (MINEDUC). La instancia acercó la robótica, la computación y nuevas herramientas digitales a profesores para transformar sus metodologías en el aula.",
        href: "#",
        newTab: false,
        date: "2015",
        location: "Santiago de Chile",
        tags: ["Evento pedagógico", "Apoyo de Producción", "MINEDUC"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/expoenlaces-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/expoenlaces-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel ExpoEnlaces, evento para profesores y docentes, organizado por el Ministerio de Educación de Chile."
        }
    },
    {
        title: "Apoyo en producción y dirección de prensa de un desfile de moda en Viña del Mar",
        description: "Junto al equipo de Grupo Pasarela, participé en la producción y gestión de prensa para <mark>Pasarela Enjoy Viña del Mar</mark>, evento de moda celebrado en los jardines del Casino de Viña del Mar como antesala al reconocido festival de la ciudad. Coordiné la cobertura de medios y el despliegue mediático del desfile.",
        href: "#",
        newTab: false,
        date: "2015-2017",
        location: "Viña del Mar, Chile",
        tags: ["Evento de moda", "Co-Producción", "Medios"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/grupo-pasarela-enjoy-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/grupo-pasarela-enjoy-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Pasarela Enjoy Viña del Mar, evento de moda anual realizados en los jardines del Casino de Viña del Mar."
        }
    },
    {
        title: "Co-fundador y director general de un medio digital de videojuegos en español",
        description: "Co-fundé y asumí la dirección general de <mark>Glitch.cl</mark>, portal especializado en noticias y contenido de cultura gamer en español. Junto a un hermoso equipo de personas, lideramos juntos la línea editorial, la cobertura de grandes eventos y entrevistas exclusivas con referentes y ejecutivos de la industria.",
        href: "#",
        newTab: false,
        date: "2010-2012",
        location: "Chile",
        tags: ["Gaming", "Medio de Comunicación", "Dirección"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/glitch-reel-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/glitch-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Glitch.cl, portal de noticias y columnas de videojuegos en español."
        }
    },
    {
        title: "Creando sitios web, identidad visual y piezas multimedia para diversas industrias",
        description: "Selección de encargos freelance y proyectos desarrollados junto a agencias para marcas reconocidas como <mark>Entel, LG (Proyecto Sonrisas), Inmobiliaria Imagina, Gimnasios Energy y FestiGame</mark>, entre otros. El alcance abarcó desde el diseño web y branding hasta presentaciones corporativas y activos digitales.",
        href: "#",
        newTab: false,
        date: "1998-2014",
        location: "Chile",
        tags: ["Desarrollo Web", "Branding", "Multimedia", "Soluciones Digitales"],
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/proyectos-multimedia-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/proyectos-multimedia-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Colección de proyectos multimedia realizados por Leo(nardo) Salinas"
        }
    }
];

let youtubeApiPromise;
const youtubePlayers = new WeakMap();

function renderProjects() {
    const grid = document.querySelector("#project-grid");
    if (!grid) return;

    const isDedicatedPortfolio = Boolean(grid.closest(".portfolio-page"));
    const projectsPerPage = 4;
    let visibleProjectCount = 0;
    let loadObserver;

    const loadOnScroll = () => {
        if (!isDedicatedPortfolio || loadObserver) return;

        if (visibleProjectCount >= projects.length) {
            window.removeEventListener("scroll", loadOnScroll);
            return;
        }

        const lastProject = grid.lastElementChild;
        if (lastProject && lastProject.getBoundingClientRect().top <= window.innerHeight + 200) {
            appendNextBatch();
        }
    };

    const renderProject = project => {
        const newTabAttributes = project.newTab ? 'target="_blank" rel="noopener noreferrer"' : "";
        const media = project.media.type === "youtube" ? `
            <div class="project-video youtube-player" data-video-id="${project.media.videoId}" data-lazy-poster="${project.media.poster}" aria-label="Reproducir o pausar video: ${project.media.alt}" aria-pressed="false" aria-busy="true" tabindex="0" role="button">
                <div class="youtube-player-frame"></div>
            </div>
        ` : project.media.type === "video" ? `
            <video class="project-video" data-lazy-src="${project.media.src}" data-lazy-poster="${project.media.poster}" aria-label="Reproducir o pausar video: ${project.media.alt}" aria-pressed="false" muted loop playsinline preload="none" tabindex="0" role="button"></video>
        ` : `
            <img src="${project.media.src}" alt="${project.media.alt}" loading="lazy" decoding="async">
        `;
        return `
            <article class="project-card${project.layout === "wide" ? " project-card--wide" : ""}">
                <div class="project-media">${media}</div>
                <p class="project-meta">
                    <span>${project.date}</span>
                    <span>${project.location}</span>
                    ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
                </p>
                <h3><a href="${project.href}" ${newTabAttributes}>${project.title}</a></h3>
                <p class="project-description"><a href="${project.href}" ${newTabAttributes}>${project.description}</a></p>
            </article>
        `;
    };

    const appendNextBatch = () => {
        if (visibleProjectCount >= projects.length) {
            loadObserver?.disconnect();
            return;
        }

        const previousLastProject = grid.lastElementChild;
        if (previousLastProject) loadObserver?.unobserve(previousLastProject);

        const batchStart = visibleProjectCount;
        const nextProjects = projects.slice(batchStart, batchStart + projectsPerPage);
        if (!nextProjects.length) return;

        grid.insertAdjacentHTML("beforeend", nextProjects.map(renderProject).join(""));
        visibleProjectCount += nextProjects.length;

        [...grid.children]
            .slice(batchStart, visibleProjectCount)
            .forEach(bindProjectVideos);

        if (isDedicatedPortfolio && visibleProjectCount < projects.length) {
            if (loadObserver) {
                loadObserver.observe(grid.lastElementChild);
            } else {
                window.requestAnimationFrame(loadOnScroll);
            }
        } else {
            loadObserver?.disconnect();
            window.removeEventListener("scroll", loadOnScroll);
        }
    };

    if (isDedicatedPortfolio && "IntersectionObserver" in window) {
        loadObserver = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) appendNextBatch();
        }, { rootMargin: "200px 0px" });
    } else if (isDedicatedPortfolio) {
        window.addEventListener("scroll", loadOnScroll, { passive: true });
    }

    appendNextBatch();
    loadOnScroll();
    grid.addEventListener("click", event => {
        const returnLink = event.target.closest(".project-description-return");
        if (returnLink && grid.contains(returnLink)) {
            event.preventDefault();
            const description = returnLink.closest(".project-description");
            description.innerHTML = description.dataset.originalDescription;
            delete description.dataset.originalDescription;
            return;
        }

        const link = event.target.closest(".project-card h3 a, .project-description a");
        if (!link || !grid.contains(link)) return;
        event.preventDefault();

        const description = link.closest(".project-card").querySelector(".project-description");
        if (description.dataset.originalDescription !== undefined) return;

        description.dataset.originalDescription = description.innerHTML;
        description.innerHTML = `
            <button class="project-description-development" type="button" disabled>
                PERFIL DE PROYECTO EN DESARROLLO
            </button>
            <a class="project-description-return" href="#">VOLVER</a>
        `;
    });
}

function loadYouTubeIframeApi() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (youtubeApiPromise) return youtubeApiPromise;

    youtubeApiPromise = new Promise((resolve, reject) => {
        const previousCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
            try {
                previousCallback?.();
            } finally {
                resolve(window.YT);
            }
        };

        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = () => reject(new Error("No se pudo cargar YouTube IFrame Player API."));
        document.head.append(script);
    });

    return youtubeApiPromise;
}

function showYouTubeFallback(container, error) {
    console.error(`No se pudo cargar el video de YouTube "${container.getAttribute("aria-label")}".`, error);
    container.setAttribute("aria-busy", "false");

    const link = document.createElement("a");
    link.href = `https://www.youtube.com/watch?v=${encodeURIComponent(container.dataset.videoId)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Ver este video en YouTube";
    container.replaceChildren(link);
}

function loadYouTubeVideo(container) {
    if (container.dataset.playerInitialized) return;
    container.dataset.playerInitialized = "true";

    const poster = container.dataset.lazyPoster;
    if (poster) {
        container.style.backgroundImage = `url("${poster}")`;
        container.style.backgroundPosition = "center";
        container.style.backgroundSize = "cover";
        delete container.dataset.lazyPoster;
    }

    loadYouTubeIframeApi().then(YT => {
        if (!container.isConnected) return;

        const videoId = container.dataset.videoId;
        const player = new YT.Player(container.querySelector(".youtube-player-frame"), {
            videoId,
            playerVars: {
                autoplay: 1,
                controls: 0,
                disablekb: 1,
                fs: 0,
                loop: 1,
                modestbranding: 1,
                mute: 1,
                origin: window.location.origin,
                playsinline: 1,
                playlist: videoId,
                rel: 0
            },
            events: {
                onReady: event => {
                    event.target.mute();
                    event.target.playVideo();
                    container.dataset.playbackRequested = "true";
                    container.setAttribute("aria-pressed", "true");
                    container.setAttribute("aria-busy", "false");
                },
                onStateChange: event => {
                    const isPlaying = event.data === YT.PlayerState.PLAYING
                        || event.data === YT.PlayerState.BUFFERING;
                    container.dataset.playbackRequested = String(isPlaying);
                    container.setAttribute("aria-pressed", String(isPlaying));
                },
                onError: event => {
                    showYouTubeFallback(container, new Error(`YouTube Player error ${event.data}.`));
                },
                onAutoplayBlocked: () => {
                    container.dataset.playbackRequested = "false";
                    container.setAttribute("aria-pressed", "false");
                    console.error(`YouTube bloqueó la reproducción automática de "${container.getAttribute("aria-label")}".`);
                }
            }
        });

        youtubePlayers.set(container, player);
    }).catch(error => {
        showYouTubeFallback(container, error);
    });
}

function toggleYouTubePlayback(container) {
    const player = youtubePlayers.get(container);
    if (!player || !window.YT?.PlayerState) return;

    const state = player.getPlayerState();
    const isPlaying = container.dataset.playbackRequested === "true"
        || state === window.YT.PlayerState.PLAYING
        || state === window.YT.PlayerState.BUFFERING;

    if (isPlaying) {
        player.pauseVideo();
        container.dataset.playbackRequested = "false";
        container.setAttribute("aria-pressed", "false");
    } else {
        player.mute();
        player.playVideo();
        container.dataset.playbackRequested = "true";
        container.setAttribute("aria-pressed", "true");
    }
}

function bindProjectVideos(container) {
    const loadNativeVideo = video => {
        if (!video.src && video.dataset.lazySrc) {
            video.autoplay = true;
            video.poster = video.dataset.lazyPoster;
            video.src = video.dataset.lazySrc;
            delete video.dataset.lazySrc;
            delete video.dataset.lazyPoster;
            video.load();
        }
    };

    const playVideo = video => {
        loadNativeVideo(video);
        if (video.paused) {
            video.play().catch(error => {
                console.error(`No se pudo reproducir el video "${video.getAttribute("aria-label")}".`, error);
            });
        }
    };

    const videoObserver = "IntersectionObserver" in window
        ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                if (entry.target.matches(".youtube-player")) {
                    loadYouTubeVideo(entry.target);
                } else {
                    loadNativeVideo(entry.target);
                }
                videoObserver.unobserve(entry.target);
            });
        }, { rootMargin: "200px 0px" })
        : null;

    container.querySelectorAll(".project-video").forEach(video => {
        if (videoObserver) {
            videoObserver.observe(video);
        } else if (video.matches(".youtube-player")) {
            loadYouTubeVideo(video);
        } else {
            loadNativeVideo(video);
        }

        if (video.matches(".youtube-player")) {
            video.addEventListener("click", () => toggleYouTubePlayback(video));
            video.addEventListener("keydown", event => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                toggleYouTubePlayback(video);
            });
            return;
        }

        video.addEventListener("click", () => {
            if (video.paused) {
                playVideo(video);
            } else {
                video.pause();
            }
        });

        video.addEventListener("keydown", event => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            if (video.paused) {
                playVideo(video);
            } else {
                video.pause();
            }
        });

        video.addEventListener("play", () => video.setAttribute("aria-pressed", "true"));
        video.addEventListener("pause", () => video.setAttribute("aria-pressed", "false"));
    });
}

export function initProjects() {
    renderProjects();
}
