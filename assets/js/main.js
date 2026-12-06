// Edita estos cuatro proyectos: media, metadatos, etiquetas, título y tamaño visual.
// Usa layout: "wide" para una columna o layout: "half" para compartir la fila.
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
            src: "https://leosalinas.com/img/portfolio/juegaesports-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/juegaesports-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/ring-royale-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/ring-royale-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Teaser Ring Royale"
        }
    },
    {
        title: "Liderando la comunicación, contenido y storytelling para una organización profesional de Artes Marciales Mixtas",
        description: "Dirigí la estrategia de comunicación digital, narrativa y difusión de eventos en vivo para <mark>LUX Fight League</mark>, la organización de MMA más importante de Latinoamérica. Supervisé la producción audiovisual previa y durante sus eventos en vivo, alcanzando millones de visualizaciones en redes sociales.",
        href: "#",
        newTab: false,
        date: "2021-2023",
        location: "México",
        tags: ["MMA", "Comunicación", "Contenidos", "Eventos en Vivo"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/reel-lux-fight-league-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/reel-lux-fight-league-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/kaos-latin-gamers-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/kaos-latin-gamers-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/land-vegas-vr-gaming-metaverse-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/land-vegas-vr-gaming-metaverse-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Reel Land Vegas, VR Gaming Metaverse"
        }
    },
    {
        title: "Dirigiendo actividades y contenidos para un evento masivo de videojuegos y cultura gaming en Chile y Colombia",
        description: "Lideré la dirección de contenidos y programación integral de <mark>FestiGame</mark>, el mayor festival gamer de Sudamérica (+40.000 asistentes en Santiago de Chile y +25.000 asistentes en Bogotá, Colombia), coordinando actividades y equipos humanos detrás de ellos. Articulé activaciones inéditas con gigantes globales como PlayStation, Nintendo, Xbox, Twitch, EA, Ubisoft, 2K, Konami, Warner Bros y Epic Games, entre otros.",
        href: "#",
        newTab: false,
        date: "2013-2019",
        location: "Chile",
        tags: ["Gaming", "Eventos Masivos", "Dirección de Contenidos"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/festigame-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/festigame-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/sesion-fotos-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/sesion-fotos-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Reel Sesiones de Fotos x Leo(nardo) Salinas"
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
            src: "https://leosalinas.com/img/portfolio/sprint-gaming-live-roulette-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/sprint-gaming-live-roulette-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/symi-pastisseria-videos-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/symi-pastisseria-videos-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/rostisseria-tonys-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/rostisseria-tonys-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/atomic-bar-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/atomic-bar-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/nailash-experience-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/nailash-experience-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/coworking-epicentre-palamos-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/coworking-epicentre-palamos-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/formula-e-runner-race-control-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/formula-e-runner-race-control-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "FIA Runner para el Santiago ePrix 2020 de la Formula E."
        }
    },
    {
        title: "Dirigiendo los contenidos de un evento gamer televisado a nivel nacional en Teletón",
        description: "Estuve a cargo de los contenidos, la parrilla de escenario y las actividades para asistentes de <mark>Gamertón by FestiGame 2018</mark>, transmitido en cadena nacional dentro de la Teletón. El espacio superó los 48 puntos de rating, consolidándose como uno de los bloques más vistos de la jornada televisiva.",
        href: "#",
        newTab: false,
        date: "2018",
        location: "Chile",
        tags: ["Gaming", "Cosplay", "Influencers", "Evento TV en vivo"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/gamerton-teleton-festigame-2018-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/gamerton-teleton-festigame-2018-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/olimaclan-uc-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/olimaclan-uc-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/expo-diversidad-2018-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/expo-diversidad-2018-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Expo Diversidad 2018, evento realizado en Estación Mapocho, en Santiago de Chile."
        }
    },
    {
        title: "Apoyando las comunicaciones para ciclo de innovación social y música en Chile",
        description: "Me desempeñé como apoyo en comunicaciones para el ciclo <mark>'fiiS emergente'</mark>, parte de la programación oficial de fiiS 2016 en Santiago de Chile. Coordiné la difusión y visibilidad de artistas y proyectos emergentes dentro de este encuentro de innovación social.",
        href: "#",
        newTab: false,
        date: "2016",
        location: "Santiago de Chile",
        tags: ["Charlas", "Evento", "Comunicación"],
        layout: "half",
        media: {
            type: "image",
            src: "https://leosalinas.com/img/portfolio/fiis-2016-charlas-leonardo-salinas.webp",
            alt: "Charlas de fiiS 2016, ciclo fiiS emergente."
        }
    },
    {
        title: "Co-produciendo contenidos tecnológicos y educativos para feria escolar ministerial",
        description: "Lideré la co-producción de contenidos de <mark>ExpoNauta 2014 & 2015</mark>, encuentro sobre robótica y nuevas tecnologías organizado por el departamento Enlaces del Ministerio de Educación de Chile (MINEDUC). Diseñé experiencias interactivas que convocaron a más de 1.000 estudiantes de enseñanza básica.",
        href: "#",
        newTab: false,
        date: "2014-2015",
        location: "Santiago de Chile",
        tags: ["Evento educativo", "Co-Producción de Contenidos", "MINEDUC"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/exponauta-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/exponauta-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Reel ExpoNauta, evento para estudiantes, organizado por el Ministerio de Educación de Chile."
        }
    },
    {
        title: "Co-produciendo un encuentro de innovación tecnológica y robótica para docentes",
        description: "Participé en la producción de <mark>ExpoEnlaces 2015</mark>, evento educativo impulsado por el departamento Enlaces del Ministerio de Educación de Chile (MINEDUC). La instancia acercó la robótica, la computación y nuevas herramientas digitales a profesores para transformar sus metodologías en el aula.",
        href: "#",
        newTab: false,
        date: "2015",
        location: "Santiago de Chile",
        tags: ["Evento pedagógico", "Apoyo de Producción", "MINEDUC"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/expoenlaces-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/expoenlaces-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Reel ExpoEnlaces, evento para profesores y docentes, organizado por el Ministerio de Educación de Chile."
        }
    },
    {
        title: "Apoyo en producción y dirección de prensa de un desfile de moda en Viña del Mar",
        description: "Participé en la producción y gestión de prensa para <mark>Pasarela Enjoy Viña del Mar</mark> by Grupo Pasarela, evento de moda celebrado en los jardines del Casino de Viña del Mar como antesala al reconocido festival de la ciudad. Coordiné la cobertura de medios y el despliegue mediático del desfile.",
        href: "#",
        newTab: false,
        date: "2015-2017",
        location: "Viña del Mar, Chile",
        tags: ["Evento de moda", "Co-Producción", "Medios"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/grupo-pasarela-enjoy-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/grupo-pasarela-enjoy-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Pasarela Enjoy Viña del Mar, evento de moda anual realizados en los jardines del Casino de Viña del Mar."
        }
    },
    {
        title: "Co-fundador y director general de un medio digital de videojuegos en español",
        description: "Co-fundé y asumí la dirección general de <mark>Glitch.cl</mark>, portal especializado en noticias y contenido de cultura gamer en español. Lideré la línea editorial, la cobertura de grandes eventos y entrevistas exclusivas con referentes y ejecutivos de la industria.",
        href: "#",
        newTab: false,
        date: "2010-2012",
        location: "Chile",
        tags: ["Gaming", "Medio de Comunicación", "Dirección"],
        layout: "half",
        media: {
            type: "video",
            src: "https://leosalinas.com/img/portfolio/glitch-reel-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/glitch-reel-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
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
            src: "https://leosalinas.com/img/portfolio/proyectos-multimedia-leonardo-salinas.mp4",
            poster: "https://leosalinas.com/img/portfolio/proyectos-multimedia-leonardo-salinas.webp?auto=format&fit=crop&w=1200&q=80",
            alt: "Colección de proyectos multimedia realizados por Leo(nardo) Salinas"
        }
    }
];

const photos = [
    {
        title: "Igna",
        description: "Nos conocimos durante mi época trabajando en 'FestiGame' y desde entonces se forjó una amistad que ha perdurado por más de una década. \n\nCompartimos historias, compartimos miedos y a veces compartimos un piti caminando por los pasajes ocultos de El Raval.",
        location: "El Raval, Barcelona",
        image: "https://leosalinas.com/img/photos/igna-lopez-barrio-raval-leonardo-salinas.webp",
        alt: "Igna recorriendo las calles de El Raval, en Barcelona",
        date: "Junio, 2022",
        camera: "Nikon D3200",
        settings: "ƒ/2.8 1/500 50mm ISO400",
        frame: "var(--photo-frame-charcoal)",
        frameSize: 1
    },
    {
        title: "Rafa",
        description: "Probablemente el hombre más fotografiado por mi cámara desde que recuperé la costumbre de fotografiarlo todo. \n\nRafa y su bar Atòmïc se transformó en un punto de encuentro para todos los vecinos del barrio de Gràcia. \n\nFoto capturada durante la Festa Major de Gràcia, mientras Rafa observaba el paso de la gente a través de la ventana del bar. \n\nTe queremos, Rafa.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/rafa-atomic-bar-leonardo-salinas.webp",
        alt: "Rafael de Atòmïc Bar, en Gràcia, Barcelona",
        date: "Agosto, 2024",
        camera: "Nikon D3200",
        settings: "ƒ/4 1/80 55mm ISO800",
        frame: "var(--photo-frame-oak)",
        frameSize: 3
    },
    {
        title: "Entre Latas (de Paola)",
        description: "Paola debe ser de las personas que más he visto sonreír en toda mi vida. Le puede estar cayendo la de dios encima y ella siempre te abrazará a lo lejos con una sonrisa donde sea que la encuentres en el barrio. \n\nElla siempre tuvo palabras de aliento para mi cuando estuve pasando un mal momento cargado de problemas administrativos para conservar mi residencia legal en España. \n\nGracias por tu humanidad, Pao. No me sorprende que la gente te tenga tanto cariño. Te lo mereces.",
        location: "Entre Latas - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/paola-entre-latas-leonardo-salinas.webp",
        alt: "Paola de Entre Latas, en Gràcia, Barcelona",
        date: "Agosto, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 35mm ISO400",
        frame: "var(--photo-frame-espresso)",
        frameSize: 5
    },
    {
        title: "Timón",
        description: "A juzgar por los comentarios de la gente del barrio (y los míos también), Timón es el perro más adorable que te puedes encontrar. \n\nSu mirada te cautivaba, te transmite nobleza, ternura y te dan ganas de abrazarlo cada vez que te lo encuentras. \n\nTimoncito dejó su alma plasmada en el bar donde solíamos vernos. Ahora descansa en paz en el –espero que exista– cielo de los perritos. \n\nTe extraño, Timi.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/timon-atomic-bar-leonardo-salinas.webp",
        alt: "Timón en Atòmïc Bar, en Gràcia, Barcelona",
        date: "Abril, 2024",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 35mm ISO400",
        frame: "var(--photo-frame-cool-gray)",
        frameSize: 2
    },
    {
        title: "Pablo & Pemy",
        description: "Mi ex roommate y amigo, Pablo, capturado junto a Pemy, uno de sus grandes amores. \n\nFoto capturada en nuestro hogar por allá por el 2016.",
        location: "Ñuñoa, Santiago de Chile",
        image: "https://leosalinas.com/img/photos/pablo-pemy-leonardo-salinas.webp",
        alt: "Pablo & Pemy",
        date: "Agosto, 2016",
        camera: "Huawei P8",
        settings: "ƒ/2 1/587 2.38mm ISO64",
        frame: "var(--photo-frame-light-wood)",
        frameSize: 4,
        ratio: "3 / 2"
    },
    {
        title: "Care' Hiena conoce Hornopirén",
        description: "Otro perrito que quedó grabado en mi corazón. Junto a Benja, mi gran amigo de la adolescencia –y su dueño, además–, viajamos por tierra más de 1.000 kms. desde Santiago hasta Hornopirén, su nuevo hogar. \n\nFoto capturada con mi móvil con el Volcán Hornopirén de fondo.",
        location: "Hornopirén, Chile",
        image: "https://leosalinas.com/img/photos/care-hiena-volcan-hornopiren-leonardo-salinas.webp",
        alt: "Care Hiena con el Volcán Hornopirén de fondo, en Chile",
        date: "Enero, 2020",
        camera: "Google Pixel 3a XL",
        settings: "ƒ/1.8 1/838 4.44mm ISO65",
        frame: "var(--photo-frame-ink)",
        frameSize: 1
    },
    {
        title: "Yelli",
        description: "Conocí a Yelli durante mi época trabajando con Symi Pastisseria, en el barrio de Sants, en Barcelona. \n\nLlegó solo, desde Mali, con 17 años, buscándose la vida. Este tipo es un duro, y de facha le sobra.",
        location: "Symi Pastisseria - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/yelli-symi-pastisseria-leonardo-salinas.webp",
        alt: "Yelli y Simy Pastisseria",
        date: "Junio, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 35mm ISO400",
        frame: "var(--photo-frame-mahogany)",
        frameSize: 3
    },
    {
        title: "Citroën aparcado",
        description: "Me encontré este hermoso coche antiguo, marca Citroën, aparcado a media calle de distancia de mi antiguo hogar en El Clot, en Barcelona.",
        location: "El Clot, Barcelona",
        image: "https://leosalinas.com/img/photos/citroen-parked-barcelona-el-clot-leonardo-salinas.webp",
        alt: "Citroën aparcado en El Clot, en Barcelona.",
        date: "Abril, 2022",
        camera: "Nikon D3200",
        settings: "ƒ/2 1/1000 50mm ISO200",
        frame: "var(--photo-frame-walnut)",
        frameSize: 5
    },
    {
        title: "Héctor Salinas en el bar",
        description: "Fotografía de Héctor Salinas tomando algo en un bar. Descripción pendiente de edición.",
        location: "",
        image: "https://leosalinas.com/img/photos/hector-salinas-bar-drink-leonardo-salinas.webp",
        alt: "Héctor Salinas tomando algo en un bar",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-pale-gray)",
        frameSize: 3
    },
    {
        title: "Tardeo en Atomic Bar",
        description: "Una tarde en Atomic Bar. Descripción pendiente de edición.",
        location: "Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/atomic-bar-tardeo-leonardo-salinas.webp",
        alt: "Tardeo en Atomic Bar, en Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-graphite)",
        frameSize: 5
    },
    {
        title: "Festa Major de Gràcia",
        description: "Una persona durante la Festa Major de Gràcia. Descripción pendiente de edición.",
        location: "Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/drunk-person-festa-major-gracia-leonardo-salinas.webp",
        alt: "Persona durante la Festa Major de Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-honey)",
        frameSize: 2
    },
    {
        title: "Paola Vicente en Atomic Bar",
        description: "Paola Vicente en Atomic Bar. Descripción pendiente de edición.",
        location: "Atomic Bar, Gràcia",
        image: "https://leosalinas.com/img/photos/paola-vicente-atomic-bar-leonardo-salinas.webp",
        alt: "Paola Vicente en Atomic Bar, en Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-cedar)",
        frameSize: 4,
        ratio: "3 / 2"
    },
    {
        title: "Sixto en Atomic Bar",
        description: "Sixto en Atomic Bar, en Gràcia. Descripción pendiente de edición.",
        location: "Atomic Bar, Gràcia",
        image: "https://leosalinas.com/img/photos/sixto-middle-finger-atomic-bar-gracia-leonardo-salinas.webp",
        alt: "Sixto en Atomic Bar, en Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-chocolate)",
        frameSize: 1,
    },
    {
        title: "Elyneis con capucha",
        description: "Retrato de Elyneis con una sudadera con capucha. Descripción pendiente de edición.",
        location: "",
        image: "https://leosalinas.com/img/photos/elyneis-hoodie-leonardo-salinas.webp",
        alt: "Elyneis con una sudadera con capucha",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-oxblood)",
        frameSize: 3
    },
    {
        title: "Linda Parenzan en Symi Pastisseria",
        description: "Linda Parenzan en Symi Pastisseria, en Gràcia. Descripción pendiente de edición.",
        location: "Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/linda-parenzan-symi-pastisseria-bar-atomic-gracia-leonardo-salinas.webp",
        alt: "Linda Parenzan en Symi Pastisseria, en Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-cedar)",
        frameSize: 5
    },
    {
        title: "Matías y el vinilo en Gràcia",
        description: "Matías en un bar con vinilos, en Gràcia. Descripción pendiente de edición.",
        location: "Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/matias-bar-vinil-gracia-leonardo-salinas.webp",
        alt: "Matías en un bar con vinilos, en Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-gray)",
        frameSize: 1
    },
    {
        title: "Alessandro en silueta",
        description: "Silueta de Alessandro con sombrero. Descripción pendiente de edición.",
        location: "",
        image: "https://leosalinas.com/img/photos/alessandro-silueta-sombrero-leonardo-salinas.webp",
        alt: "Silueta de Alessandro con sombrero",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-caramel)",
        frameSize: 5
    },
    {
        title: "Isabel en un café de Barcelona",
        description: "Isabel en un café de Barcelona. Descripción pendiente de edición.",
        location: "Barcelona",
        image: "https://leosalinas.com/img/photos/isabel-cafe-barcelona-leonardo-salinas.webp",
        alt: "Isabel en un café de Barcelona",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-silver)",
        frameSize: 2
    },
    {
        title: "Hombre con móvil y reflejo",
        description: "Un hombre con su móvil y su reflejo. Descripción pendiente de edición.",
        location: "",
        image: "https://leosalinas.com/img/photos/hombre-movil-reflejo-leonardo-salinas.webp",
        alt: "Hombre con móvil y su reflejo",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-pale-gray)",
        frameSize: 4
    },
    {
        title: "Nat en Atomic Bar",
        description: "Nat en Atomic Bar, en Gràcia. Descripción pendiente de edición.",
        location: "Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/nat-atomic-bar-gracia-leonardo-salinas.webp",
        alt: "Nat en Atomic Bar, en Gràcia",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-light-gray)",
        frameSize: 1
    },
    {
        title: "Matilde, Pablo y Claudia en Barceloneta",
        description: "Matilde, Pablo y Claudia en Barceloneta. Descripción pendiente de edición.",
        location: "Barceloneta, Barcelona",
        image: "https://leosalinas.com/img/photos/matilde-pablo-claudia-barceloneta-leonardo-salinas.webp",
        alt: "Matilde, Pablo y Claudia en Barceloneta",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-chocolate)",
        frameSize: 3,
        ratio: "3 / 2"
    },
    {
        title: "Rocío en el Gótico",
        description: "Rocío en el barrio Gótico de Barcelona. Descripción pendiente de edición.",
        location: "Barcelona",
        image: "https://leosalinas.com/img/photos/rocio-gotico-barcelona-leonardo-salinas.webp",
        alt: "Rocío en el barrio Gótico de Barcelona",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-warm-gray)",
        frameSize: 5
    },
    {
        title: "Exhibición de Fórmula 1 en Barcelona",
        description: "Un niño en una exhibición de Fórmula 1 en Barcelona. Descripción pendiente de edición.",
        location: "Barcelona",
        image: "https://leosalinas.com/img/photos/formula-1-exhibicion-barcelona-nino-alegria-leonardo-salinas.webp",
        alt: "Niño en una exhibición de Fórmula 1 en Barcelona",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-espresso)",
        frameSize: 1
    },
    {
        title: "Niña en el Carnaval de Palamós",
        description: "Una niña en el Carnaval de Palamós. Descripción pendiente de edición.",
        location: "Palamós",
        image: "https://leosalinas.com/img/photos/carnaval-palamos-nena-leonardo-salinas.webp",
        alt: "Niña en el Carnaval de Palamós",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-sand)",
        frameSize: 3
    },
    {
        title: "Valentina con abrigo de invierno",
        description: "Valentina con su abrigo de invierno. Descripción pendiente de edición.",
        location: "",
        image: "https://leosalinas.com/img/photos/valentina-abrigo-winter-leonardo-salinas.webp",
        alt: "Valentina con abrigo de invierno",
        date: "",
        camera: "",
        settings: "",
        frame: "var(--photo-frame-honey)",
        frameSize: 3
    }
    // Colores disponibles: "var(--photo-frame-charcoal)", "var(--photo-frame-espresso)", "var(--photo-frame-mahogany)", "var(--photo-frame-walnut)", "var(--photo-frame-caramel)", "var(--photo-frame-light-wood)", "var(--photo-frame-oxblood)", "var(--photo-frame-cedar)", "var(--photo-frame-oak)", "var(--photo-frame-honey)", "var(--photo-frame-sand)", "var(--photo-frame-chocolate)", "var(--photo-frame-ink)", "var(--photo-frame-graphite)", "var(--photo-frame-gray)", "var(--photo-frame-warm-gray)", "var(--photo-frame-silver)", "var(--photo-frame-cool-gray)", "var(--photo-frame-light-gray)", "var(--photo-frame-pale-gray)"
];

let youtubeApiPromise;
const youtubePlayers = new WeakMap();

function shuffleItems(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
        const otherIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
    }
    return shuffled;
}

async function loadComponents() {
    const includes = [...document.querySelectorAll("[data-include]")];
    await Promise.all(includes.map(async element => {
        const response = await fetch(element.dataset.include);
        if (!response.ok) {
            throw new Error(`No se pudo cargar ${element.dataset.include}: ${response.status}`);
        }
        element.outerHTML = await response.text();
    }));
}

const projectsPerPage = 4;

function renderProjects() {
    const grid = document.querySelector("#project-grid");
    if (!grid) return;

    const loadMoreButton = document.querySelector("#load-more-projects");
    let visibleProjectCount = 0;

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

    const appendNextBatch = scrollToBatch => {
        const batchStart = visibleProjectCount;
        const nextProjects = projects.slice(batchStart, batchStart + projectsPerPage);
        if (!nextProjects.length) return;

        grid.insertAdjacentHTML("beforeend", nextProjects.map(renderProject).join(""));
        visibleProjectCount += nextProjects.length;

        [...grid.children]
            .slice(batchStart, visibleProjectCount)
            .forEach(bindProjectVideos);

        if (loadMoreButton) {
            loadMoreButton.hidden = visibleProjectCount >= projects.length;
        }

        if (scrollToBatch) {
            grid.children[batchStart].scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    appendNextBatch(false);
    loadMoreButton?.addEventListener("click", () => appendNextBatch(true));
    grid.addEventListener("click", event => {
        const link = event.target.closest(".project-card h3 a, .project-description a");
        if (link && grid.contains(link) && link.getAttribute("href") === "#") {
            event.preventDefault();
        }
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

function renderPhotos() {
    const photoGrid = document.querySelector("#photo-grid");
    const isPhotosPage = Boolean(photoGrid);
    const randomizedPhotos = shuffleItems(photos);
    const photosToRender = isPhotosPage ? randomizedPhotos : randomizedPhotos.slice(0, 8);
    const renderGroup = group => group.map(photo => `
        <button class="photo-card" type="button" data-photo-index="${photos.indexOf(photo)}" aria-label="Ver fotografía: ${photo.alt}" aria-pressed="false">
            <span class="photo-frame photo-frame-${photo.frameSize}" style="--frame-color: ${photo.frame}">
                <span class="photo-image" style="--photo-ratio: ${photo.ratio || "4 / 5"}">
                    <img src="${photo.image}" alt="${photo.alt}" loading="lazy" decoding="async" width="800" height="1200">
                    <span class="photo-hover-overlay" aria-hidden="true">VER FOTO</span>
                </span>
            </span>
        </button>
    `).join("");

    if (photoGrid) {
        photoGrid.innerHTML = renderGroup(photosToRender);
        return;
    }

    const firstGrid = document.querySelector("#photo-grid-first");
    const secondGrid = document.querySelector("#photo-grid-second");
    if (!firstGrid || !secondGrid) return;

    firstGrid.innerHTML = renderGroup(photosToRender.slice(0, 4));
    secondGrid.innerHTML = renderGroup(photosToRender.slice(4));
}

function bindPhotoModal() {
    const modalElement = document.querySelector("#photo-modal");
    const gallery = document.querySelector("#galeria");
    if (!modalElement || !gallery) return;

    const photoModal = bootstrap.Modal.getOrCreateInstance(modalElement);
    let touchResetTimer;

    gallery.addEventListener("click", event => {
        const card = event.target.closest("[data-photo-index]");
        if (!card) return;

        if (window.matchMedia("(hover: none)").matches && !card.classList.contains("is-touch-active")) {
            window.clearTimeout(touchResetTimer);
            gallery.querySelectorAll(".photo-card.is-touch-active").forEach(activeCard => {
                activeCard.classList.remove("is-touch-active");
                activeCard.setAttribute("aria-pressed", "false");
            });
            card.classList.add("is-touch-active");
            card.setAttribute("aria-pressed", "true");
            touchResetTimer = window.setTimeout(() => {
                card.classList.remove("is-touch-active");
                card.setAttribute("aria-pressed", "false");
            }, 3000);
            event.preventDefault();
            return;
        }

        window.clearTimeout(touchResetTimer);
        card.classList.remove("is-touch-active");
        card.setAttribute("aria-pressed", "false");
        const photo = photos[Number(card.dataset.photoIndex)];
        document.querySelector("#modal-image").src = photo.image;
        document.querySelector("#modal-image").alt = photo.alt;
        document.querySelector("#modal-title").textContent = photo.title;
        document.querySelector("#modal-description").textContent = photo.description;
        document.querySelector("#modal-location").textContent = photo.location;
        document.querySelector("#modal-photo-metadata").textContent = [
            `${photo.date || "—"}`,
            `${photo.camera || "—"}`,
            `${photo.settings || "—"}`
        ].join(" · ");
        photoModal.show();
    });
}

function initAboutCarousel() {
    const slides = [...document.querySelectorAll(".about-image-slide")];
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeIndex = slides.findIndex(slide => slide.classList.contains("is-active"));
    if (activeIndex < 0) activeIndex = 0;

    window.setInterval(() => {
        slides[activeIndex].classList.remove("is-active");
        slides[activeIndex].setAttribute("aria-hidden", "true");
        activeIndex = (activeIndex + 1) % slides.length;
        slides[activeIndex].classList.add("is-active");
        slides[activeIndex].removeAttribute("aria-hidden");
    }, 2500);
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

    renderProjects();
    renderPhotos();
    bindPhotoModal();
});
