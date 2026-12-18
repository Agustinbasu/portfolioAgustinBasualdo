
const PROYECTOS = [
  {
    id: "infinita",
    tipo: "web",
    titulo: "Estética Infinita",
    categoria: "diseno-codigo",
    etiquetaCategoria: "Diseño + Código",
    resumen: "Landing minimalista responsive desarrollada para un centro de estética en Plátanos, con catálogo por especialista y contacto directo.",
    rol: "Diseño UI y desarrollo front-end completo (HTML, CSS y JS) desde la definición visual hasta el despliegue.",
    descripcion:
      "Proyecto real orientado a resolver la comunicación de un comercio local: ordenamiento de servicios y precios por profesional, preguntas frecuentes, ubicación y flujo directo a consulta por WhatsApp priorizando lectura ágil desde el celular.",
    destacados: [
      "Arquitectura mobile-first con paleta minimalista blanco, negro y crema.",
      "Relevamiento de contenidos reales junto al negocio y organización por especialista.",
      "Despliegue productivo y optimización de lectura para dispositivos móviles."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    imagen: "assets/infinita.png",
    liveUrl: "https://esteticainfinita.github.io/platanos/",
    repoUrl: ""
  },
  {
    id: "crecerjuntos",
    tipo: "web",
    titulo: "Instituto Crecer Juntos",
    categoria: "diseno-codigo",
    etiquetaCategoria: "Diseño + Código",
    resumen: "Prototipo de web institucional responsive para un colegio de educación especial en Plátanos, Berazategui.",
    rol: "Diseño de interfaz (UI/UX) y desarrollo front-end completo.",
    descripcion:
      "Propuesta diseñada para comunicar propuesta educativa, espacios y canales de contacto con un tono claro, accesible y formal pensado para familias y autoridades escolares.",
    destacados: [
      "Diseño institucional limpio y adaptable a celular, tablet y escritorio.",
      "Estructuración clara de información institucional, galería fotográfica y medios de contacto.",
      "Código modular organizado en HTML, CSS y JavaScript listo para iterar o escalar."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "UI/UX", "Responsive"],
    imagen: "assets/crecerjuntos.png",
    liveUrl: "https://agustinbasu.github.io/crecerjuntos/",
    repoUrl: ""
  },
  {
    id: "connexus",
    tipo: "web",
    titulo: "Connexus",
    categoria: "diseno-codigo",
    etiquetaCategoria: "Diseño + Código",
    resumen: "Web responsive de presentación del proyecto multimedia Connexus, exhibido en la UNLP.",
    rol: "Diseño y programación completa del sitio web. En paralelo, en la instalación física participé en producción y visuales en TouchDesigner.",
    descripcion:
      "Sitio desarrollado en HTML, CSS y JavaScript para documentar el concepto, equipo y desarrollo de la obra grupal Connexus. TouchDesigner se utilizó aparte para las visuales de la instalación física, no dentro del código de la web.",
    destacados: [
      "Identidad visual oscura responsive coherente con la propuesta de la exhibición.",
      "Documentación estructurada del proceso, integrantes y piezas visuales.",
      "Coordinación en equipo integrando el frente web y la producción audiovisual en TouchDesigner."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    imagen: "assets/connexus.png",
    liveUrl: "https://somos-connexus.github.io/presentacion-connexus/",
    repoUrl: ""
  },
  {
    id: "lacosacine",
    tipo: "web",
    titulo: "La Cosa Cine",
    categoria: "frontend",
    etiquetaCategoria: "Solo Front-end",
    resumen: "Implementación front-end fiel al rediseño de un portal de noticias de cine de La Plata.",
    rol: "Solo maquetado e implementación front-end a partir de un diseño ya definido (el diseño visual original no fue realizado por mí).",
    descripcion:
      "Ejercicio clave de trabajo similar al flujo en agencia o equipo de producto: interpretar un diseño externo y pasarlo a código HTML, CSS y JavaScript respetando jerarquía editorial, grillas y navegación.",
    destacados: [
      "Traducción prolija de una propuesta visual externa a código funcional.",
      "Maquetado basado en grillas para lectura ágil de artículos y novedades.",
      "Publicación funcional mediante GitHub Pages."
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    imagen: "assets/lacosacine.png",
    liveUrl: "https://agustinbasu.github.io/lacosacine/",
    repoUrl: ""
  },
  {
    id: "pandora",
    tipo: "interactivo",
    titulo: "Las Memorias de Pandora",
    categoria: "interactivo",
    etiquetaCategoria: "TouchDesigner + Python",
    resumen: "Instalación interactiva grupal con mapping sobre una vasija y cuatro relieves activados mediante botones físicos.",
    rol: "Programación lógica en TouchDesigner (nodos Keyboard In) y script en Python ejecutado por CMD para mapear botones físicos a teclas.",
    descripcion:
      "Proyecto grupal de Lenguaje de los Nuevos Medios (2026) — Facultad de Artes, UNLP. Mi aporte técnico conectó la interfaz física con el sistema audiovisual: ejecuté un script en Python desde CMD para reasignar cada botón a una tecla y configuré nodos Keyboard In en TouchDesigner para controlar estados visuales, tiempos y audio en tiempo real.",
    destacados: [
      "Resolución de integración hardware-software con Python corrido por terminal (CMD).",
      "Lógica de estados y eventos en TouchDesigner mediante nodos Keyboard In.",
      "Coordinación técnica dentro de un equipo interdisciplinario bajo fecha de exhibición."
    ],
    tecnologias: ["TouchDesigner", "Python (CMD)", "Keyboard In", "Mapping"],
    imagen: "assets/pandora-portada.jpg",
    youtubeId: "Yz6ZLzZNE8g",
    galeria: [
      { src: "assets/pandora-touch.png", alt: "Red de nodos en TouchDesigner de Las Memorias de Pandora" },
      { src: "assets/pandora-interfaz.png", alt: "Interfaz física con los cuatro cuencos y botones" }
    ],
    liveUrl: "",
    repoUrl: ""
  }
];



const scrollProgress = document.getElementById("scrollProgress");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-link");
const typedWord = document.getElementById("typedWord");
const proyectosSection = document.getElementById("proyectos");
const filterBtns = document.querySelectorAll(".filter-btn");
const projectsGrid = document.getElementById("projectsGrid");
const extrasGrid = document.getElementById("extrasGrid");

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalMedia = document.getElementById("modalMedia");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalRole = document.getElementById("modalRole");
const modalDescription = document.getElementById("modalDescription");
const modalHighlights = document.getElementById("modalHighlights");
const modalTags = document.getElementById("modalTags");
const modalLinks = document.getElementById("modalLinks");

const copyEmailBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText");
const toast = document.getElementById("toast");
const currentYear = document.getElementById("currentYear");



function activarFallbackImagenes(contenedor = document) {
  const imagenes = contenedor.querySelectorAll("img[data-placeholder]");

  imagenes.forEach((img) => {
    const marcarComoFaltante = () => {
      const padre = img.parentElement;
      if (!padre || padre.classList.contains("img-missing")) return;

      padre.classList.add("img-missing");
      const aviso = document.createElement("div");
      aviso.className = "placeholder-label";
      aviso.innerHTML = `<strong>Imagen pendiente</strong>${img.dataset.placeholder}`;
      padre.appendChild(aviso);
    };

    img.addEventListener("error", marcarComoFaltante, { once: true });

    if (img.complete && img.naturalWidth === 0) {
      marcarComoFaltante();
    }
  });
}



window.addEventListener("scroll", () => {
  const scrollActual = window.scrollY;
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
  const porcentaje = alturaTotal > 0 ? (scrollActual / alturaTotal) * 100 : 0;
  scrollProgress.style.width = `${porcentaje}%`;
});



function cerrarMenuMovil() {
  navLinks.classList.remove("is-open");
  navToggle.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("no-scroll");
}

navToggle.addEventListener("click", () => {
  const estaAbierto = navLinks.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", estaAbierto);
  navToggle.setAttribute("aria-expanded", String(estaAbierto));
  document.body.classList.toggle("no-scroll", estaAbierto);
});

allNavLinks.forEach((link) => {
  link.addEventListener("click", cerrarMenuMovil);
});



const frasesHero = [
  "Desarrollo Front-end",
  "Diseño UI/UX",
  "Maquetado Web",
  "Diseño Multimedial"
];

const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefiereMenosMovimiento) {
  let indiceFrase = 0;
  let indiceLetra = frasesHero[0].length;
  let borrando = true;

  function animarTipeo() {
    const fraseActual = frasesHero[indiceFrase];

    if (borrando) {
      indiceLetra--;
      typedWord.textContent = fraseActual.slice(0, indiceLetra);
      if (indiceLetra === 0) {
        borrando = false;
        indiceFrase = (indiceFrase + 1) % frasesHero.length;
      }
    } else {
      indiceLetra++;
      typedWord.textContent = fraseActual.slice(0, indiceLetra);
      if (indiceLetra === fraseActual.length) {
        borrando = true;
        setTimeout(animarTipeo, 1800);
        return;
      }
    }

    setTimeout(animarTipeo, borrando ? 45 : 75);
  }

  setTimeout(animarTipeo, 1600);
}



function crearTarjetaHTML(proyecto, claseExtra = "") {
  return `
    <article class="card project-card ${claseExtra}">
      <div class="project-thumb">
        <img
          src="${proyecto.imagen}"
          alt="Captura del proyecto ${proyecto.titulo}"
          data-placeholder="${proyecto.imagen}"
          loading="lazy"
        />
        <span class="project-badge">${proyecto.etiquetaCategoria}</span>
      </div>

      <div class="project-body">
        <h3>${proyecto.titulo}</h3>
        <p>${proyecto.resumen}</p>

        <div class="project-tags">
          ${proyecto.tecnologias
            .map((tech) => `<span class="project-tag">${tech}</span>`)
            .join("")}
        </div>

        <div class="project-footer">
          <button
            type="button"
            class="project-detail-btn"
            data-open-project="${proyecto.id}"
          >
            Ver detalles →
          </button>
          ${
            proyecto.liveUrl
              ? `<a href="${proyecto.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-live-link">Ver web ↗</a>`
              : `<span class="project-live-link">Video + demo</span>`
          }
        </div>
      </div>
    </article>
  `;
}

function renderizarProyectos(filtro = "todos") {
  const soloWebs = PROYECTOS.filter((proyecto) => proyecto.tipo === "web");
  const filtrados =
    filtro === "todos"
      ? soloWebs
      : soloWebs.filter((proyecto) => proyecto.categoria === filtro);

  projectsGrid.innerHTML = filtrados
    .map((proyecto) => crearTarjetaHTML(proyecto))
    .join("");

  activarFallbackImagenes(projectsGrid);
}

function renderizarExtras() {
  if (!extrasGrid) return;
  const interactivos = PROYECTOS.filter((proyecto) => proyecto.tipo === "interactivo");
  extrasGrid.innerHTML = interactivos
    .map((proyecto) => crearTarjetaHTML(proyecto, "extra-card"))
    .join("");

  activarFallbackImagenes(extrasGrid);
}

renderizarProyectos("todos");
renderizarExtras();

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarProyectos(btn.dataset.filter);
  });
});

proyectosSection.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-open-project]");
  if (!boton) return;

  const idBuscado = boton.dataset.openProject;
  const proyectoEncontrado = PROYECTOS.find((p) => p.id === idBuscado);
  if (proyectoEncontrado) {
    abrirModal(proyectoEncontrado);
  }
});



function abrirModal(proyecto) {
  modalCategory.textContent = proyecto.etiquetaCategoria;
  modalTitle.textContent = proyecto.titulo;
  modalRole.textContent = proyecto.rol;
  modalDescription.textContent = proyecto.descripcion;

  modalHighlights.innerHTML = proyecto.destacados
    .map((item) => `<li>${item}</li>`)
    .join("");

  modalTags.innerHTML = proyecto.tecnologias
    .map((tech) => `<span class="project-tag">${tech}</span>`)
    .join("");

  const botones = [];
  if (proyecto.liveUrl) {
    botones.push(
      `<a href="${proyecto.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Ver sitio en vivo ↗</a>`
    );
  }
  if (proyecto.repoUrl) {
    botones.push(
      `<a href="${proyecto.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Ver código en GitHub ↗</a>`
    );
  }
  modalLinks.innerHTML = botones.join("");

  const tieneVideoReal = proyecto.youtubeId && proyecto.youtubeId !== "TU_ID_DE_YOUTUBE";

  let mediaHTML = "";
  if (tieneVideoReal) {
    mediaHTML = `
      <div class="modal-media-frame">
        <iframe
          src="https://www.youtube.com/embed/${proyecto.youtubeId}?rel=0"
          title="Video de ${proyecto.titulo}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    `;
  } else {
    mediaHTML = `
      <div class="modal-media-frame">
        <img
          src="${proyecto.imagen}"
          alt="Vista de ${proyecto.titulo}"
          data-placeholder="${proyecto.imagen}"
        />
      </div>
      ${
        proyecto.youtubeId === "TU_ID_DE_YOUTUBE"
          ? `<div class="modal-video-note">Tip: cuando subas el video a YouTube, pegá su ID donde dice "TU_ID_DE_YOUTUBE" en main.js y aparece el reproductor acá.</div>`
          : ""
      }
    `;
  }

  if (proyecto.galeria && proyecto.galeria.length > 0) {
    mediaHTML += `
      <div class="modal-gallery">
        ${proyecto.galeria
          .map(
            (foto) => `
            <div class="modal-gallery-item">
              <img src="${foto.src}" alt="${foto.alt}" data-placeholder="${foto.src}" />
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  modalMedia.innerHTML = mediaHTML;
  activarFallbackImagenes(modalMedia);

  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function cerrarModal() {
  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  modalMedia.innerHTML = "";
}

modalClose.addEventListener("click", cerrarModal);

projectModal.addEventListener("click", (evento) => {
  if (evento.target === projectModal) {
    cerrarModal();
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    if (projectModal.classList.contains("is-open")) cerrarModal();
    if (navLinks.classList.contains("is-open")) cerrarMenuMovil();
  }
});



let temporizadorToast;

function mostrarToast(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add("is-visible");

  clearTimeout(temporizadorToast);
  temporizadorToast = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

copyEmailBtn.addEventListener("click", async () => {
  const correo = emailText.textContent.trim();
  try {
    await navigator.clipboard.writeText(correo);
    mostrarToast("Email copiado al portapapeles");
  } catch {
    mostrarToast("Abrí con Live Server o copiá el email manualmente");
  }
});



const observadorReveal = new IntersectionObserver(
  (entradas, observador) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => observadorReveal.observe(el));

const secciones = document.querySelectorAll("section[id]");

const observadorSecciones = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;

      const idActual = entrada.target.getAttribute("id");
      allNavLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${idActual}`);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

secciones.forEach((seccion) => observadorSecciones.observe(seccion));



currentYear.textContent = new Date().getFullYear();
activarFallbackImagenes(document);
