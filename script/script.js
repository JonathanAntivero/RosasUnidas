/* ============================================================
   Rosas Unidas de Colombia — script.js
   ============================================================ */

/* ---------- EMPRENDIMIENTOS ----------
   Para agregar un emprendimiento nuevo, copia un bloque { ... } y cambia sus datos.
   - whatsapp: número con código de país y sin espacios ni "+" (Colombia = 57...)
   - telefono: cómo quieres que se vea el número en la tarjeta
   - imagen:   ruta de una foto dentro de /fotos (déjala vacía "" para usar el emoji)
*/
const emprendimientos = [
  {
    nombre: "Cubrelechos y Sábanas",
    emprendedor: "Nombre del emprendedor/a",
    descripcion: "Cubrelechos, sábanas y ropa de cama hechos con cariño y calidad colombiana.",
    emoji: "🛏️",
    imagen: "",
    telefono: "300 000 0000",
    whatsapp: "573000000000",
    mensaje: "Hola, vi su emprendimiento en Rosas Unidas de Colombia y quiero más información."
  },
  {
    nombre: "Productos Orgánicos",
    emprendedor: "Nombre del emprendedor/a",
    descripcion: "Productos naturales y orgánicos directo del campo colombiano a tu mesa.",
    emoji: "🌿",
    imagen: "",
    telefono: "300 000 0000",
    whatsapp: "573000000000",
    mensaje: "Hola, vi su emprendimiento en Rosas Unidas de Colombia y quiero más información."
  },
  {
    nombre: "Postres Artesanales",
    emprendedor: "Nombre del emprendedor/a",
    descripcion: "Postres artesanales para cada celebración, preparados al momento.",
    emoji: "🍰",
    imagen: "",
    telefono: "300 000 0000",
    whatsapp: "573000000000",
    mensaje: "Hola, vi su emprendimiento en Rosas Unidas de Colombia y quiero más información."
  }
];

/* Escapa texto para insertarlo de forma segura en HTML */
function esc(texto) {
  const d = document.createElement("div");
  d.textContent = texto;
  return d.innerHTML;
}

function renderEmprendimientos() {
  const grid = document.getElementById("emprendimientos-grid");
  if (!grid) return;

  grid.innerHTML = emprendimientos.map(e => {
    const link = `https://wa.me/${encodeURIComponent(e.whatsapp)}?text=${encodeURIComponent(e.mensaje)}`;
    const media = e.imagen
      ? `<img src="${esc(e.imagen)}" alt="${esc(e.nombre)}" loading="lazy">`
      : esc(e.emoji || "🌹");

    return `
      <article class="card">
        <div class="card__img">${media}</div>
        <div class="card__body">
          <h3 class="card__title">${esc(e.nombre)}</h3>
          <p class="card__owner">${esc(e.emprendedor)}</p>
          <p class="card__desc">${esc(e.descripcion)}</p>
          <p class="card__phone">📞 ${esc(e.telefono)}</p>
          <a class="btn btn--whatsapp" href="${link}" target="_blank" rel="noopener noreferrer">
            Escribir por WhatsApp
          </a>
        </div>
      </article>`;
  }).join("");
}

/* ---------- MENÚ MÓVIL ---------- */
function initMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (!burger || !nav) return;

  const cerrar = () => {
    nav.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };

  burger.addEventListener("click", () => {
    const abierto = nav.classList.toggle("open");
    burger.classList.toggle("open", abierto);
    burger.setAttribute("aria-expanded", String(abierto));
  });

  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", cerrar));
}

/* ---------- LINK ACTIVO AL HACER SCROLL ---------- */
function initScrollSpy() {
  const links = document.querySelectorAll(".nav__link");
  const secciones = [...links]
    .map(l => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  secciones.forEach(s => obs.observe(s));
}

/* ---------- MODAL DE DONACIÓN ---------- */
function initDonate() {
  const modal = document.getElementById("donate-modal");
  const toast = document.getElementById("copy-toast");
  const copyBtn = document.getElementById("copy-number");
  const NUMERO = "3151123003";
  if (!modal) return;

  const abrir = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    toast.textContent = "";
  };
  const cerrar = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".js-donate").forEach(b => {
    b.addEventListener("click", () => {
      // cierra el menú móvil si estaba abierto
      document.getElementById("nav")?.classList.remove("open");
      document.getElementById("burger")?.classList.remove("open");
      abrir();
    });
  });

  modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", cerrar));
  document.addEventListener("keydown", e => { if (e.key === "Escape") cerrar(); });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(NUMERO);
    } catch {
      // Respaldo para navegadores sin clipboard API
      const t = document.createElement("textarea");
      t.value = NUMERO;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    toast.textContent = "¡Número copiado! Pégalo en tu app de Nequi 💗";
  });
}

/* ---------- INICIO ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderEmprendimientos();
  initMenu();
  initScrollSpy();
  initDonate();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
