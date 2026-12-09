const photos = [
    {
        title: "Igna",
        description: "Nos conocimos durante mi época trabajando en '[FestiGame](#)' y desde entonces se forjó una amistad que ha perdurado por más de una década. \n\nCompartimos historias, compartimos miedos y a veces compartimos un porrito caminando por los pasajes ocultos de El Raval. \n\nTe quiero, amigo.",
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
        title: "El Héctor",
        description: "Mi padre biológico. Hector Leonardo. No crecí junto a él, pero a pesar del tiempo y la distancia que hubo entre nosotros hemos logrado reconciliar nuestro pasado para seguir construyendo un futuro. \n\nÉl es la razón por la cual siento que llevo conmigo un alma de artista.",
        location: "Rambla de Catalunya, Barcelona",
        image: "https://leosalinas.com/img/photos/hector-salinas-bar-drink-leonardo-salinas.webp",
        alt: "Héctor Salinas en un bar de Barcelona",
        date: "Junio, 2022",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/400 50mm ISO400",
        frame: "var(--photo-frame-pale-gray)",
        frameSize: 3
    },
    {
        title: "Tardeo en el Atòmïc",
        description: "Una tarde cualquiera en Atòmïc Bar. Rafa abriendo con el sol de mayo despidiéndose poco a poco. Son de esas tardes que se te hacen noche en el Atòmïc. Típico.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/atomic-bar-tardeo-leonardo-salinas.webp",
        alt: "Tardeo en el Atòmïc Bar, en Gràcia",
        date: "Mayo, 2024",
        camera: "Nikon D3200",
        settings: "ƒ/2.8 1/125 35mm ISO200",
        frame: "var(--photo-frame-graphite)",
        frameSize: 5
    },
    {
        title: "Visca la Festa Major de Gràcia!",
        description: "Mientras bailaba en el centro de la Plaça del Poble Gitano durante la Festa Major de Gràcia, nadie pudo evitar reconocer a este hombre que –pese a la advertencia y motivado por el alcohol– subió al escenario para lucir sus pasos de baile. Una estrella.",
        location: "Plaça del Pobre Gitano - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/drunk-person-festa-major-gracia-leonardo-salinas.webp",
        alt: "Persona bailando en el escenario de la Plaça del Poble Gitano durante la Festa Major de Gràcia",
        date: "Agosto, 2024",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/80 35mm ISO800",
        frame: "var(--photo-frame-honey)",
        frameSize: 2
    },
    {
        title: "Paola & Vicente",
        description: "Paola y Vicente, dos vecinos del barrio, de Italia y Canadá respectivamente. De mis personas favoritas de Gràcia y sus alrededores. \n\nTe los puedes encontrar en el Atòmïc, en LA VIVI, en Entre Latas o en cualquier otro sitio que ofrece el mejor barrio de Barcelona.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/paola-vicente-atomic-bar-leonardo-salinas.webp",
        alt: "Paola y Vicente en el Atòmïc Bar, en Gràcia, Barcelona.",
        date: "Marzo, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/80 35mm ISO3200",
        frame: "var(--photo-frame-cedar)",
        frameSize: 4,
        ratio: "3 / 2"
    },
    {
        title: "Sixto",
        description: "Sixto es un rebelde. Un rebelde con ojos de nobleza. No nos conocemos mucho, pero hemos disfrutado más de una cerveza en el Atòmïc y alguna historia adicional en clubes por Barcelona. \n\nEsta es de mis fotos favoritas de él. Resume completamente su personalidad.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/sixto-middle-finger-atomic-bar-gracia-leonardo-salinas.webp",
        alt: "Sixto fuera del Atòmïc Bar, en Gràcia, Barcelona",
        date: "Julio, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 35mm ISO1600",
        frame: "var(--photo-frame-chocolate)",
        frameSize: 1,
    },
    {
        title: "Ely",
        description: "Elyneis. Elynecia. La Nenaza. Mi pareja y compañera de anécdotas, historias y conversaciones sinceras. Me pidió un sacapuntas en una clase de catalán y desde entonces continuamos explorando la experiencia de compartir momentos juntos. \n\nTe quiero, nenaza.",
        location: "Parc del Centre de Poblenou, Barcelona",
        image: "https://leosalinas.com/img/photos/elyneis-hoodie-leonardo-salinas.webp",
        alt: "Elyneis con una sudadera con capucha en el Parc del Centre de Poblenou, en Barcelona",
        date: "Enero, 2026",
        camera: "Nikon D3200",
        settings: "ƒ/3.2 1/800 50mm ISO100",
        frame: "var(--photo-frame-oxblood)",
        frameSize: 3
    },
    {
        title: "Linda",
        description: "Linda Parenzan es la artista detrás de 'Symi Pastisseria' y la persona a quién le debo mi posibilidad de regularizarme en el país. Trabajamos juntos durante algunos meses y compartimos más de alguna historia durante nuestro tiempo juntos. \n\nPor siempre agradecido de haber confiado en mi y en mi trabajo, Linda. Gracias.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/linda-parenzan-symi-pastisseria-bar-atomic-gracia-leonardo-salinas.webp",
        alt: "Linda Parenzan, de Symi Pastisseria, en el Atòmïc Bar, en Gràcia, Barcelona",
        date: "Enero, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 50mm ISO3200",
        frame: "var(--photo-frame-cedar)",
        frameSize: 5
    },
    {
        title: "Matías",
        description: "Matías es de mis personas favoritas para fotografiar. Me encanta su personalidad, como gesticula sus palabras y como captura tu atención cuando habla sobre sus temas favoritos. La mayoría de las fotos que conservo de él son arte para mi. \n\nLo conocí a través de Joaquín, un aventurero amigo chileno que tenemos en común. \n\nGracias por permitirme retrarte, Matías.",
        location: "Bar Vinil - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/matias-bar-vinil-gracia-leonardo-salinas.webp",
        alt: "Matías en el Bar Vinil, en Gràcia, Barcelona",
        date: "Junio, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 35mm ISO1600",
        frame: "var(--photo-frame-gray)",
        frameSize: 1
    },
    {
        title: "Alessandro",
        description: "Este hermoso italiano, de nombre Alessandro, ha sido capturado en numerosas ocasiones por mi cámara. Esta es una de mis favoritas. \n\nNos conocimos a través de Ricc, a quién conocí a través de Federica, que a su vez conocí en clases de catalán. Así de rápido puede crecer el círculo de italianos alrededor tuyo. \n\nCon Alessandro nunca te vas a quedar sin tema de conversación. Eso es algo que aprecio mucho de él.",
        location: "Indoor Karting Barcelona - Sant Feliu de Llobregat, Barcelona",
        image: "https://leosalinas.com/img/photos/alessandro-silueta-sombrero-leonardo-salinas.webp",
        alt: "Silueta de Alessandro con sombrero en la pista de bowling del Indoor Karting Barcelona, en Sant Feliu de Llobregat, en Barcelona.",
        date: "Julio, 2022",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 50mm ISO1600",
        frame: "var(--photo-frame-caramel)",
        frameSize: 5
    },
    {
        title: "Isabel",
        description: "Esposa de mi primo, Osvaldo. Capturé esta foto durante su visita a Barcelona para pasar el Año Nuevo 2023. \n\nMe hizo mucha ilusión ver a mi primo tan seguro y comprometido de sus sentimientos hacia ella. Isabel llegó para complementar a Osvaldo y él así lo siente. \n\nMucho amor para ti, Isabel.",
        location: "Eixample, Barcelona",
        image: "https://leosalinas.com/img/photos/isabel-cafe-barcelona-leonardo-salinas.webp",
        alt: "Isabel en un café de l'Eixample, en Barcelona",
        date: "Enero, 2023",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/400 50mm ISO100",
        frame: "var(--photo-frame-silver)",
        frameSize: 2
    },
    {
        title: "Reflejo",
        description: "Foto capturada en la Confederación Española de Organizaciones Empresariales (CEOE), en Madrid, durante una intervención del Presidente de Chile, Gabriel Boric. \n\nEl hombre –cuyo nombre olvidé– es parte del staff de Producción de Presidencia.",
        location: "CEOE - Madrid, España",
        image: "https://leosalinas.com/img/photos/hombre-movil-reflejo-leonardo-salinas.webp",
        alt: "Hombre capturado con su móvil, reflejado en una mesa de vidrio, en la Confederación Española de Organizaciones Empresariales (CEOE), en Madrid, España.",
        date: "Julio, 2023",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/160 50mm ISO400",
        frame: "var(--photo-frame-pale-gray)",
        frameSize: 4
    },
    {
        title: "Nat",
        description: "Nat es de esas personas que me resulta imposible no querer abrazar cada vez que la veo por el barrio. No sé a que se debe. Ella me inspira una sensación de nobleza. \n\nGracias por las ocasionales charlas, Nat. Aún te debo esa visita al mercat.",
        location: "Atòmïc Bar - Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/nat-atomic-bar-gracia-leonardo-salinas.webp",
        alt: "Nat fuera del Atòmïc Bar, en Gràcia, Barcelona",
        date: "Agosto, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/100 50mm ISO1600",
        frame: "var(--photo-frame-light-gray)",
        frameSize: 1
    },
    {
        title: "The Trio en La Barceloneta",
        description: "Matilde, Pablo y Claudia. En ese orden. Pablo es mi amigo de la infancia, del cole, desde los 14 años. Yo siempre admiré sus rápidos conocimientos en computación. Me enseñó a hacer sitios web y nunca más me separé de la creación digital.\n\nJunto a él, Claudia, su esposa, con su hija, Matilde. Los tres capturados compartiendo un atardecer en La Barceloneta durante su visita navideña en 2025.\n\nGracias por compartir su tiempo conmigo y por la hermosa visita. Amor por siempre para esta familia –ahora– de cuatro.",
        location: "La Barceloneta, Barcelona",
        image: "https://leosalinas.com/img/photos/matilde-pablo-claudia-barceloneta-leonardo-salinas.webp",
        alt: "Matilde, Pablo y Claudia en La Barceloneta, en Barcelona",
        date: "Diciembre, 2025",
        camera: "Nikon D3200",
        settings: "ƒ/3.2 1/1000 50mm ISO100",
        frame: "var(--photo-frame-chocolate)",
        frameSize: 3,
        ratio: "3 / 2"
    },
    {
        title: "Rocío",
        description: "Hermana de Benjamín, uno de mis amigos más antiguos y cercanos que tengo. \n\nRocío es una alma pura en el cuerpo de una mujer con carácter. Desde Hornopirén, al sur de Chile, viajó para visitar a su hermano menor, Joaquín, otro loco lindo que llegó a Barcelona sin planes ni papeles, sólo con mucha ilusión. \n\nAsí es la vida de Rocío, observando como todo cambia a su alrededor y también cambia ella. \n\nFoto capturada en el Barrio Gótico, donde tuve la misión de emborracharla de bar en bar.",
        location: "Barrio Gótico, Barcelona",
        image: "https://leosalinas.com/img/photos/rocio-gotico-barcelona-leonardo-salinas.webp",
        alt: "Rocío en el Barrio Gótico de Barcelona",
        date: "Julio, 2024",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/40 35mm ISO800",
        frame: "var(--photo-frame-warm-gray)",
        frameSize: 5
    },
    {
        title: "Que pasada!",
        description: "Un niño capturado entre los asistentes a la exhibición de Fórmula 1 que se realizó en Passeig de Gràcia, en Barcelona, en 2024.",
        location: "Passeig de Gràcia, Barcelona",
        image: "https://leosalinas.com/img/photos/formula-1-exhibicion-barcelona-nino-alegria-leonardo-salinas.webp",
        alt: "Niño con cara de sorprendido durante una exhibición de Fórmula 1 en el Passeig de Gràcia, en Barcelona",
        date: "Junio, 2024",
        camera: "Nikon D3200",
        settings: "ƒ/5 1/40 100mm ISO200",
        frame: "var(--photo-frame-espresso)",
        frameSize: 1
    },
    {
        title: "Niña de Carnaval",
        description: "Una niña capturada durante el desfile del Carnaval de Palamós en 2022. \n\nHasta el día de hoy, no encuentro una foto que me guste más que esta de toda mi colección.",
        location: "Palamós, Girona",
        image: "https://leosalinas.com/img/photos/carnaval-palamos-nena-leonardo-salinas.webp",
        alt: "Niña capturada durante el Carnaval de Palamós",
        date: "Febrero, 2022",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/500 50mm ISO200",
        frame: "var(--photo-frame-sand)",
        frameSize: 3
    },
    {
        title: "La Rata Valentina",
        description: "Mi hermanita. Mi adorable hermanita. La ratita come queso. La insoportablemente adorable rata que tengo de mi hermana y que tanto añoraba conocer cuando decidí iniciar mi nueva vida en Barcelona. \n\nElla creció aquí, en Barcelona. Llegó cuando tenía 10 años y reconectamos cuando ya tenía 26. Ni el paso de dieciseis años sin vernos fueron suficientes para dejar en evidencia que tenemos una conexión más allá de nuestro apellido paterno. \n\nTe quiero, ratita. Gracias por la experiencia de poder conocerte.",
        location: "Via Laietana, Barcelona",
        image: "https://leosalinas.com/img/photos/valentina-abrigo-winter-leonardo-salinas.webp",
        alt: "Valentina con abrigo de invierno caminando por Via Laietana, en Barcelona",
        date: "Marzo, 2022",
        camera: "Nikon D3200",
        settings: "ƒ/1.8 1/1250 50mm ISO100",
        frame: "var(--photo-frame-honey)",
        frameSize: 3
    }
    // Colores disponibles: "var(--photo-frame-charcoal)", "var(--photo-frame-espresso)", "var(--photo-frame-mahogany)", "var(--photo-frame-walnut)", "var(--photo-frame-caramel)", "var(--photo-frame-light-wood)", "var(--photo-frame-oxblood)", "var(--photo-frame-cedar)", "var(--photo-frame-oak)", "var(--photo-frame-honey)", "var(--photo-frame-sand)", "var(--photo-frame-chocolate)", "var(--photo-frame-ink)", "var(--photo-frame-graphite)", "var(--photo-frame-gray)", "var(--photo-frame-warm-gray)", "var(--photo-frame-silver)", "var(--photo-frame-cool-gray)", "var(--photo-frame-light-gray)", "var(--photo-frame-pale-gray)"
];

function shuffleItems(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
        const otherIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[otherIndex]] = [shuffled[otherIndex], shuffled[index]];
    }
    return shuffled;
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

function renderPhotoDescription(description) {
    const fragment = document.createDocumentFragment();
    const linkPattern = /\[([^\]]+)\]\((#[^)]*|https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g;
    let lastIndex = 0;

    for (const match of description.matchAll(linkPattern)) {
        const [markup, label, href] = match;
        const matchIndex = match.index;
        fragment.append(document.createTextNode(description.slice(lastIndex, matchIndex)));

        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        fragment.append(link);
        lastIndex = matchIndex + markup.length;
    }

    fragment.append(document.createTextNode(description.slice(lastIndex)));
    return fragment;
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
        document.querySelector("#modal-description").replaceChildren(renderPhotoDescription(photo.description));
        document.querySelector("#modal-location").textContent = photo.location;
        document.querySelector("#modal-photo-metadata").textContent = [
            `${photo.date || "—"}`,
            `${photo.camera || "—"}`,
            `${photo.settings || "—"}`
        ].join(" · ");
        photoModal.show();
    });

    document.querySelector("#modal-description")?.addEventListener("click", event => {
        const link = event.target.closest("a");
        if (link?.getAttribute("href") === "#") {
            event.preventDefault();
        }
    });
}

export function initPhotos() {
    renderPhotos();
    bindPhotoModal();
}
