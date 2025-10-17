const juegos = [
    {id: 1, nombre: "Resident Evil", categoria: "terror", empresa: "PlayStation", bajada: "El primer Resident Evil es considerado uno de los títulos más influyentes del género survival horror. Fue un parteaguas para los juegos de terror de supervivencia y es conocido por sus innovaciones en mecánicas de juego y narración.", portada: "resident-evil1.jpg"},
    {id: 2, nombre: "Silent Hill", categoria: "terror", empresa: "Playstation", bajada: "Silent Hill es uno de los pilares del horror psicológico en los videojuegos. A diferencia de Resident Evil, que se centraba más en el terror de supervivencia y criaturas físicas, Silent Hill introdujo un enfoque más psicológico y surrealista.", portada: "silent-hill2.jpg"},
    {id: 3, nombre: "Alone in the Dark", categoria: "terror", empresa: "Atari", bajada: "Alone in the Dark es uno de los primeros juegos de survival horror, precediendo a títulos como Resident Evil y Silent Hill. Su enfoque en el terror psicológico, la exploración y la resolución de acertijos lo convierte en una pieza clave.", portada: "alone-dark3.jpg"},
    {id: 4, nombre: "Clock Tower", categoria: "terror", empresa: "Human Entertainment", bajada: "Jennifer Simpson, una huérfana recién adoptada, llega a una mansión misteriosa donde sus compañeras desaparecen. Deberá explorar el lugar, resolver acertijos y escapar del aterrador asesino conocido como 'Scissorman'.", portada: "clock-tower4.png"},
    {id: 5, nombre: "Sweet Home", categoria: "terror", empresa: "Capcom", bajada: "Un equipo de documentalistas entra en una mansión abandonada para investigar pinturas, pero quedan atrapados con fuerzas sobrenaturales. Controlás a cinco personajes únicos, cada uno con habilidades especiales.", portada: "sweet-home5.jpg"},
    {id: 6, nombre: "Pacman", categoria: "arcade", empresa: "Bandai Namcon", bajada: "¿Quién no conoce a esta bolita amarilla devoradora de píxeles? Pac-Man es el clásico de clásicos, nacido en los años 80 y todavía vigente hoy. La premisa es simple, pero adictiva: recorrer un laberinto comiendo puntos.", portada: "pacman1.webp"},
    {id: 7, nombre: "Final Fight", categoria: "arcade", empresa: "Capcom", bajada: "Final Fight es puro músculo pixelado, una joya de los fichines de los '90 donde la violencia callejera se resuelve a piña limpia. Elegís entre tres personajes: el exluchador y alcalde Haggar, el ágil Cody o el veloz Guy.", portada: "finalfight3.webp"},
    {id: 8, nombre: "Tron", categoria: "arcade", empresa: "Bally Midway", bajada: "Antes de que los mundos virtuales fueran una moda, Tron ya los había imaginado en los 80. Este juego de arcade fue lanzado junto a la icónica película de Disney y es una verdadera cápsula del tiempo digital.", portada: "tron 5.jpg"},
    {id: 9, nombre: "Space Invaders", categoria: "arcade", empresa: "Taito", bajada: "Si alguna vez quisiste sentirte como el defensor de la Tierra ante una invasión alienígena, Space Invaders es tu billete al pasado. Este clásico de 1978 es uno de los videojuegos que sentaron las bases.", portada: "spaceivanders4.webp"},
    {id: 10, nombre: "Tetris", categoria: "arcade", empresa: "The Tretis Company", bajada: "Tetris es uno de esos juegos que parece simple, pero es una auténtica obra maestra del diseño. Nacido en la Unión Soviética a finales de los 80, el juego te pone a encajar bloques de distintas formas.", portada: "tetris2.webp"},
    {id: 11, nombre: "Minecraft", categoria: "aventura", empresa: "Mojang Studios", bajada: "Pocos juegos marcaron una generación como lo hizo Minecraft. Es el universo donde la única regla es tu imaginación: podés construir ciudades, explorar cuevas infinitas, domar animales, combatir dragones.", portada: "minecraft1.png"},
    {id: 12, nombre: "Terraria", categoria: "aventura", empresa: "Re-Logic", bajada: "Si Minecraft es un mundo abierto en 3D donde todo es construcción, Terraria es su contraparte 2D llena de acción, magia, jefes y aventuras épicas. Al principio estás solo, con un pico y un hacha.", portada: "terraria5.webp"},
    {id: 13, nombre: "The Last of Us", categoria: "aventura", empresa: "Naughty Dog", bajada: "Hay juegos que se juegan... y hay otros que se sienten. The Last of Us es de esos. Ambientado en un mundo post-apocalíptico donde una infección convirtió a la humanidad en criaturas salvajes.", portada: "thelastofus4.webp"},
    {id: 14, nombre: "The Elder Scrolls V: Skyrim", categoria: "aventura", empresa: "Bethesda Game Studios", bajada: "Skyrim es el juego que todos los fanáticos del rol alguna vez soñaron: un mundo gigantesco, lleno de montañas, dragones, magia, ruinas antiguas, ciudades vivas y decisiones que cambian todo.", portada: "skyrim2.webp"},
    {id: 15, nombre: "Tomb Raider", categoria: "aventura", empresa: "Crystal Dynamics", bajada: "Acá no hay la clásica Lara Croft con lentes de sol y duales automáticas. En Tomb Raider (2013) vemos el origen crudo y humano de la heroína, cuando aún no era la cazadora de tumbas.", portada: "tombraider3.webp"}
];

function mostrarJuegos(categoria) {
    const juegosFiltrados = juegos.filter(juego => juego.categoria === categoria);
    const container = document.getElementById('juegos-container');
    
    if (juegosFiltrados.length === 0) {
        container.innerHTML = '<div class="col-12"><h2 class="text-center text-danger mb-5">No se encontraron juegos para esta categoría</h2></div>';
        return;
    }
    
    container.innerHTML = juegosFiltrados.map(juego => `
        <div class="col-12 mb-4">
            <div class="card flex-row" style="background-color: rgb(79, 3, 122);">
                <img src="img/covers/${juego.portada}" 
                     class="card-img-left"
                     alt="${juego.nombre}" 
                     style="width: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column justify-content-between w-100">
                    <div>
                        <p class="fs-6 fw-bold text-light mb-1">${juego.empresa}</p>
                        <h3 class="card-title text-light">${juego.nombre}</h3>
                        <h5 class="text-light">${juego.bajada.substring(0, 150)}...</h5>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function mostrarTodos() {
    const container = document.getElementById('juegos-container');
    container.innerHTML = juegos.map(juego => `
        <div class="col-3">
            <div class="card mb-3">
                <img src="img/covers/${juego.portada}" class="card-img-top" alt="${juego.nombre}">
                <div class="card-body">
                    <p class="fs-6 fw-bold text-danger">${juego.empresa}</p>
                    <h5 class="card-title">${juego.nombre}</h5>
                </div>
            </div>
        </div>
    `).join('');
}