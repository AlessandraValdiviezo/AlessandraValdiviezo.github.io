/* =====================================================
   1. CONFIGURACIÓN: tus enlaces
   Deja "" en lo que todavía no tengas: el botón se oculta.
   ===================================================== */
const CONFIG = {
  correo: "",   // Ejemplo: "tunombre@correo.com"
  linkedin: "https://www.linkedin.com/in/allessandra-alban-valdiviezo-8bab30170/",
  github: ""    // Ejemplo: "https://github.com/tu-usuario"
};

/* =====================================================
   2. PROYECTOS: imagen, enlace y etiquetas
   - id: debe coincidir con proyectos.es.items y proyectos.en.items
   - imagen: "" usa un dibujo de ejemplo; o escribe "mi-imagen.jpg"
   - motivo: dibujo de ejemplo (dispersion, mapa, barras, serie, red, curva)
   - enlace: "" muestra "Enlace próximamente"
   - borrador: true muestra la etiqueta de borrador; ponlo en false al revisarlo
   ===================================================== */
const PROYECTOS = [
  { id: "calor",    imagen: "", motivo: "mapa",       enlace: "", borrador: true, etiquetas: ["Landsat"] },
  { id: "urbano",   imagen: "", motivo: "red",        enlace: "", borrador: true, etiquetas: ["Google Earth Engine", "Python"] },
  { id: "endes",    imagen: "", motivo: "barras",     enlace: "", borrador: true, etiquetas: ["ENDES 2025"] },
  { id: "gasto",    imagen: "", motivo: "serie",      enlace: "", borrador: true, etiquetas: ["R", "MEF Consulta Amigable"] },
  { id: "recall",   imagen: "", motivo: "curva",      enlace: "", borrador: true, etiquetas: ["Web app"] },
  { id: "nuevo",    imagen: "", motivo: "dispersion", enlace: "", borrador: true, etiquetas: [] }
];

/* =====================================================
   3. TRADUCCIONES: todos los textos, ordenados por sección.
   Edita siempre las dos versiones (es y en).
   En las listas, mantén el mismo orden en ambos idiomas.
   ===================================================== */
const TRADUCCIONES = {
  meta: {
    es: { titulo: "Allessandra Alban Valdiviezo | Economista", descripcion: "Portafolio de Allessandra Alban Valdiviezo: economía, investigación cuantitativa y datos." },
    en: { titulo: "Allessandra Alban Valdiviezo | Economist", descripcion: "Portfolio of Allessandra Alban Valdiviezo: economics, quantitative research and data." }
  },

  nav: {
    es: { saltar: "Saltar al contenido", etiqueta: "Principal", inicio: "Inicio", sobre: "Sobre mí", habilidades: "Habilidades", proyectos: "Proyectos", experiencia: "Trayectoria", contacto: "Contacto", cambiarIdioma: "ES / EN: cambiar a inglés", abrirMenu: "Abrir menú", cerrarMenu: "Cerrar menú" },
    en: { saltar: "Skip to content", etiqueta: "Main", inicio: "Home", sobre: "About", habilidades: "Skills", proyectos: "Projects", experiencia: "Background", contacto: "Contact", cambiarIdioma: "ES / EN: switch to Spanish", abrirMenu: "Open menu", cerrarMenu: "Close menu" }
  },

  inicio: {
    es: { sobretitulo: "Economista · Investigación cuantitativa", frase: "Economista de la PUCP con interés en políticas públicas, sostenibilidad y uso de datos.", boton: "Ver mis proyectos" },
    en: { sobretitulo: "Economist · Quantitative research", frase: "PUCP economist interested in public policy, sustainability and the use of data.", boton: "View my projects" }
  },

  sobre: {
    es: {
      titulo: "Sobre mí",
      altFoto: "Espacio reservado para la foto de Allessandra",
      parrafo1: "Mi formación es en Economía, en la Pontificia Universidad Católica del Perú (PUCP). Me interesan las políticas públicas, la sostenibilidad, la econometría y el análisis de datos.",
      parrafo2: "Trabajo en investigación cuantitativa y uso Stata, R, Python y Google Earth Engine para pasar de los datos a evidencia útil para tomar decisiones."
    },
    en: {
      titulo: "About me",
      altFoto: "Placeholder for Allessandra's photo",
      parrafo1: "My background is in Economics, from the Pontificia Universidad Católica del Perú (PUCP). I am interested in public policy, sustainability, econometrics and data analysis.",
      parrafo2: "I work in quantitative research and use Stata, R, Python and Google Earth Engine to turn data into useful evidence for decision-making."
    }
  },

  habilidades: {
    es: {
      titulo: "Habilidades y herramientas",
      grupos: [
        { nombre: "Programación y análisis", items: ["Stata", "R", "Python", "SQL (básico)"] },
        { nombre: "Datos espaciales y visualización", items: ["Google Earth Engine", "Looker Studio"] },
        { nombre: "Métodos", items: ["Econometría", "Diseño muestral y ponderadores", "Limpieza de datos", "Programación de cuestionarios"] },
        { nombre: "Idiomas", items: ["Español", "Inglés B2 (Cambridge FCE)"] }
      ]
    },
    en: {
      titulo: "Skills and tools",
      grupos: [
        { nombre: "Programming and analysis", items: ["Stata", "R", "Python", "SQL (basic)"] },
        { nombre: "Spatial data and visualization", items: ["Google Earth Engine", "Looker Studio"] },
        { nombre: "Methods", items: ["Econometrics", "Sampling design and weights", "Data cleaning", "Questionnaire programming"] },
        { nombre: "Languages", items: ["Spanish", "English B2 (Cambridge FCE)"] }
      ]
    }
  },

  proyectos: {
    es: {
      titulo: "Proyectos",
      intro: "Una selección de temas en los que combino economía, datos y análisis espacial.",
      borrador: "Borrador de ejemplo",
      ver: "Ver proyecto",
      pendiente: "Enlace próximamente",
      items: {
        calor:  { titulo: "Islas de calor y salud infantil", descripcion: "Tesis: impacto de las islas de calor sobre las enfermedades diarreicas agudas (EDA) en niños.", alt: "Ilustración de curvas de nivel" },
        urbano: { titulo: "Expansión urbana en Lima y Arequipa", descripcion: "Análisis geoespacial de la expansión urbana con datos satelitales de cobertura del suelo.", alt: "Ilustración de una red de puntos conectados" },
        endes:  { titulo: "Uso de anticonceptivos modernos", descripcion: "En desarrollo: factores asociados a su uso en mujeres peruanas que no desean más hijos.", alt: "Ilustración de un gráfico de barras" },
        gasto:  { titulo: "Análisis territorial del gasto público", descripcion: "Proyecto universitario sobre gasto público, con mapas elaborados en R.", alt: "Ilustración de una serie de tiempo" },
        recall: { titulo: "RecallPro", descripcion: "Aplicación web personal de repetición espaciada para estudiar.", alt: "Ilustración de una curva" },
        nuevo:  { titulo: "Título de tu próximo proyecto", descripcion: "Describe la pregunta, los datos, el método y el resultado principal.", alt: "Ilustración de un diagrama de dispersión" }
      }
    },
    en: {
      titulo: "Projects",
      intro: "A selection of topics where I combine economics, data and spatial analysis.",
      borrador: "Sample draft",
      ver: "View project",
      pendiente: "Link coming soon",
      items: {
        calor:  { titulo: "Heat islands and child health", descripcion: "Thesis: impact of heat islands on acute diarrheal disease in children.", alt: "Illustration of contour lines" },
        urbano: { titulo: "Urban expansion in Lima and Arequipa", descripcion: "Geospatial analysis of urban expansion using satellite land-cover data.", alt: "Illustration of a network of connected points" },
        endes:  { titulo: "Use of modern contraceptives", descripcion: "In progress: factors associated with their use among Peruvian women who want no more children.", alt: "Illustration of a bar chart" },
        gasto:  { titulo: "Territorial analysis of public spending", descripcion: "University project on public spending, with maps made in R.", alt: "Illustration of a time series" },
        recall: { titulo: "RecallPro", descripcion: "Personal spaced-repetition web app for studying.", alt: "Illustration of a curve" },
        nuevo:  { titulo: "Title of your next project", descripcion: "Describe the question, data, method and main result.", alt: "Illustration of a scatter plot" }
      }
    }
  },

  experiencia: {
    es: {
      titulo: "Experiencia y formación",
      items: [
        { fecha: "Septiembre 2026 – actualidad", cargo: "Practicante de Investigación Cuantitativa", lugar: "Equilibrium", detalle: "Programación de cuestionarios, calidad y limpieza de datos, tableros y análisis de impacto." },
        { fecha: "Septiembre 2025 – agosto 2026", cargo: "Practicante, Departamento de Políticas Sociales y Regionales", lugar: "Banco Central de Reserva del Perú (BCRP)", detalle: "Procesamiento de microdatos de encuestas de hogares con Stata y Python." },
        { fecha: "Agosto 2025 – actualidad", cargo: "Investigadora voluntaria", lugar: "Revista Economica Perú (organización estudiantil)", detalle: "Investigación sobre el uso de métodos anticonceptivos modernos con la ENDES." },
        { fecha: "Egreso previsto: diciembre 2026", cargo: "Economía", lugar: "Pontificia Universidad Católica del Perú (PUCP)", detalle: "Quinto Superior." }
      ]
    },
    en: {
      titulo: "Experience and education",
      items: [
        { fecha: "September 2026 – present", cargo: "Quantitative Research Intern", lugar: "Equilibrium", detalle: "Questionnaire programming, data quality and cleaning, dashboards and impact analysis." },
        { fecha: "September 2025 – August 2026", cargo: "Intern, Social and Regional Policies Department", lugar: "Central Reserve Bank of Peru (BCRP)", detalle: "Processing of household survey microdata with Stata and Python." },
        { fecha: "August 2025 – present", cargo: "Volunteer Researcher", lugar: "Revista Economica Perú (student organization)", detalle: "Research on the use of modern contraceptive methods with ENDES data." },
        { fecha: "Expected completion: December 2026", cargo: "Economics", lugar: "Pontificia Universidad Católica del Perú (PUCP)", detalle: "Top fifth of the class." }
      ]
    }
  },

  contacto: {
    es: {
      titulo: "Contacto", intro: "¿Quieres conversar sobre investigación, datos o políticas públicas? Escríbeme.",
      correoRed: "Correo", nombre: "Nombre", correo: "Correo electrónico", mensaje: "Mensaje",
      enviar: "Preparar correo", nota: "Al continuar se abrirá tu aplicación de correo con el mensaje listo para enviar.",
      errorNombre: "Escribe tu nombre (al menos 2 caracteres).",
      errorCorreo: "Escribe un correo válido, como nombre@dominio.com.",
      errorMensaje: "Escribe un mensaje de al menos 10 caracteres.",
      exito: "Se solicitó abrir tu aplicación de correo. El mensaje se envía recién cuando lo confirmes allí.",
      sinCorreo: "El formulario aún no está activo. Contáctame por mis redes.",
      asunto: "Contacto desde el portafolio"
    },
    en: {
      titulo: "Contact", intro: "Would you like to talk about research, data or public policy? Get in touch.",
      correoRed: "Email", nombre: "Name", correo: "Email address", mensaje: "Message",
      enviar: "Prepare email", nota: "Your email app will open with the message ready to send.",
      errorNombre: "Enter your name (at least 2 characters).",
      errorCorreo: "Enter a valid email, such as name@domain.com.",
      errorMensaje: "Write a message of at least 10 characters.",
      exito: "Your email app was asked to open. The message is only sent once you confirm it there.",
      sinCorreo: "The form is not active yet. Please reach me through my social links.",
      asunto: "Contact from portfolio"
    }
  },

  footer: {
    es: { derechos: "Todos los derechos reservados.", subir: "Volver arriba" },
    en: { derechos: "All rights reserved.", subir: "Back to top" }
  }
};

/* =====================================================
   4. IDIOMA
   ===================================================== */
const CLAVE_IDIOMA = "portafolio-idioma";

// Lee el idioma guardado; si no se puede, usa español
function leerIdioma() {
  try {
    return localStorage.getItem(CLAVE_IDIOMA) === "en" ? "en" : "es";
  } catch (e) {
    return "es";
  }
}

function guardarIdioma(idioma) {
  try {
    localStorage.setItem(CLAVE_IDIOMA, idioma);
  } catch (e) {
    // Algunos navegadores bloquean el almacenamiento: la página sigue funcionando
  }
}

let idiomaActual = leerIdioma();

// Convierte "inicio.frase" en el texto del idioma actual
function t(ruta) {
  const [seccion, clave] = ruta.split(".");
  return TRADUCCIONES[seccion][idiomaActual][clave];
}

// Crea un elemento HTML con clase y texto (textContent es seguro)
function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function crearChips(lista) {
  const ul = crear("ul", "chips");
  lista.forEach(item => ul.appendChild(crear("li", "", item)));
  return ul;
}

/* =====================================================
   5. DIBUJOS DE EJEMPLO para las tarjetas
   ===================================================== */
function dibujo(motivo) {
  const formas = {
    dispersion: '<path d="M60 310L580 60" stroke="#6E3EA8" stroke-width="6"/><g fill="#8A60B8"><circle cx="110" cy="270" r="12"/><circle cx="190" cy="270" r="12"/><circle cx="250" cy="190" r="12"/><circle cx="330" cy="215" r="12"/><circle cx="390" cy="130" r="12"/><circle cx="470" cy="145" r="12"/><circle cx="530" cy="70" r="12"/></g>',
    mapa: '<g fill="none" stroke="#8A60B8" stroke-width="5"><ellipse cx="320" cy="180" rx="240" ry="140"/><ellipse cx="335" cy="175" rx="165" ry="95"/><ellipse cx="350" cy="170" rx="95" ry="55"/></g><ellipse cx="360" cy="167" rx="42" ry="26" fill="#E06CDA"/>',
    barras: '<g fill="#8A60B8"><rect x="90" y="220" width="70" height="90" rx="8"/><rect x="190" y="160" width="70" height="150" rx="8"/><rect x="290" y="60" width="70" height="250" rx="8"/><rect x="390" y="120" width="70" height="190" rx="8"/><rect x="490" y="200" width="70" height="110" rx="8"/></g>',
    serie: '<path d="M50 280L130 220L200 245L290 150L360 185L450 90L520 130L590 60" fill="none" stroke="#6E3EA8" stroke-width="8" stroke-linejoin="round"/>',
    red: '<path d="M100 250L220 100L330 210L460 80L560 240L330 210L100 250M220 100L460 80" fill="none" stroke="#8A60B8" stroke-width="5"/><g fill="#6E3EA8"><circle cx="100" cy="250" r="20"/><circle cx="220" cy="100" r="26"/><circle cx="330" cy="210" r="34"/><circle cx="460" cy="80" r="22"/><circle cx="560" cy="240" r="20"/></g>',
    curva: '<path d="M50 290C200 290 210 70 320 70S440 290 590 290" fill="#F4BEEF" stroke="#6E3EA8" stroke-width="7"/>'
  };
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="#E5DAF0"/>' + formas[motivo] + '</svg>';
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

/* =====================================================
   6. PINTAR LAS LISTAS (habilidades, proyectos, trayectoria)
   ===================================================== */
function pintarHabilidades() {
  const contenedor = document.getElementById("lista-habilidades");
  contenedor.replaceChildren(...t("habilidades.grupos").map(grupo => {
    const tarjeta = crear("article", "tarjeta");
    tarjeta.append(crear("h3", "", grupo.nombre), crearChips(grupo.items));
    return tarjeta;
  }));
}

function pintarProyectos() {
  const contenedor = document.getElementById("lista-proyectos");
  contenedor.replaceChildren(...PROYECTOS.map(proyecto => {
    const textos = t("proyectos.items")[proyecto.id];
    const tarjeta = crear("article", "tarjeta proyecto");

    const imagen = crear("img");
    imagen.src = proyecto.imagen || dibujo(proyecto.motivo);
    imagen.alt = textos.alt;
    imagen.width = 640;
    imagen.height = 360;
    imagen.loading = "lazy";

    const cuerpo = crear("div", "proyecto-cuerpo");
    if (proyecto.borrador) cuerpo.appendChild(crear("span", "distintivo", t("proyectos.borrador")));
    cuerpo.append(crear("h3", "", textos.titulo), crear("p", "", textos.descripcion));
    if (proyecto.etiquetas.length) cuerpo.appendChild(crearChips(proyecto.etiquetas));

    if (proyecto.enlace) {
      const enlace = crear("a", "proyecto-enlace", t("proyectos.ver"));
      enlace.href = proyecto.enlace;
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
      // Nombre accesible distinto para cada tarjeta
      enlace.setAttribute("aria-label", t("proyectos.ver") + ": " + textos.titulo);
      cuerpo.appendChild(enlace);
    } else {
      cuerpo.appendChild(crear("span", "proyecto-pendiente", t("proyectos.pendiente")));
    }

    tarjeta.append(imagen, cuerpo);
    return tarjeta;
  }));
}

function pintarExperiencia() {
  const lista = document.getElementById("lista-experiencia");
  lista.replaceChildren(...t("experiencia.items").map(item => {
    const li = crear("li");
    const tarjeta = crear("article", "tarjeta");
    tarjeta.append(
      crear("p", "fecha", item.fecha),
      crear("h3", "", item.cargo),
      crear("p", "lugar", item.lugar),
      crear("p", "", item.detalle)
    );
    li.appendChild(tarjeta);
    return li;
  }));
}

/* =====================================================
   7. CAMBIAR TODO EL TEXTO SIN RECARGAR
   ===================================================== */
function aplicarIdioma() {
  document.documentElement.lang = idiomaActual;

  // Texto visible
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  // Textos en atributos
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-content]").forEach(el => { el.setAttribute("content", t(el.dataset.i18nContent)); });

  // Resalta el idioma activo en el botón
  document.querySelectorAll("[data-idioma]").forEach(el => el.classList.toggle("activo", el.dataset.idioma === idiomaActual));

  pintarHabilidades();
  pintarProyectos();
  pintarExperiencia();
  actualizarEtiquetaMenu();
  actualizarMensajesFormulario();
}

document.getElementById("boton-idioma").addEventListener("click", () => {
  idiomaActual = idiomaActual === "es" ? "en" : "es";
  guardarIdioma(idiomaActual);
  aplicarIdioma();
});

/* =====================================================
   8. MENÚ HAMBURGUESA
   ===================================================== */
const hamburguesa = document.getElementById("hamburguesa");
const menu = document.getElementById("menu");

function menuAbierto() { return menu.classList.contains("abierto"); }

function actualizarEtiquetaMenu() {
  hamburguesa.setAttribute("aria-label", t(menuAbierto() ? "nav.cerrarMenu" : "nav.abrirMenu"));
}

function cambiarMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  hamburguesa.setAttribute("aria-expanded", String(abrir));
  actualizarEtiquetaMenu();
}

hamburguesa.addEventListener("click", () => cambiarMenu(!menuAbierto()));
// Se cierra al elegir una sección, al presionar Escape o al pasar a escritorio
menu.addEventListener("click", e => { if (e.target.closest("a")) cambiarMenu(false); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menuAbierto()) { cambiarMenu(false); hamburguesa.focus(); }
});
window.matchMedia("(min-width: 960px)").addEventListener("change", e => { if (e.matches) cambiarMenu(false); });

/* =====================================================
   9. ENLACES A REDES
   ===================================================== */
document.querySelectorAll("[data-red]").forEach(enlace => {
  const red = enlace.dataset.red;
  const valor = CONFIG[red];
  if (!valor) { enlace.parentElement.hidden = true; return; }
  enlace.href = red === "correo" ? "mailto:" + valor : valor;
});

/* =====================================================
   10. FORMULARIO CON VALIDACIÓN
   No hay servidor: se abre la aplicación de correo del visitante.
   ===================================================== */
const formulario = document.getElementById("formulario");
const estado = document.getElementById("estado-formulario");
let claveEstado = ""; // guarda qué mensaje se muestra, para traducirlo

// Cada regla devuelve true si el valor es válido
const REGLAS = {
  nombre:  { valida: v => v.length >= 2, error: "contacto.errorNombre" },
  correo:  { valida: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), error: "contacto.errorCorreo" },
  mensaje: { valida: v => v.length >= 10, error: "contacto.errorMensaje" }
};

function validarCampo(id) {
  const campo = document.getElementById(id);
  const valido = REGLAS[id].valida(campo.value.trim());
  campo.setAttribute("aria-invalid", String(!valido));
  document.getElementById("error-" + id).textContent = valido ? "" : t(REGLAS[id].error);
  return valido;
}

function actualizarMensajesFormulario() {
  Object.keys(REGLAS).forEach(id => {
    if (document.getElementById(id).getAttribute("aria-invalid") === "true") validarCampo(id);
  });
  estado.textContent = claveEstado ? t(claveEstado) : "";
}

Object.keys(REGLAS).forEach(id => {
  // Mientras la persona corrige, se revisa de nuevo
  document.getElementById(id).addEventListener("input", e => {
    claveEstado = "";
    estado.textContent = "";
    if (e.target.getAttribute("aria-invalid") === "true") validarCampo(id);
  });
});

formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  const invalidos = Object.keys(REGLAS).filter(id => !validarCampo(id));
  if (invalidos.length) {
    claveEstado = "";
    estado.textContent = "";
    document.getElementById(invalidos[0]).focus();
    return;
  }
  if (!CONFIG.correo) {
    claveEstado = "contacto.sinCorreo";
  } else {
    const datos = new FormData(formulario);
    const cuerpo = datos.get("mensaje").trim() + "\n\n" + datos.get("nombre").trim() + " (" + datos.get("correo").trim() + ")";
    window.location.href = "mailto:" + CONFIG.correo +
      "?subject=" + encodeURIComponent(t("contacto.asunto")) +
      "&body=" + encodeURIComponent(cuerpo);
    claveEstado = "contacto.exito";
  }
  estado.textContent = t(claveEstado);
});

/* =====================================================
   11. APARICIÓN SUAVE DE LAS SECCIONES
   ===================================================== */
const secciones = document.querySelectorAll(".revelar");
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducirMovimiento || !("IntersectionObserver" in window)) {
  secciones.forEach(s => s.classList.add("visible"));
} else {
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  }, { rootMargin: "0px 0px -60px 0px" });
  secciones.forEach(s => observador.observe(s));
}

/* =====================================================
   12. INICIO
   ===================================================== */
document.getElementById("anio").textContent = new Date().getFullYear();
aplicarIdioma();
