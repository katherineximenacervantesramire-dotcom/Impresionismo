// =========================================================
// IMPRESIONISMO — LANDING PAGE
// script.js
// =========================================================


// =========================================================
// 1. DATOS DE LAS OBRAS (50 OBRAS · 10 POR ARTISTA)
// =========================================================

const obras = [

    // ---------- CLAUDE MONET ----------
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-01.jpg", nombre: "Impresión, sol naciente", anio: "1872", descripcion: "La obra que dio nombre al movimiento. Un amanecer en el puerto de Le Havre disuelto en pinceladas rápidas de luz y color." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-02.jpg", nombre: "La Grenouillère", anio: "1869", descripcion: "Escena de ocio junto al Sena pintada al aire libre, con reflejos fragmentados del agua en pinceladas cortas." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-03.jpg", nombre: "Mujer con sombrilla", anio: "1875", descripcion: "Retrato al aire libre donde el viento, la luz y las nubes envuelven a la figura en un instante fugaz." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-04.jpg", nombre: "Los nenúfares", anio: "1906", descripcion: "Serie pintada en su jardín de Giverny, donde el agua y las flores se convierten en pura vibración de color." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-05.jpg", nombre: "La catedral de Ruán", anio: "1894", descripcion: "Parte de una serie que estudia cómo la misma fachada cambia de apariencia según la hora y la luz del día." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-06.jpg", nombre: "Amapolas", anio: "1873", descripcion: "Un campo cerca de Argenteuil salpicado de rojo, representado con manchas de color más que con contornos definidos." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-07.jpg", nombre: "El puente japonés", anio: "1899", descripcion: "Vista del estanque de Giverny donde la estructura y la vegetación se funden en un mismo tejido de color." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-08.jpg", nombre: "Mujeres en el jardín", anio: "1866", descripcion: "Obra temprana pintada casi por completo al aire libre, con la luz filtrándose entre los árboles sobre los vestidos." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-09.jpg", nombre: "La estación Saint-Lazare", anio: "1877", descripcion: "El vapor de las locomotoras se trata como un fenómeno atmosférico, mostrando el interés impresionista por la vida moderna." },
    { artista: "monet", autor: "Claude Monet", imagen: "img/obras/monet-10.jpg", nombre: "Almiares", anio: "1891", descripcion: "Serie de pinturas del mismo motivo en distintas estaciones y momentos del día, estudio puro de la luz cambiante." },

    // ---------- PIERRE-AUGUSTE RENOIR ----------
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-01.jpg", nombre: "Baile en el Moulin de la Galette", anio: "1876", descripcion: "Una tarde de baile parisina donde la luz del sol se filtra entre las hojas y salpica a los bailarines." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-02.jpg", nombre: "El almuerzo de los remeros", anio: "1881", descripcion: "Un grupo de amigos comparte una comida junto al río, retratado con calidez y espontaneidad." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-03.jpg", nombre: "La Grenouillère", anio: "1869", descripcion: "Pintada junto a Monet en el mismo lugar, muestra el interés compartido por capturar el instante y el reflejo del agua." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-04.jpg", nombre: "Madame Charpentier y sus hijas", anio: "1878", descripcion: "Retrato familiar de gran formato con tonos suaves y una atmósfera doméstica llena de luz." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-05.jpg", nombre: "Muchachas al piano", anio: "1892", descripcion: "Escena íntima de la vida burguesa, con colores cálidos y una pincelada más suave que en sus primeras obras." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-06.jpg", nombre: "Los paraguas", anio: "1886", descripcion: "Escena callejera que combina un estilo más suelto con figuras de contorno más definido, reflejo de su transición estilística." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-07.jpg", nombre: "El palco", anio: "1874", descripcion: "Una pareja en un palco de teatro, obra que explora la moda, la mirada y la vida social parisina." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-08.jpg", nombre: "Bañista en la Seine", anio: "1869", descripcion: "Estudio de figura al aire libre donde el agua y la piel comparten los mismos reflejos de luz." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-09.jpg", nombre: "Dos hermanas (En la terraza)", anio: "1881", descripcion: "Retrato al aire libre con un fondo de paisaje difuminado y colores vivos característicos del artista." },
    { artista: "renoir", autor: "Pierre-Auguste Renoir", imagen: "img/obras/renoir-10.jpg", nombre: "Las grandes bañistas", anio: "1887", descripcion: "Obra tardía que combina el interés impresionista por la luz con un dibujo más clásico de la figura humana." },

    // ---------- EDGAR DEGAS ----------
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-01.jpg", nombre: "La clase de danza", anio: "1874", descripcion: "Bailarinas ensayando bajo la mirada de su maestro, con un encuadre inusual inspirado en la fotografía." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-02.jpg", nombre: "El ajenjo", anio: "1876", descripcion: "Escena de café que retrata la soledad urbana moderna con una composición asimétrica y cortada." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-03.jpg", nombre: "Ensayo de ballet", anio: "1874", descripcion: "Vista desde un ángulo elevado que convierte el salón de ensayo en un estudio de líneas y movimiento." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-04.jpg", nombre: "Jinetes antes de la carrera", anio: "1866", descripcion: "El mundo hípico visto como estudio de movimiento y tensión, un tema recurrente en su obra." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-05.jpg", nombre: "Bailarina haciendo reverencia", anio: "1878", descripcion: "Estudio del cuerpo en movimiento capturado como si fuera un instante fotográfico robado." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-06.jpg", nombre: "La tina", anio: "1886", descripcion: "Una mujer en su aseo diario, observada desde un punto de vista íntimo y poco convencional." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-07.jpg", nombre: "Orquesta de la ópera", anio: "1870", descripcion: "Los músicos en primer plano y las bailarinas al fondo, con un encuadre que rompe la composición tradicional." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-08.jpg", nombre: "Mujer planchando", anio: "1873", descripcion: "Retrato del trabajo cotidiano de las lavanderas parisinas, con una paleta terrosa y gesto cansado." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-09.jpg", nombre: "Pequeña bailarina de catorce años", anio: "1881", descripcion: "Estudio pictórico ligado a su célebre escultura, reflejo de su obsesión por el ballet y el realismo del gesto." },
    { artista: "degas", autor: "Edgar Degas", imagen: "img/obras/degas-10.jpg", nombre: "Cantante con guante", anio: "1878", descripcion: "Escena de café-concierto iluminada de forma artificial, tema poco habitual entre los impresionistas." },

    // ---------- BERTHE MORISOT ----------
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-01.jpg", nombre: "La cuna", anio: "1872", descripcion: "Retrato íntimo de la maternidad, con una pincelada ligera y una luz suave y envolvente." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-02.jpg", nombre: "El día de verano", anio: "1879", descripcion: "Dos mujeres en un paseo en bote, escena de ocio resuelta con pinceladas sueltas y colores frescos." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-03.jpg", nombre: "Mujer con abanico", anio: "1876", descripcion: "Retrato femenino elegante donde la tela y la luz se disuelven en pinceladas vibrantes." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-04.jpg", nombre: "Vista de París desde el Trocadero", anio: "1872", descripcion: "Paisaje urbano visto a distancia, con figuras en primer plano que dan escala a la ciudad en expansión." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-05.jpg", nombre: "La psique", anio: "1876", descripcion: "Una mujer se mira al espejo en una escena doméstica resuelta con una pincelada rápida y transparente." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-06.jpg", nombre: "En el jardín en Bougival", anio: "1884", descripcion: "Escena familiar al aire libre, con la vegetación y la luz tratadas como manchas de color." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-07.jpg", nombre: "Retrato de una joven", anio: "1885", descripcion: "Estudio de rostro y luz donde el fondo se disuelve para dar protagonismo a la expresión del modelo." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-08.jpg", nombre: "El sofá rosa", anio: "1870", descripcion: "Escena de interior que muestra su interés por los espacios domésticos femeninos y la luz tamizada." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-09.jpg", nombre: "Muchacha con muñeca", anio: "1884", descripcion: "Retrato infantil resuelto con pinceladas cortas que transmiten espontaneidad y ternura." },
    { artista: "morisot", autor: "Berthe Morisot", imagen: "img/obras/morisot-10.jpg", nombre: "El chalet de Petit-Genevilliers", anio: "1875", descripcion: "Paisaje rural pintado con rapidez, capturando la luminosidad de un día despejado." },

    // ---------- CAMILLE PISSARRO ----------
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-01.jpg", nombre: "Boulevard Montmartre, efecto de noche", anio: "1897", descripcion: "Vista nocturna de una avenida parisina, con las luces artificiales disueltas en manchas de color." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-02.jpg", nombre: "Cosecha en Montfoucault", anio: "1876", descripcion: "Escena rural que retrata el trabajo campesino bajo una luz cálida y natural." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-03.jpg", nombre: "La carretera de Versalles en Louveciennes", anio: "1870", descripcion: "Paisaje de camino rural con árboles y cielo tratados con pinceladas cortas y sueltas." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-04.jpg", nombre: "Paisaje en Pontoise", anio: "1877", descripcion: "Estudio del campo francés donde la estructura de los campos se transforma en trama de color." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-05.jpg", nombre: "La feria en Dieppe", anio: "1901", descripcion: "Escena bulliciosa de mercado, con una multitud disuelta en pequeñas pinceladas de color." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-06.jpg", nombre: "Entrada al pueblo de Voisins", anio: "1872", descripcion: "Vista de un pueblo francés que combina arquitectura sencilla con una atmósfera luminosa." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-07.jpg", nombre: "El jardín de las Tullerías", anio: "1900", descripcion: "Vista elevada de un parque parisino, mostrando su interés tardío por los paisajes urbanos." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-08.jpg", nombre: "Mujer campesina", anio: "1880", descripcion: "Retrato de una trabajadora rural, tema constante en la obra de Pissarro." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-09.jpg", nombre: "El río Oise cerca de Pontoise", anio: "1873", descripcion: "Paisaje fluvial resuelto con una paleta suave y reflejos fragmentados en el agua." },
    { artista: "pissarro", autor: "Camille Pissarro", imagen: "img/obras/pissarro-10.jpg", nombre: "Plaza del Teatro Francés, efecto de lluvia", anio: "1898", descripcion: "Vista urbana bajo la lluvia, donde el asfalto mojado refleja la luz y el movimiento de la ciudad." }

];


// =========================================================
// 2. ANIMACIONES AL HACER SCROLL (se define primero para
//    que esté disponible antes de renderizar las obras)
// =========================================================

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);

function observarNuevosElementos() {

    const elementos = document.querySelectorAll(
        '.section, .characteristic-card, .artist-card, .timeline-item, .influence-card'
    );

    elementos.forEach((elemento) => {
        if (!elemento.classList.contains('visible')) {
            observer.observe(elemento);
        }
    });

}

observarNuevosElementos();


// =========================================================
// 3. RENDERIZADO DE LAS OBRAS EN EL DOM
// =========================================================

const worksGrid = document.getElementById('works-grid');

function renderizarObras(lista) {

    if (!worksGrid) return;

    worksGrid.innerHTML = '';

    lista.forEach((obra) => {

        const card = document.createElement('article');
        card.className = 'work-card';
        card.setAttribute('data-artist', obra.artista);

        card.innerHTML = `
            <div class="work-image">
                <img src="${obra.imagen}" alt="${obra.nombre}, de ${obra.autor}" loading="lazy">
            </div>
            <div class="work-info">
                <h3>${obra.nombre}</h3>
                <p class="work-author">${obra.autor.toUpperCase()}</p>
                <p class="work-year">${obra.anio}</p>
                <p class="work-description">${obra.descripcion}</p>
            </div>
        `;

        worksGrid.appendChild(card);

    });

}

renderizarObras(obras);


// =========================================================
// 4. FILTRO DE OBRAS POR ARTISTA
// =========================================================

const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach((btn) => {

    btn.addEventListener('click', () => {

        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filtro = btn.getAttribute('data-filter');

        if (filtro === 'todos') {
            renderizarObras(obras);
        } else {
            renderizarObras(obras.filter((o) => o.artista === filtro));
        }

    });

});


// =========================================================
// 5. MENÚ MÓVIL / TABLET
// =========================================================

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

}


// =========================================================
// 6. CAMBIO DE FONDO DEL NAVBAR AL HACER SCROLL
// =========================================================

const navbar = document.querySelector('.navbar');

if (navbar) {

    window.addEventListener('scroll', () => {

        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,.08)';
        } else {
            navbar.style.boxShadow = 'none';
        }

    });

}
