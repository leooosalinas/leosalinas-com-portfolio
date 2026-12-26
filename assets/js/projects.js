// Edita los proyectos: media, metadatos, etiquetas, título y tamaño visual.
// Usa layout: "wide" para una columna o layout: "half" para compartir la fila.
// Mantén el mismo orden en projects y en las listas de traducciones.
import { siteAsset } from "./site-assets.js?v=20261214-i18n2";

const pathSegments = window.location.pathname.split("/").filter(Boolean);
const isGitHubProjectPage = window.location.hostname.endsWith(".github.io")
    && pathSegments.length > 0
    && !["es", "en", "ca"].includes(pathSegments[0]);
const siteBasePath = isGitHubProjectPage ? `/${pathSegments[0]}` : "";

const projects = [
    // --- Proyecto 01: Juegaesports ---
    {
        title: "Co-fundador de una plataforma de noticias y contenido de esports en Latinoamérica",
        description: "Encabecé la dirección editorial y estratégica de <mark>Juegaesports.com</mark>, un medio digital especializado en esports, definiendo su línea de contenidos y cobertura competitiva. Coordiné al equipo creativo y gestioné el desarrollo web y SEO para optimizar su crecimiento orgánico.",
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
    // --- Proyecto 02: Ring Royale ---
    {
        title: "Aportando al lanzamiento de un nuevo evento de boxeo entre celebridades en México",
        description: "Estuve a cargo del levantamiento de marca y el desarrollo narrativo durante la fase de prelanzamiento de <mark>Ring Royale</mark>, un nuevo evento de boxeo entre celebridades, realizado en Monterrey, México. Definí la estrategia de comunicación inicial y storytelling para conectar con audiencias digitales.",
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
    // --- Proyecto 03: LUX Fight League ---
    {
        title: "Liderando la comunicación, contenido y storytelling para una organización profesional de Artes Marciales Mixtas",
        description: "A través de la agencia Mashin, dirigí la estrategia de comunicación digital, narrativa y difusión de eventos en vivo para <mark>LUX Fight League</mark>, la organización de MMA más importante de Latinoamérica. Supervisé la producción audiovisual previa y durante sus eventos en vivo, alcanzando millones de visualizaciones en redes sociales.",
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
    // --- Proyecto 04: Kaos Latin Gamers ---
    {
        title: "Trayendo de regreso a la escena competitiva a un club de esports de Chile",
        description: "Lideré el relanzamiento estratégico y operativo de <mark>Kaos Latin Gamers (KLG)</mark>, un reconocido club de esports, estructurando su identidad visual y presencia digital. Fui parte de la apertura de divisiones (Valorant, EA SPORTS FC, Pokémon TCG) y la contratación de jugadores y staff.",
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
    // --- Proyecto 05: Land Vegas ---
    {
        title: "Desarrollando el branding y presencia corporativa para proyecto de casino en el metaverso a través de realidad virtual",
        description: "Desarrollé el branding, la estrategia de comunicación y la presencia corporativa del proyecto <mark>Land Vegas</mark>, un casino inmersivo en realidad virtual vinculado a la industria del gaming. Construí su narrativa digital para acercar una propuesta tecnológica innovadora al sector del entretenimiento y el iGaming.",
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
    // --- Proyecto 06: FestiGame ---
    {
        title: "Dirigiendo actividades y contenidos para un evento masivo de videojuegos y cultura gaming en Chile y Colombia",
        description: "Lideré, durante años, la dirección de contenidos y programación integral de <mark>FestiGame</mark>, el mayor festival gamer de Sudamérica (+40.000 asistentes en Santiago de Chile y +25.000 asistentes en Bogotá, Colombia), coordinando actividades y equipos humanos detrás de ellos. Articulé activaciones inéditas con gigantes globales como PlayStation, Nintendo, Xbox, Twitch, EA, Ubisoft, 2K, Konami, Warner Bros y Epic Games, entre otros.",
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
    // --- Proyecto 07: Sesiones de fotografía ---
    {
        title: "Realizando sesiones de fotografía comercial, deportiva y de retrato para marcas y profesionales",
        description: "Selección de proyectos fotográficos realizados para <mark>locales comerciales, competiciones deportivas y retratos para clientes particulares</mark>. Un recorrido visual enfocado en capturar la acción del deporte en vivo, la identidad de espacios gastronómicos y la naturalidad en sesiones de retrato profesional.",
        date: "2023-Presente",
        location: "Freelance",
        tags: ["Fotografía Profesional", "Contenido Visual", "Retrato"],
        href: "photos/sessions/",
        layout: "half",
        media: {
            type: "video",
            src: siteAsset("assets/img/portfolio/sesion-fotos-leonardo-salinas.mp4"),
            poster: siteAsset("assets/img/portfolio/sesion-fotos-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80"),
            alt: "Reel Sesiones de Fotos x Leo(nardo) Salinas"
        }
    },
    // --- Proyecto 08: Comercios y música local ---
    {
        title: "Produciendo reels y piezas audiovisuales para comercios locales y música en vivo en Barcelona",
        description: "Creación de contenido audiovisual en formato corto para potenciar la identidad digital de negocios de barrio en Barcelona, tales como <mark>Atòmïc Bar, Entre Latas, Llibreria Sonora y Broken Heart Tattoo</mark>, sumando registros audiovisuales de las visitas de <mark>Acid Coco y Jazztick</mark> a la escena local.",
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
    // --- Proyecto 09: Sprint Gaming ---
    {
        title: "Gestionando la comunicación corporativa y digital para una empresa de live casino",
        description: "Estuve a cargo de la comunicación corporativa y la estrategia de contenidos en redes sociales para <mark>Sprint Gaming</mark>, un proyecto de casino en vivo con estudios en San Lorenzo, Paraguay. Definí su narrativa digital para posicionar la marca dentro de la industria del entretenimiento y el iGaming.",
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
    // --- Proyecto 10: Symi Pastisseria ---
    {
        title: "Renovando la imagen, web y contenido digital de una pastelería artesanal en Barcelona",
        description: "Desarrollé la renovación de imagen, estrategia de comunicación y presencia digital de <mark>Symi Pastisseria</mark>, una pastelería 100% artesanal ubicada en el barrio de Sants, Barcelona. Desarrollé su nuevo sitio web junto con la producción de fotografía, vídeo y contenido para redes sociales.",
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
    // --- Proyecto 11: Rostisseria Tony's ---
    {
        title: "Desarrollando la identidad integral, diseño de local y web para un comercio gastronómico de Palamós",
        description: "Creé desde cero la identidad visual, la carta y el diseño completo de tienda (frontis e interiores) para <mark>Rostisseria Tony's</mark>, en Palamós, Girona. Además, desarrollé su sitio web con optimización SEO y el contenido inicial para el lanzamiento de sus redes sociales.",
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
    // --- Proyecto 12: Atòmïc Bar ---
    {
        title: "Creando contenido audiovisual y la carta digital multilingüe con QR para un bar en Gràcia",
        description: "Produje fotografías y reels para potenciar la presencia digital en redes sociales y el perfil de google de <mark>Atòmïc Bar</mark>, un bar íntimo ubicado en el barrio de Gràcia, Barcelona. Adicionalmente, desarrollé su carta online en tres idiomas con sistema de acceso mediante código QR.",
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
    // --- Proyecto 13: Nailash Experience ---
    {
        title: "Liderando el lanzamiento de marca y estrategia visual para un salón de belleza en El Prat",
        description: "Estuve a cargo del branding y lanzamiento de marca de <mark>Nailash Experience</mark> (ahora 'La Femme Beauty'), un centro de estética ubicado en El Prat de Llobregat, Barcelona. Produje sesiones de fotografía, vídeos y contenido estratégico para construir su comunidad y presencia en redes sociales.",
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
    // --- Proyecto 14: Coworking Epicentre Palamós ---
    {
        title: "Potenciando la imagen y comunicación digital de un espacio de coworking en Girona",
        description: "Desarrollé el mejoramiento de imagen y una nueva línea de contenidos para redes sociales en <mark>Coworking Epicentre Palamós</mark>, un espacio de oficinas en Palamós, Girona. Realizamos vídeo tours de los espacios, fotografía de instalaciones, piezas informativas y creatividades para atraer profesionales y empresas.",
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
    // --- Proyecto 15: Formula E Santiago ePrix ---
    {
        title: "Coordinando comunicaciones oficiales como FIA Runner en carrera internacional de Formula E",
        description: "Me desempeñé como FIA Runner, contratado por FADECH, durante el <mark>Formula E Santiago ePrix 2020</mark>, realizado en Santiago de Chile. Gestioné el flujo de información crítica y documentación oficial entre la dirección de carrera y los equipos competidores en un entorno deportivo de alta exigencia.",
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
    // --- Proyecto 16: Gamertón by FestiGame ---
    {
        title: "Dirigiendo los contenidos de un evento gamer televisado a nivel nacional en Teletón",
        description: "En trabajo en conjunto entre el área de contenidos de Teletón y FestiGame, estuve a cargo de los contenidos, la parrilla de escenario y las actividades para asistentes de <mark>Gamertón by FestiGame 2018</mark>, transmitido en cadena nacional dentro de la Teletón. El espacio superó los 48 puntos de rating, consolidándose como uno de los bloques más vistos de la jornada televisiva.",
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
    // --- Proyecto 17: Camilo 'Olimaclan' Lara ---
    {
        title: "Representando y gestionando la carrera de un jugador profesional de esports",
        description: "Fui representante de <mark>Camilo 'Olimaclan' Lara</mark>, uno de los jugadores profesionales de EA FIFA más destacados de Chile y Latinoamérica. Estuve a cargo de su gestión comercial, posicionamiento de marca personal y desarrollo de oportunidades dentro de la escena competitiva.",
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
    // --- Proyecto 18: Expo Diversidad 2018 ---
    {
        title: "Co-produciendo y liderando el rescate comunicacional de un festival por la diversidad",
        description: "Asumí la co-producción general y gestión de crisis comunicacional para <mark>Expo Diversidad 2018</mark>, evento realizado en Estación Mapocho, Santiago de Chile, enfocado en unir y visibilizar a la comunidad LGBTIQ+. Reestructuré su narrativa y apoyo para venta de entradas en tiempo récord para asegurar la convocatoria.",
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
    // --- Proyecto 19: fiiS 2016 ---
    {
        title: "Apoyando las comunicaciones para ciclo de innovación social y música en Chile",
        description: "Realicé labores para el ciclo <mark>'fiiS emergente'</mark>, parte de la programación oficial de <mark>fiiS 2016</mark> en Santiago de Chile. Fui parte del equipo de comunicaciones, apoyando en la difusión y visibilidad de artistas y proyectos emergentes dentro de este encuentro de innovación social.",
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
    // --- Proyecto 20: ExpoNauta ---
    {
        title: "Co-produciendo contenidos tecnológicos y educativos para feria escolar ministerial",
        description: "Fui parte del equipo de contenidos de <mark>ExpoNauta 2014 & 2015</mark>, encuentro sobre robótica y nuevas tecnologías organizado por el departamento Enlaces del Ministerio de Educación de Chile (MINEDUC). En conjunto, diseñamos experiencias que convocaron a más de 1.000 estudiantes de enseñanza básica.",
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
    // --- Proyecto 21: ExpoEnlaces 2015 ---
    {
        title: "Co-produciendo un encuentro de innovación tecnológica y robótica para docentes",
        description: "Participé en la producción y desarrollo de contenidos para <mark>ExpoEnlaces 2015</mark>, evento educativo impulsado por el departamento Enlaces del Ministerio de Educación de Chile (MINEDUC). La instancia acercó la robótica, la computación y nuevas herramientas digitales a profesores para transformar sus metodologías en el aula.",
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
    // --- Proyecto 22: Pasarela Enjoy Viña del Mar ---
    {
        title: "Apoyo en producción y dirección de prensa de un desfile de moda en Viña del Mar",
        description: "Junto al equipo de Grupo Pasarela, participé en la producción y gestión de prensa para <mark>Pasarela Enjoy Viña del Mar</mark>, evento de moda celebrado en los jardines del Casino de Viña del Mar como antesala al reconocido festival de la ciudad. Coordiné la cobertura de medios y el despliegue mediático del desfile.",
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
    // --- Proyecto 23: Glitch.cl ---
    {
        title: "Co-fundador y director general de un medio digital de videojuegos en español",
        description: "Co-fundé y asumí la dirección general de <mark>Glitch.cl</mark>, portal especializado en noticias y contenido de cultura gamer en español. Junto a un hermoso equipo de personas, lideramos juntos la línea editorial, la cobertura de grandes eventos y entrevistas exclusivas con referentes y ejecutivos de la industria.",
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
    // --- Proyecto 24: Proyectos multimedia ---
    {
        title: "Creando sitios web, identidad visual y piezas multimedia para diversas industrias",
        description: "Selección de encargos freelance y proyectos desarrollados junto a agencias para marcas reconocidas como <mark>Entel, LG (Proyecto Sonrisas), Inmobiliaria Imagina, Gimnasios Energy y FestiGame</mark>, entre otros. El alcance abarcó desde el diseño web y branding hasta presentaciones corporativas y activos digitales.",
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
    },
    // --- PLANTILLA PROYECTO 25: edita y descomenta junto con sus traducciones ---
    // {
    //     title: "Título del proyecto",
    //     description: "Descripción breve del proyecto.",
    //     date: "Año o periodo",
    //     location: "Ciudad, país",
    //     tags: ["Categoría", "Servicio"],
    //     layout: "half", // Usa "wide" para ocupar toda la fila.
    //     media: {
    //         type: "image",
    //         src: siteAsset("assets/img/portfolio/nombre-proyecto.webp"),
    //         alt: "Descripción de la imagen para accesibilidad."
    //     }
    // }
];

const projectTranslations = {
    ca: [
        // --- Project 01: Juegaesports ---
        { title: "Co-fundador d’una plataforma llatinoamericana de notícies i contingut d’esports electrònics", description: "Vaig liderar la direcció editorial i estratègica de <mark>Juegaesports.com</mark>, definint-ne la línia de continguts i la cobertura competitiva. Vaig coordinar l’equip creatiu i el desenvolupament web i SEO per impulsar-ne el creixement orgànic.", tags: ["Esports electrònics", "Direcció", "Marca", "Continguts"], alt: "Reel de Juegaesports.com amb notícies i continguts d’esports electrònics a l’Amèrica Llatina" },
        // --- Project 02: Ring Royale ---
        { title: "Contribuint al llançament d’un nou esdeveniment de boxa entre celebritats a Mèxic", description: "Vaig liderar la creació de marca i el relat de la fase prèvia al llançament de <mark>Ring Royale</mark>, un esdeveniment de boxa entre celebritats a Monterrey, Mèxic. Vaig definir l’estratègia inicial de comunicació per connectar amb les audiències digitals.", tags: ["Estratègia de marca", "Comunicació", "Esdeveniments en directe"], alt: "Teaser de Ring Royale" },
        // --- Project 03: LUX Fight League ---
        { title: "Liderant la comunicació, els continguts i el relat d’una organització professional de MMA", description: "A través de l’agència Mashin, vaig dirigir l’estratègia de comunicació digital, el relat i la difusió dels esdeveniments en directe de <mark>LUX Fight League</mark>, una de les principals organitzacions de MMA de l’Amèrica Llatina. Vaig supervisar la producció audiovisual i vaig assolir milions de visualitzacions a les xarxes.", tags: ["MMA", "Comunicació", "Continguts", "Esdeveniments en directe"], alt: "Reel de LUX Fight League, organització professional d’arts marcials mixtes" },
        // --- Project 04: Kaos Latin Gamers ---
        { title: "Retornant un club xilè d’esports electrònics a l’escena competitiva", description: "Vaig liderar el rellançament estratègic i operatiu de <mark>Kaos Latin Gamers (KLG)</mark>, estructurant-ne la identitat visual i la presència digital. Vaig contribuir a obrir noves divisions —Valorant, EA SPORTS FC i Pokémon TCG— i a contractar jugadors i equip tècnic.", tags: ["Esports electrònics", "Gaming", "Direcció de projectes"], alt: "Reel de Kaos Latin Gamers KLG" },
        // --- Project 05: Land Vegas ---
        { title: "Creant la marca i la presència corporativa d’un casino de realitat virtual", description: "Vaig desenvolupar la marca, l’estratègia de comunicació i la presència corporativa de <mark>Land Vegas</mark>, un casino immersiu de realitat virtual. Vaig construir-ne el relat digital per acostar una proposta tecnològica innovadora als sectors de l’entreteniment i l’iGaming.", tags: ["iGaming", "Realitat virtual", "Marca", "Comunicació corporativa"], alt: "Reel de Land Vegas, casino de realitat virtual al metavers" },
        // --- Project 06: FestiGame ---
        { title: "Dirigint activitats i continguts per a un gran esdeveniment de videojocs a Xile i Colòmbia", description: "Durant anys vaig dirigir els continguts i la programació de <mark>FestiGame</mark>, el festival gamer més gran de l’Amèrica del Sud, amb més de 40.000 assistents a Santiago i 25.000 a Bogotà. Vaig coordinar equips i activacions amb marques com PlayStation, Nintendo, Xbox, Twitch, EA, Ubisoft i Epic Games.", tags: ["Gaming", "Grans esdeveniments", "Direcció de continguts"], alt: "Reel de FestiGame Xile" },
        // --- Project 07: Sesiones de fotografía ---
        { title: "Fotografia comercial, esportiva i de retrat per a marques i professionals", description: "Selecció de projectes fotogràfics per a <mark>comerços locals, competicions esportives i retrats de clients particulars</mark>. Un recorregut per l’acció de l’esport en directe, la identitat dels espais gastronòmics i la naturalitat del retrat professional.", tags: ["Fotografia professional", "Contingut visual", "Retrat"], alt: "Reel de sessions fotogràfiques de Leo(nardo) Salinas", href: "photos/sessions/" },
        // --- Project 08: Comercios y música local ---
        { title: "Produint reels i peces audiovisuals per a comerços locals i música en directe a Barcelona", description: "Contingut audiovisual breu per reforçar la identitat digital de negocis de barri de Barcelona, com ara <mark>Atòmïc Bar, Entre Latas, Llibreria Sonora i Broken Heart Tattoo</mark>, a més de registres de les actuacions de <mark>Acid Coco i Jazztick</mark>.", tags: ["Producció audiovisual", "Contingut digital", "Comerç local", "Música en directe"], alt: "Reel de vídeos per a comerços locals de Leo(nardo) Salinas" },
        // --- Project 09: Sprint Gaming ---
        { title: "Gestionant la comunicació corporativa i digital d’una empresa de casino en directe", description: "Vaig dirigir la comunicació corporativa i l’estratègia de continguts a les xarxes de <mark>Sprint Gaming</mark>, un projecte de casino en directe amb estudis a San Lorenzo, Paraguai. Vaig definir-ne el relat digital per posicionar la marca en els sectors de l’entreteniment i l’iGaming.", tags: ["Casino en directe", "iGaming", "Comunicació corporativa", "Continguts"], alt: "Reel de Sprint Gaming" },
        // --- Project 10: Symi Pastisseria ---
        { title: "Renovant la imatge, el web i els continguts digitals d’una pastisseria artesana de Barcelona", description: "Vaig renovar la imatge, l’estratègia de comunicació i la presència digital de <mark>Symi Pastisseria</mark>, una pastisseria cent per cent artesana al barri de Sants. També vaig crear el nou web i vaig produir fotografia, vídeo i continguts per a les xarxes.", tags: ["Pastisseria", "Xarxes socials", "Fotografia", "Vídeo"], alt: "Reel de Symi Pastisseria" },
        // --- Project 11: Rostisseria Tony's ---
        { title: "Creant la identitat, el disseny del local i el web d’un negoci gastronòmic a Palamós", description: "Vaig crear la identitat visual, la carta i el disseny integral —façana i interior— de <mark>Rostisseria Tony’s</mark>, a Palamós, Girona. També vaig desenvolupar el web amb SEO i els continguts inicials per al llançament a les xarxes.", tags: ["Gastronomia", "Marca", "Web", "Continguts"], alt: "Reel de Rostisseria Tony’s, pollastre a l’ast i més a Palamós, Girona" },
        // --- Project 12: Atòmïc Bar ---
        { title: "Creant contingut audiovisual i una carta digital multilingüe amb codi QR per a un bar de Gràcia", description: "Vaig produir fotografies i reels per reforçar la presència digital i el perfil de Google de <mark>Atòmïc Bar</mark>. També vaig crear una carta en línia en tres idiomes, accessible amb codi QR.", tags: ["Bar", "Contingut audiovisual", "Xarxes socials", "Carta QR", "Web"], alt: "Carta QR d’Atòmïc Bar, al barri de Gràcia de Barcelona" },
        // --- Project 13: Nailash Experience ---
        { title: "Liderant el llançament de marca i l’estratègia visual d’un saló de bellesa al Prat", description: "Vaig liderar la marca i el llançament de <mark>Nailash Experience</mark> (ara La Femme Beauty), un centre d’estètica al Prat de Llobregat. Vaig produir sessions fotogràfiques, vídeos i contingut estratègic per crear comunitat i presència a les xarxes.", tags: ["Saló de bellesa", "Marca", "Continguts", "Xarxes socials"], alt: "Nailash Experience, ara La Femme Beauty, saló de bellesa al Prat de Llobregat" },
        // --- Project 14: Coworking Epicentre Palamós ---
        { title: "Potenciant la imatge i la comunicació digital d’un espai de coworking a Girona", description: "Vaig millorar la imatge i vaig crear una nova línia de continguts per a <mark>Coworking Epicentre Palamós</mark>. Vam produir visites en vídeo dels espais, fotografia, peces informatives i creativitats per atreure professionals i empreses.", tags: ["Coworking", "Continguts", "Xarxes socials"], alt: "Coworking Epicentre Palamós, espai de treball i networking a Girona" },
        // --- Project 15: Formula E Santiago ePrix ---
        { title: "Coordinant les comunicacions oficials com a FIA Runner en una cursa internacional de Formula E", description: "Vaig treballar com a FIA Runner, contractat per FADECH, durant el <mark>Formula E Santiago ePrix 2020</mark>. Vaig gestionar el flux d’informació crítica i documentació oficial entre la direcció de cursa i els equips participants.", tags: ["Curses", "FIA", "FADECH", "Comunicació"], alt: "FIA Runner al Santiago ePrix 2020 de Formula E" },
        // --- Project 16: Gamertón by FestiGame ---
        { title: "Dirigint els continguts d’un esdeveniment gamer televisat a escala nacional a la Teletón", description: "En col·laboració amb els equips de continguts de la Teletón i FestiGame, vaig dirigir els continguts, la programació de l’escenari i les activitats de <mark>Gamertón by FestiGame 2018</mark>, retransmès a tot el país. Va superar els 48 punts d’audiència i va ser un dels blocs més vistos de la jornada.", tags: ["Gaming", "Cosplay", "Influencers", "Esdeveniment en directe a TV"], alt: "Gamertón by FestiGame 2018, segment en directe de la Teletón a la televisió xilena" },
        // --- Project 17: Camilo 'Olimaclan' Lara ---
        { title: "Representant i gestionant la carrera d’un jugador professional d’esports electrònics", description: "Vaig representar <mark>Camilo ‘Olimaclan’ Lara</mark>, un dels professionals d’EA FIFA més destacats de Xile i l’Amèrica Llatina. Vaig gestionar-ne les aliances comercials, el posicionament de marca personal i les oportunitats competitives.", tags: ["Gaming", "EA FIFA", "Representació de talent"], alt: "Representació de Camilo ‘Olimaclan’ Lara, jugador professional d’EA FIFA" },
        // --- Project 18: Expo Diversidad 2018 ---
        { title: "Coproduint i liderant la recuperació comunicativa d’un festival per la diversitat", description: "Vaig coproduir i dirigir la gestió de crisi comunicativa d’<mark>Expo Diversidad 2018</mark>, a l’Estación Mapocho de Santiago, un festival per donar visibilitat a la comunitat LGBTIQ+. Vaig reformular-ne el relat i donar suport a la venda d’entrades en temps rècord.", tags: ["Comunitat LGBTIQ+", "Coproducció", "Esdeveniment"], alt: "Expo Diversidad 2018 a l’Estación Mapocho de Santiago de Xile" },
        // --- Project 19: fiiS 2016 ---
        { title: "Donant suport a les comunicacions d’un cicle xilè d’innovació social i música", description: "Vaig treballar al cicle <mark>«fiiS emergente»</mark>, part de la programació oficial de <mark>fiiS 2016</mark> a Santiago de Xile. Vaig donar suport a les comunicacions i a la difusió d’artistes i projectes emergents d’innovació social.", tags: ["Xerrades", "Esdeveniment", "Comunicació"], alt: "Xerrades de fiiS emergente, cicle de fiiS 2016" },
        // --- Project 20: ExpoNauta ---
        { title: "Coproduint continguts tecnològics i educatius per a una fira escolar ministerial", description: "Vaig formar part de l’equip de continguts d’<mark>ExpoNauta 2014 i 2015</mark>, una trobada de robòtica i noves tecnologies organitzada pel Ministeri d’Educació de Xile. Vam dissenyar experiències per a més de 1.000 alumnes de primària.", tags: ["Esdeveniment educatiu", "Coproducció de continguts", "Ministeri d’Educació"], alt: "ExpoNauta, esdeveniment per a estudiants organitzat pel Ministeri d’Educació de Xile" },
        // --- Project 21: ExpoEnlaces 2015 ---
        { title: "Coproduint una trobada d’innovació tecnològica i robòtica per a docents", description: "Vaig participar en la producció i els continguts d’<mark>ExpoEnlaces 2015</mark>, una iniciativa educativa del Ministeri d’Educació de Xile. La trobada va apropar la robòtica, la informàtica i les eines digitals al professorat per transformar l’ensenyament a l’aula.", tags: ["Esdeveniment educatiu", "Suport de producció", "Ministeri d’Educació"], alt: "ExpoEnlaces, esdeveniment per a docents organitzat pel Ministeri d’Educació de Xile" },
        // --- Project 22: Pasarela Enjoy Viña del Mar ---
        { title: "Donant suport a la producció i direcció de premsa d’una desfilada de moda a Viña del Mar", description: "Amb l’equip de Grupo Pasarela, vaig participar en la producció i la gestió de premsa de <mark>Pasarela Enjoy Viña del Mar</mark>, celebrada als jardins del casino abans del conegut festival de la ciutat. Vaig coordinar la cobertura mediàtica de la desfilada.", tags: ["Esdeveniment de moda", "Coproducció", "Mitjans"], alt: "Desfilada anual Pasarela Enjoy Viña del Mar als jardins del casino" },
        // --- Project 23: Glitch.cl ---
        { title: "Cofundador i director general d’un mitjà digital de videojocs en castellà", description: "Vaig cofundar i dirigir <mark>Glitch.cl</mark>, un mitjà de notícies i cultura gamer en castellà. Amb un equip fantàstic, vam definir la línia editorial, cobrir grans esdeveniments i publicar entrevistes exclusives amb referents de la indústria.", tags: ["Gaming", "Mitjà de comunicació", "Direcció"], alt: "Glitch.cl, web de notícies i articles d’opinió sobre videojocs en castellà" },
        // --- Project 24: Proyectos multimedia ---
        { title: "Creant webs, identitats visuals i peces multimèdia per a diverses indústries", description: "Selecció d’encàrrecs freelance i projectes amb agències per a marques com <mark>Entel, LG (Proyecto Sonrisas), Inmobiliaria Imagina, Energy Gyms i FestiGame</mark>. Els projectes van incloure disseny web, marca, presentacions corporatives i recursos digitals.", tags: ["Desenvolupament web", "Marca", "Multimèdia", "Solucions digitals"], alt: "Selecció de projectes multimèdia de Leo(nardo) Salinas" },
        // --- PLANTILLA PROYECTO 25 (CA): descomentar junto con la plantilla del proyecto ---
        // { title: "Títol del projecte", description: "Descripció breu del projecte.", tags: ["Categoria", "Servei"], alt: "Descripció accessible de la imatge." }
    ],
    en: [
        // --- Project 01: Juegaesports ---
        { title: "Co-founding a Latin American esports news and content platform", description: "I led the editorial and strategic direction of <mark>Juegaesports.com</mark>, shaping its coverage and content strategy. I coordinated the creative team and oversaw web development and SEO to support organic growth.", tags: ["Esports", "Leadership", "Branding", "Content"], alt: "Juegaesports.com reel featuring esports news and content in Latin America" },
        // --- Project 02: Ring Royale ---
        { title: "Helping launch a new celebrity boxing event in Mexico", description: "I led brand development and storytelling for the pre-launch of <mark>Ring Royale</mark>, a celebrity boxing event in Monterrey, Mexico. I defined the initial communications strategy to connect with digital audiences.", tags: ["Brand strategy", "Communications", "Live events"], alt: "Ring Royale teaser" },
        // --- Project 03: LUX Fight League ---
        { title: "Leading communications, content and storytelling for a professional MMA organisation", description: "Through Mashin agency, I led digital communications, storytelling and live-event promotion for <mark>LUX Fight League</mark>, Latin America’s leading MMA organisation. I oversaw video production before and during events, reaching millions of social media views.", tags: ["MMA", "Communications", "Content", "Live events"], alt: "LUX Fight League reel, a professional mixed martial arts organisation" },
        // --- Project 04: Kaos Latin Gamers ---
        { title: "Bringing a Chilean esports club back to competitive play", description: "I led the strategic and operational relaunch of <mark>Kaos Latin Gamers (KLG)</mark>, shaping its visual identity and digital presence. I helped launch new divisions—including Valorant, EA SPORTS FC and Pokémon TCG—and recruit players and staff.", tags: ["Esports", "Gaming", "Project leadership"], alt: "Kaos Latin Gamers KLG reel" },
        // --- Project 05: Land Vegas ---
        { title: "Building the brand and corporate presence of a virtual-reality casino project", description: "I developed the brand, communications strategy and corporate presence for <mark>Land Vegas</mark>, an immersive virtual-reality casino. I shaped its digital story to bring an innovative technology concept to the entertainment and iGaming sectors.", tags: ["iGaming", "Virtual reality", "Branding", "Corporate communications"], alt: "Land Vegas virtual-reality gaming metaverse reel" },
        // --- Project 06: FestiGame ---
        { title: "Directing content and activities for a major gaming event in Chile and Colombia", description: "For years, I led content and programming for <mark>FestiGame</mark>, South America’s largest gaming festival, with more than 40,000 attendees in Santiago and 25,000 in Bogotá. I coordinated teams and activations with global brands including PlayStation, Nintendo, Xbox, Twitch, EA, Ubisoft and Epic Games.", tags: ["Gaming", "Large-scale events", "Content direction"], alt: "FestiGame Chile reel" },
        // --- Project 07: Sesiones de fotografía ---
        { title: "Creating commercial, sports and portrait photography for brands and professionals", description: "A selection of photography projects for <mark>local businesses, sports competitions and private portrait clients</mark>. The work captures live sport, the character of food venues and natural, professional portraits.", tags: ["Professional photography", "Visual content", "Portraits"], alt: "Photography sessions reel by Leo(nardo) Salinas", href: "photos/sessions/" },
        // --- Project 08: Comercios y música local ---
        { title: "Producing reels and video content for local businesses and live music in Barcelona", description: "Short-form video content to strengthen the digital identity of Barcelona neighbourhood businesses, including <mark>Atòmïc Bar, Entre Latas, Llibreria Sonora and Broken Heart Tattoo</mark>, alongside live sessions by <mark>Acid Coco and Jazztick</mark>.", tags: ["Video production", "Digital content", "Local business", "Live music"], alt: "Local business video reel by Leo(nardo) Salinas" },
        // --- Project 09: Sprint Gaming ---
        { title: "Managing corporate and digital communications for a live casino company", description: "I led corporate communications and social media content strategy for <mark>Sprint Gaming</mark>, a live casino project with studios in San Lorenzo, Paraguay. I developed its digital narrative to position the brand in entertainment and iGaming.", tags: ["Live casino", "iGaming", "Corporate communications", "Content"], alt: "Sprint Gaming reel" },
        // --- Project 10: Symi Pastisseria ---
        { title: "Refreshing the brand, website and digital content of a Barcelona artisan bakery", description: "I refreshed the brand, communications strategy and digital presence of <mark>Symi Pastisseria</mark>, a 100% artisan bakery in Barcelona’s Sants neighbourhood. I built its new website and produced photography, video and social media content.", tags: ["Bakery", "Social media", "Photography", "Video"], alt: "Symi Pastisseria reel" },
        // --- Project 11: Rostisseria Tony's ---
        { title: "Creating the brand identity, shop design and website for a food business in Palamós", description: "I created the visual identity, menu and complete shop design—exterior and interior—for <mark>Rostisseria Tony’s</mark> in Palamós, Girona. I also built its SEO-ready website and launch content for social media.", tags: ["Food business", "Branding", "Web", "Content"], alt: "Rostisseria Tony’s reel, roast chicken and more in Palamós, Girona" },
        // --- Project 12: Atòmïc Bar ---
        { title: "Creating video content and a multilingual QR-code menu for a Gràcia bar", description: "I produced photography and reels to strengthen <mark>Atòmïc Bar</mark>’s social media presence and Google Business profile. I also created a three-language online menu accessible by QR code.", tags: ["Bar", "Video content", "Social media", "QR menu", "Web"], alt: "Atòmïc Bar QR menu in Barcelona’s Gràcia neighbourhood" },
        // --- Project 13: Nailash Experience ---
        { title: "Leading the brand launch and visual strategy of a beauty salon in El Prat", description: "I led the branding and launch of <mark>Nailash Experience</mark> (now La Femme Beauty), a beauty salon in El Prat de Llobregat, Barcelona. I produced photography, video and strategic content to build its community and social presence.", tags: ["Beauty salon", "Branding", "Content", "Social media"], alt: "Nailash Experience, now La Femme Beauty, a salon in El Prat de Llobregat, Barcelona" },
        // --- Project 14: Coworking Epicentre Palamós ---
        { title: "Strengthening the image and digital communications of a coworking space in Girona", description: "I refreshed the image and developed a new social content direction for <mark>Coworking Epicentre Palamós</mark>. We created workspace video tours, venue photography, informative assets and creative campaigns to attract professionals and businesses.", tags: ["Coworking", "Content", "Social media"], alt: "Coworking Epicentre Palamós workspace and networking venue in Girona, Spain" },
        // --- Project 15: Formula E Santiago ePrix ---
        { title: "Coordinating official communications as a FIA Runner at an international Formula E race", description: "I worked as a FIA Runner, hired by FADECH, during the <mark>2020 Formula E Santiago ePrix</mark>. I managed the flow of critical information and official documents between race control and competing teams.", tags: ["Racing", "FIA", "FADECH", "Communications"], alt: "FIA Runner at the 2020 Formula E Santiago ePrix" },
        // --- Project 16: Gamertón by FestiGame ---
        { title: "Directing content for a nationally televised gaming event at Teletón", description: "Working with Teletón and FestiGame, I led content, stage programming and attendee activities for <mark>Gamertón by FestiGame 2018</mark>, broadcast nationally during Teletón. The segment exceeded 48 rating points and became one of the day’s most-watched television blocks.", tags: ["Gaming", "Cosplay", "Influencers", "Live TV event"], alt: "Gamertón by FestiGame 2018, a live national television segment for Teletón" },
        // --- Project 17: Camilo 'Olimaclan' Lara ---
        { title: "Representing and managing the career of a professional esports player", description: "I represented <mark>Camilo ‘Olimaclan’ Lara</mark>, one of Chile and Latin America’s leading EA FIFA professionals. I managed commercial partnerships, personal brand positioning and opportunities in competitive gaming.", tags: ["Gaming", "EA FIFA", "Talent representation"], alt: "Representation of professional EA FIFA player Camilo ‘Olimaclan’ Lara" },
        // --- Project 18: Expo Diversidad 2018 ---
        { title: "Co-producing and leading communications recovery for a diversity festival", description: "I co-produced and led communications crisis management for <mark>Expo Diversidad 2018</mark> at Estación Mapocho in Santiago, a festival celebrating and raising the visibility of the LGBTIQ+ community. I reshaped its messaging and ticket-sales support at short notice to secure attendance.", tags: ["LGBTIQ+ community", "Co-production", "Event"], alt: "Expo Diversidad 2018 at Estación Mapocho in Santiago, Chile" },
        // --- Project 19: fiiS 2016 ---
        { title: "Supporting communications for a social innovation and music series in Chile", description: "I worked on the <mark>‘fiiS emergente’</mark> series, part of the official <mark>fiiS 2016</mark> programme in Santiago. I supported communications and promoted emerging artists and projects focused on social innovation.", tags: ["Talks", "Event", "Communications"], alt: "Talks from fiiS emergente, part of fiiS 2016" },
        // --- Project 20: ExpoNauta ---
        { title: "Co-producing technology and education content for a national school fair", description: "I joined the content team for <mark>ExpoNauta 2014 and 2015</mark>, a robotics and technology event organised by Chile’s Ministry of Education. Together, we designed experiences for more than 1,000 primary-school students.", tags: ["Education event", "Content co-production", "Ministry of Education"], alt: "ExpoNauta, a student event organised by Chile’s Ministry of Education" },
        // --- Project 21: ExpoEnlaces 2015 ---
        { title: "Co-producing a technology and robotics innovation event for teachers", description: "I helped produce and develop content for <mark>ExpoEnlaces 2015</mark>, an education event led by Chile’s Ministry of Education. It introduced teachers to robotics, computing and digital tools to transform classroom teaching.", tags: ["Education event", "Production support", "Ministry of Education"], alt: "ExpoEnlaces, an event for teachers organised by Chile’s Ministry of Education" },
        // --- Project 22: Pasarela Enjoy Viña del Mar ---
        { title: "Supporting production and press direction for a fashion show in Viña del Mar", description: "With the Grupo Pasarela team, I helped produce and manage press for <mark>Pasarela Enjoy Viña del Mar</mark>, a fashion event in the gardens of the city’s casino ahead of its renowned festival. I coordinated media coverage and the show’s press presence.", tags: ["Fashion event", "Co-production", "Media"], alt: "Annual Pasarela Enjoy Viña del Mar fashion event at the casino gardens" },
        // --- Project 23: Glitch.cl ---
        { title: "Co-founding and leading a Spanish-language video game media outlet", description: "I co-founded and led <mark>Glitch.cl</mark>, a Spanish-language outlet for gaming news and culture. With a wonderful team, we shaped its editorial direction, covered major events and published exclusive interviews with industry leaders and executives.", tags: ["Gaming", "Media", "Leadership"], alt: "Glitch.cl, a Spanish-language gaming news and opinion website" },
        // --- Project 24: Proyectos multimedia ---
        { title: "Building websites, visual identities and multimedia for a range of industries", description: "A selection of freelance commissions and agency projects for brands including <mark>Entel, LG (Proyecto Sonrisas), Inmobiliaria Imagina, Energy Gyms and FestiGame</mark>. The work ranged from web design and branding to corporate presentations and digital assets.", tags: ["Web development", "Branding", "Multimedia", "Digital solutions"], alt: "A collection of multimedia projects by Leo(nardo) Salinas" },
        // --- PLANTILLA PROYECTO 25 (EN): descomentar junto con la plantilla del proyecto ---
        // { title: "Project title", description: "Brief project description.", tags: ["Category", "Service"], alt: "Accessible description of the image." }
    ]
};

const projectMetadataTranslations = {
    en: {
        location: [[" (Remoto)", " (Remote)"], ["España", "Spain"], ["México", "Mexico"], ["Santiago de Chile", "Santiago, Chile"], ["Latinoamérica", "Latin America"]],
        date: [["Oct-Dic", "Oct–Dec"], ["Presente", "Present"]]
    },
    ca: {
        location: [[" (Remoto)", " (Remot)"], ["España", "Espanya"], ["México", "Mèxic"], ["Chile", "Xile"], ["Latinoamérica", "l’Amèrica Llatina"]],
        date: [["Oct-Dic", "Oct–Des"], ["Presente", "Actualitat"]]
    }
};

function localizeProject(project, index) {
    const records = Object.fromEntries(
        Object.entries(projectTranslations).map(([language, translations]) => [language, translations[index]])
    );
    const localized = (spanish, key, metadataType) => ({
        es: spanish,
        ...Object.fromEntries(Object.entries(records).map(([language, record]) => {
            const metadata = projectMetadataTranslations[language]?.[metadataType];
            const fallback = metadata
                ? metadata.reduce((value, [source, target]) => value.replaceAll(source, target), spanish)
                : spanish;
            return [language, record[key] ?? fallback];
        }))
    });

    return {
        ...project,
        title: localized(project.title, "title"),
        description: localized(project.description, "description"),
        location: localized(project.location, "location", "location"),
        date: localized(project.date, "date", "date"),
        tags: localized(project.tags, "tags"),
        href: project.href ? localized(project.href, "href") : null,
        media: { ...project.media, alt: localized(project.media.alt, "alt") },
    };
}

function textForLanguage(value, language) {
    return typeof value === "string" ? value : value[language] ?? value.es;
}

function localizedRoute(route, language) {
    return `${siteBasePath}/${language}/${route.replace(/^\/+/, "")}`;
}

let youtubeApiPromise;
const youtubePlayers = new WeakMap();

function renderProjects() {
    const grid = document.querySelector("#project-grid");
    if (!grid) return;

    const language = document.documentElement.lang.slice(0, 2);
    const localizedProjects = projects.map(localizeProject);
    const isDedicatedPortfolio = Boolean(grid.closest(".portfolio-page"));
    const projectsPerPage = 4;
    let visibleProjectCount = 0;
    let loadObserver;

    const loadOnScroll = () => {
        if (!isDedicatedPortfolio || loadObserver) return;

        if (visibleProjectCount >= localizedProjects.length) {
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
        const title = textForLanguage(project.title, language);
        const description = textForLanguage(project.description, language);
        const alt = textForLanguage(project.media.alt, language);
        const date = textForLanguage(project.date, language);
        const location = textForLanguage(project.location, language);
        const tags = textForLanguage(project.tags, language);
        const href = project.href ? localizedRoute(textForLanguage(project.href, language), language) : "";
        const hrefAttribute = `href="${href || "#"}"`;
        const videoLabel = language === "es" ? "Reproducir o pausar video" : language === "ca" ? "Reprodueix o posa en pausa el vídeo" : "Play or pause video";
        const media = project.media.type === "youtube" ? `
            <div class="project-video youtube-player" data-video-id="${project.media.videoId}" data-lazy-poster="${project.media.poster}" aria-label="${videoLabel}: ${alt}" aria-pressed="false" aria-busy="true" tabindex="0" role="button">
                <div class="youtube-player-frame"></div>
            </div>
        ` : project.media.type === "video" ? `
            <video class="project-video" data-lazy-src="${project.media.src}" data-lazy-poster="${project.media.poster}" aria-label="${videoLabel}: ${alt}" aria-pressed="false" muted loop playsinline preload="none" tabindex="0" role="button"></video>
        ` : `
            <img src="${project.media.src}" alt="${alt}" loading="lazy" decoding="async">
        `;
        return `
            <article class="project-card${project.layout === "wide" ? " project-card--wide" : ""}${href ? " project-card--linked" : ""}">
                <div class="project-media">${media}</div>
                <p class="project-meta">
                    <span>${date}</span>
                    <span>${location}</span>
                    ${tags.map(tag => `<span>${tag}</span>`).join("")}
                </p>
                <h3><a ${hrefAttribute} ${newTabAttributes}>${title}</a></h3>
                <p class="project-description"><a ${hrefAttribute} ${newTabAttributes}>${description}</a></p>
            </article>
        `;
    };

    const appendNextBatch = () => {
        if (visibleProjectCount >= localizedProjects.length) {
            loadObserver?.disconnect();
            return;
        }

        const previousLastProject = grid.lastElementChild;
        if (previousLastProject) loadObserver?.unobserve(previousLastProject);

        const batchStart = visibleProjectCount;
        const nextProjects = localizedProjects.slice(batchStart, batchStart + projectsPerPage);
        if (!nextProjects.length) return;

        grid.insertAdjacentHTML("beforeend", nextProjects.map(renderProject).join(""));
        visibleProjectCount += nextProjects.length;

        [...grid.children]
            .slice(batchStart, visibleProjectCount)
            .forEach(bindProjectVideos);

        if (isDedicatedPortfolio && visibleProjectCount < localizedProjects.length) {
            if (loadObserver) {
                loadObserver.observe(grid.lastElementChild);
            } else {
                window.requestAnimationFrame(loadOnScroll);
            }
        } else {
            loadObserver?.disconnect();
            window.removeEventListener("scroll", loadOnScroll);
            if (isDedicatedPortfolio) {
                const endMessage = grid.parentElement.querySelector(".portfolio-end");
                if (endMessage) endMessage.hidden = false;
            }
        }
    };

    if (isDedicatedPortfolio && typeof IntersectionObserver === "function") {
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
        if (link.closest(".project-card--linked")) return;
        event.preventDefault();

        const description = link.closest(".project-card").querySelector(".project-description");
        if (description.dataset.originalDescription !== undefined) return;

        description.dataset.originalDescription = description.innerHTML;
        description.innerHTML = `
            <button class="project-description-development" type="button" disabled>
                ${language === "es" ? "PERFIL DE PROYECTO EN DESARROLLO" : language === "ca" ? "PERFIL DEL PROJECTE EN DESENVOLUPAMENT" : "PROJECT PROFILE IN DEVELOPMENT"}
            </button>
            <a class="project-description-return" href="#">${language === "es" ? "VOLVER" : language === "ca" ? "TORNAR" : "BACK"}</a>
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
    const language = document.documentElement.lang.slice(0, 2);
    link.textContent = language === "es" ? "Ver este video en YouTube" : language === "ca" ? "Mira aquest vídeo a YouTube" : "Watch this video on YouTube";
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
            video.poster = video.dataset.lazyPoster;
            video.src = video.dataset.lazySrc;
            delete video.dataset.lazySrc;
            delete video.dataset.lazyPoster;
            video.load();
        }
    };

    const playVideo = video => {
        if (video.dataset.inViewport !== "true") return;

        loadNativeVideo(video);
        if (video.paused) {
            video.play().catch(error => {
                if (error.name === "AbortError") return;
                console.error(`No se pudo reproducir el video "${video.getAttribute("aria-label")}".`, error);
            });
        }
    };

    const updateNativeVideoVisibility = (video, isVisible) => {
        video.dataset.inViewport = String(isVisible);
        if (isVisible) {
            loadNativeVideo(video);
            playVideo(video);
        } else {
            video.pause();
        }
    };

    const videoObserver = typeof IntersectionObserver === "function"
        ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.target.matches(".youtube-player")) {
                    if (!entry.isIntersecting) return;
                    loadYouTubeVideo(entry.target);
                    videoObserver.unobserve(entry.target);
                    return;
                }

                updateNativeVideoVisibility(entry.target, entry.isIntersecting);
            });
        })
        : null;

    container.querySelectorAll(".project-video").forEach(video => {
        if (videoObserver) {
            videoObserver.observe(video);
        } else if (video.matches(".youtube-player")) {
            loadYouTubeVideo(video);
        } else {
            const updateVisibility = () => {
                const bounds = video.getBoundingClientRect();
                updateNativeVideoVisibility(video,
                    bounds.bottom > 0 && bounds.top < window.innerHeight
                    && bounds.right > 0 && bounds.left < window.innerWidth);
            };
            window.addEventListener("scroll", updateVisibility, { passive: true });
            window.addEventListener("resize", updateVisibility, { passive: true });
            updateVisibility();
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
