"use strict";

/* ==========================================================================
   CONFIGURACIÓN DE MICROSOFT FORMS  (único bloque que debes editar)
   --------------------------------------------------------------------------
   Cada botón "ACTIVAR MI PASAPORTE" abre el MISMO formulario y envía la
   familia correspondiente. Hay dos formas de configurarlo (usa UNA):

   A) PLANTILLA_PRELLENADA  (recomendada): un solo enlace prellenado donde la
      respuesta de la pregunta "Familia de formación" se reemplaza por {{FAMILIA}}.
   B) ENLACES_POR_FAMILIA: pegar cinco enlaces prellenados, uno por familia.

   Si no configuras ninguna, los botones abren el formulario normal (sin precarga).
   ========================================================================== */
const FORMULARIO_URL = "https://forms.cloud.microsoft/r/Htabwuw4gm?origin=lprLink";

const PLANTILLA_PRELLENADA = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=gcPCyy4vk02R0VBskxas50ZeROJSTWBKsg9kREqmb9NUM0VNTUY0VDNNMllNNVdHQUZDRzM0V1dISS4u&ra039e41721484f7583d52b66b253d2aa={{FAMILIA}}";

const ENLACES_POR_FAMILIA = {
  contabilidad: "",   // pegar aquí el enlace prellenado de CONTABILIDAD Y FINANZAS
  gestion:      "",   // ... de GESTIÓN ORGANIZACIONAL
  mercadeo:     "",   // ... de MERCADEO Y LOGÍSTICA
  sistemas:     "",   // ... de SISTEMAS + IA
  salud:        ""    // ... de SALUD
};

/* Nombre EXACTO que recibe el formulario como respuesta de "Familia de formación" */
const FAMILIAS = {
  contabilidad: "CONTABILIDAD Y FINANZAS",
  gestion:      "GESTIÓN ORGANIZACIONAL",
  mercadeo:     "MERCADEO Y LOGÍSTICA",
  sistemas:     "SISTEMAS + IA",
  salud:        "SALUD"
};

/* ========================= UTILIDADES ========================= */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const p1 = $("#pantalla-1"), p2 = $("#pantalla-2");

/* ==========================================================================
   GOOGLE ANALYTICS 4  (medición de visitas y clics)
   --------------------------------------------------------------------------
   Pega aquí tu ID de medición (empieza por "G-"). Mientras diga G-XXXXXXXXXX
   no se envía ningún dato. Eventos que se registran:
     · page_view            → cada ventana vista (Inicio, Destinos, Cómo funciona…)
     · seleccionar_destino  → clic en una de las 5 familias (parámetro: destino)
     · ir_a_inscripcion     → clic en "ACTIVAR MI PASAPORTE" (parámetro: destino)
     · clic_contacto        → clic en correo, mapa o redes sociales
   ========================================================================== */
const GA_ID = "G-WSR68DX6DV";
const GA_LIMPIO = GA_ID.trim().toUpperCase();                    // tolera espacios o minúsculas al pegar
const GA_ACTIVO = /^G-[A-Z0-9]{6,}$/.test(GA_LIMPIO) && GA_LIMPIO !== "G-WSR68DX6DV";
const GA_DEBUG = /[?&]debug_ga=1/.test(location.search);        // abre la página con ?debug_ga=1 para verla en DebugView
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
if (GA_ACTIVO) {
  const sc = document.createElement("script");
  sc.async = true; sc.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_LIMPIO;
  sc.onerror = () => console.warn("Google Analytics: el script fue BLOQUEADO (bloqueador de anuncios o Brave Shields).");
  document.head.appendChild(sc);
  gtag("js", new Date());
  gtag("config", GA_LIMPIO, { send_page_view: false, debug_mode: GA_DEBUG });   // las vistas se envían a mano, una por ventana
  console.info("Google Analytics ACTIVO con el ID " + GA_LIMPIO + (GA_DEBUG ? " (modo depuración)" : ""));
} else {
  console.info(/^(UA-|\d+$)/i.test(GA_LIMPIO)
    ? "Google Analytics INACTIVO: ese no es un ID de medición. Debe empezar por G- (Administrar > Flujos de datos > tu flujo web)."
    : "Google Analytics INACTIVO: falta pegar tu ID de medición (G-…) en GA_ID, dentro de js/script.js.");
}
function medir(evento, parametros = {}) { if (GA_ACTIVO) gtag("event", evento, parametros); }

/* ========================= ENLACES A FORMS ========================= */
function urlFamilia(id) {
  const directo = (ENLACES_POR_FAMILIA[id] || "").trim();
  if (/^https?:\/\//.test(directo)) return directo;                       // opción B
  if (/^https?:\/\//.test(PLANTILLA_PRELLENADA) && PLANTILLA_PRELLENADA.includes("{{FAMILIA}}"))
    return PLANTILLA_PRELLENADA.replace("{{FAMILIA}}", encodeURIComponent(FAMILIAS[id])); // opción A
  return FORMULARIO_URL;                                                  // sin precarga
}
(function configurarBotones() {
  if (urlFamilia("salud") === FORMULARIO_URL)
    console.warn("Enlace prellenado sin configurar: los botones abren el formulario sin respuestas precargadas.");
  $$(".tarjeta").forEach((t, i) => t.style.setProperty("--i", i));
})();

/* ========================= SELLOS ========================= */
let seqN = 0;
function selloRedondo(el) {
  const n = ++seqN, t1 = el.dataset.t1, t2 = el.dataset.t2;
  const grande = t2.length > 9 ? 15 : 20;
  el.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true">
    <defs><path id="arco${n}" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0"/></defs>
    <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" stroke-width="4.5"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <text font-family="Work Sans,Arial,sans-serif" font-size="9.5" font-weight="700" fill="currentColor">
      <textPath href="#arco${n}" textLength="262" lengthAdjust="spacing">${t1}</textPath></text>
    <path d="M18 60h10M92 60h10" stroke="currentColor" stroke-width="2"/>
    <text x="60" y="${60 + grande * 0.34}" text-anchor="middle" font-family="Work Sans,Arial,sans-serif" font-size="${grande > 15 ? 11.5 : 8.6}" font-weight="700" fill="currentColor">${t2}</text>
    <path d="M60 33l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="currentColor"/>
    <path d="M60 87l2.4-5 5.4-.6-4-3.7 1.1-5.3-4.9 2.7-4.9-2.7 1.1 5.3-4 3.7 5.4.6z" fill="currentColor" opacity="0"/>
  </svg>`;
}
$$(".sello.redondo").forEach(selloRedondo);

/* Los sellos aparecen uno por uno, una sola vez por ventana */
const selladas = new Set();
function sellar(pantalla, inicio, paso) {
  if (selladas.has(pantalla.id)) return;
  selladas.add(pantalla.id);
  const lista = $$(".sello", pantalla);
  lista.forEach((s, i) => {
    const poner = () => {
      if (sinMovimiento) { s.classList.add("listo"); return; }
      s.classList.add("show");
      s.addEventListener("animationend", () => s.classList.add("listo"), { once: true });
    };
    setTimeout(poner, inicio + i * paso);
  });
}

/* ========================= AVIÓN 3D =========================
   Vuelo por trayectoria curva con inclinación (balanceo), perspectiva 3D,
   leve paralaje con el mouse y un rastro punteado. El avión permanece
   invisible hasta que empieza su recorrido: no "salta" de posición. */
const BASE = -27;   // rumbo aparente del avión en la imagen (grados)
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const mezcla = (a, b, t) => a + (b - a) * t;
const llega = (t) => 1 - Math.pow(1 - t, 3);
const crucero = (t) => 0.5 * t + 0.5 * (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const bez = (p, t) => { const u = 1 - t; return [0, 1].map((k) => u*u*u*p[0][k] + 3*u*u*t*p[1][k] + 3*u*t*t*p[2][k] + t*t*t*p[3][k]); };
const dbez = (p, t) => { const u = 1 - t; return [0, 1].map((k) => 3*u*u*(p[1][k]-p[0][k]) + 6*u*t*(p[2][k]-p[1][k]) + 3*t*t*(p[3][k]-p[2][k])); };
const esMovil = () => matchMedia("(max-width: 899px)").matches;
let puntero = { x: 0, y: 0 };
addEventListener("pointermove", (e) => {
  if (e.pointerType === "mouse") puntero = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 };
}, { passive: true });

class Vuelo {
  constructor(pantalla, config) {
    this.p = pantalla; this.img = $(".avion", pantalla); this.cv = $(".rastro", pantalla);
    this.ctx = this.cv.getContext("2d"); this.config = config; this.raf = 0; this.dots = [];
    this.paso = this.paso.bind(this);
    new ResizeObserver(() => this.ajustar()).observe(pantalla);
  }
  ajustar() {
    this.W = this.p.clientWidth; this.H = this.p.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    this.cv.width = this.W * d; this.cv.height = this.H * d; this.ctx.setTransform(d, 0, 0, d, 0, 0);
    this.cfg = this.config(esMovil());
    this.calcY();
  }
  calcY() {
    const c = this.cfg || {}, pr = this.p.getBoundingClientRect(), h = this.img.offsetHeight;
    const ref = (sel) => { const e = this.p.querySelector(sel); return e ? e.getBoundingClientRect() : null; };
    let r;
    if (c.encima && (r = ref(c.encima))) this.yPx = r.top - pr.top + this.p.scrollTop - h / 2 - 14;          // por encima del elemento
    else if (c.yRef && (r = ref(c.yRef))) this.yPx = r.top - pr.top + this.p.scrollTop + r.height / 2;      // a la altura del elemento
    else this.yPx = (c.y || 0.15) * this.H;
  }
  iniciar() {
    if (this.raf) return;
    this.ajustar(); this.dots = []; this.t0 = performance.now();
    if (sinMovimiento) { this.colocarFijo(); return; }
    this.raf = requestAnimationFrame(this.paso);
  }
  detener() {
    cancelAnimationFrame(this.raf); this.raf = 0;
    this.img.style.opacity = 0; this.ctx.clearRect(0, 0, this.W || 0, this.H || 0);
  }
  colocarFijo() {
    if (this.cfg.modo === "lateral") {
      const w = this.img.offsetWidth, h = this.img.offsetHeight; this.calcY();
      this.img.style.opacity = 1; this.img.style.transform = `translate3d(${this.W * 0.5 - w / 2}px,${this.yPx - h / 2}px,0)`; return;
    }
    const c = this.cfg, q = bez(c.pts, c.modo === "llegada" ? 1 : 0.4), d = dbez(c.pts, c.modo === "llegada" ? 1 : 0.4);
    const w = this.img.offsetWidth, h = this.img.offsetHeight, hd = Math.atan2(d[1] * this.H, d[0] * this.W) * 180 / Math.PI;
    this.img.style.opacity = 1;
    this.img.style.transform = `translate3d(${q[0]*this.W - w/2}px,${q[1]*this.H - h/2}px,0) rotate(${hd - BASE}deg) scale(${c.escala[1]})`;
  }
  rumbo(te) { const d = dbez(this.cfg.pts, lim(te, 0, 1)); return Math.atan2(d[1] * this.H, d[0] * this.W) * 180 / Math.PI; }
  paso(now) {
    const c = this.cfg, W = this.W, H = this.H, el = now - this.t0 - c.retardo;
    const w = this.img.offsetWidth, h = this.img.offsetHeight;
    if (c.modo === "lateral") {      // avión de perfil: se mueve SOLO en el eje X, de borde a borde, a velocidad constante y lenta
      this.n = (this.n || 0) + 1; if (this.n % 45 === 0) this.calcY();
      const m = el >= 0 ? el % (c.dur + c.pausa) : -1;
      if (m >= 0 && m < c.dur) {
        const px = mezcla(-w / 2 - 12, W + w / 2 + 12, m / c.dur);    // entra por la punta y sale por la cola
        this.img.style.transform = `translate3d(${px - w / 2}px,${this.yPx - h / 2}px,0)`;
        this.img.style.opacity = 1;
      }
      this.raf = requestAnimationFrame(this.paso); return;
    }
    let op = 0, x = 0, y = 0, hd = 0, s = 1, bank = 0, mov = true;
    if (c.modo === "ciclo") {
      const m = el >= 0 ? el % (c.dur + c.pausa) : c.dur + 1;
      if (m < c.dur) {
        const t = m / c.dur, te = crucero(t), q = bez(c.pts, te);
        x = q[0] * W; y = q[1] * H; hd = this.rumbo(te); s = mezcla(c.escala[0], c.escala[1], te);
        bank = lim((this.rumbo(te + 0.03) - this.rumbo(te - 0.03)) * 1.6, -35, 35);
        op = Math.min(1, t / 0.1, (1 - t) / 0.1);
      }
    } else if (el >= 0) {                       // llegada: aterriza y queda flotando
      const t = Math.min(el / c.dur, 1), te = llega(t), q = bez(c.pts, te);
      x = q[0] * W; y = q[1] * H; hd = this.rumbo(te); s = mezcla(c.escala[0], c.escala[1], te);
      bank = lim((this.rumbo(te + 0.03) - this.rumbo(te - 0.03)) * 1.6, -35, 35);
      op = Math.min(1, t / 0.12);
      if (t >= 1) {
        mov = false; const k = lim((el - c.dur) / 1600, 0, 1), sk = k * k * (3 - 2 * k);
        hd = mezcla(this.rumbo(1), c.reposo, sk); bank *= 1 - sk;
        x += Math.sin(el / 1300) * 9; y += Math.sin(el / 900) * 11;
      }
    }
    if (op > 0) {
      const rx = bank * 0.7 - puntero.y * 5 + Math.sin(now / 760) * 3;
      const ry = Math.sin(now / 1150) * 8 + puntero.x * 9 - bank * 0.25;
      this.img.style.transform = `translate3d(${x - w/2}px,${y - h/2}px,0) rotate(${hd - BASE}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
      if (mov && op > 0.05) {                    // rastro punteado detrás de la cola
        const a = hd * Math.PI / 180, tx = x - Math.cos(a) * w * s * 0.4, ty = y - Math.sin(a) * w * s * 0.4, u = this.dots[this.dots.length - 1];
        if (!u || Math.hypot(tx - u.x, ty - u.y) >= 12) this.dots.push({ x: tx, y: ty, b: now });
      }
    }
    this.img.style.opacity = op;
    this.ctx.clearRect(0, 0, W, H);
    while (this.dots.length && now - this.dots[0].b > 2600) this.dots.shift();
    for (const d of this.dots) {
      this.ctx.fillStyle = `rgba(31,40,83,${lim(1 - (now - d.b) / 2600, 0, 1) * 0.55})`;
      this.ctx.beginPath(); this.ctx.arc(d.x, d.y, 2.4, 0, 6.2832); this.ctx.fill();
    }
    this.raf = requestAnimationFrame(this.paso);
  }
}

/* Trayectorias en fracciones del ancho/alto de cada ventana */
const vuelo1 = new Vuelo(p1, (m) => m
  ? { modo: "lateral", dur: 20000, pausa: 1500, retardo: 600, yRef: ".sena-fondo" }     // celular: detrás de las letras SENA
  : { modo: "lateral", dur: 26000, pausa: 1500, retardo: 600, encima: ".hombre" });     // PC: por encima de la cabeza del hombre
const vuelo2 = new Vuelo(p2, (m) => ({ modo: "lateral", dur: m ? 20000 : 26000, pausa: 1500, retardo: 600, yRef: ".titulo-lineas" }));  // detrás de "Elige tu Destino"

/* ========================= SUB-VENTANA DE DESTINO ========================= */
const modal = $("#modal"), mCaja = $(".modal-caja", modal), mSello = $(".m-sello", modal);
const CORTO = { contabilidad: "CONTABILIDAD", gestion: "GESTIÓN", mercadeo: "MERCADEO", sistemas: "SISTEMAS", salud: "SALUD" };
let disparador = null;

function abrirModal(id, desde) {
  disparador = desde;
  medir("seleccionar_destino", { destino: FAMILIAS[id], destino_id: id });
  $("#m-familia").textContent = FAMILIAS[id];
  $("#m-icono").innerHTML = desde.closest(".tarjeta").querySelector(".icono").innerHTML;
  $("#m-ir").href = urlFamilia(id);
  mSello.dataset.t2 = CORTO[id]; mSello.classList.remove("show", "listo"); selloRedondo(mSello);
  modal.classList.add("abierto"); modal.setAttribute("aria-hidden", "false");
  p2.inert = true; $(".top").inert = true;
  mCaja.focus({ preventScroll: true });
  setTimeout(() => { if (sinMovimiento) mSello.classList.add("listo"); else { mSello.classList.add("show"); mSello.addEventListener("animationend", () => mSello.classList.add("listo"), { once: true }); } }, 450);
}
function cerrarModal() {
  modal.classList.remove("abierto"); modal.setAttribute("aria-hidden", "true");
  p2.inert = false; $(".top").inert = false;
  if (disparador) disparador.focus({ preventScroll: true });
}
$(".tarjetas").addEventListener("click", (e) => { const b = e.target.closest(".elegir"); if (b) abrirModal(b.dataset.familia, b); });
modal.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar]")) cerrarModal(); });
$("#m-ir").addEventListener("click", () => medir("ir_a_inscripcion", { destino: $("#m-familia").textContent }));
document.addEventListener("click", (e) => {            // contactos
  const a = e.target.closest("a[href]"); if (!a) return;
  if (a.matches('a[href^="mailto:"]')) medir("clic_contacto", { tipo: "correo" });
  else if (a.matches('a[href*="google.com/maps"]')) medir("clic_contacto", { tipo: "mapa" });
  else if (a.classList.contains("red")) medir("clic_contacto", { tipo: "red_social", red: a.querySelector("h4")?.textContent });
});
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("abierto")) return;
  if (e.key === "Escape") cerrarModal();
  if (e.key === "Tab") {                         // el foco se queda dentro de la sub-ventana
    const f = $$("button, a[href]", mCaja).filter((x) => x.offsetParent !== null);
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* ========================= NAVEGACIÓN ========================= */
const VENTANAS = [
  { el: p1, hash: "#inicio", titulo: "SENA | Pasaporte al Conocimiento – Formación virtual" },
  { el: p2, hash: "#destinos", titulo: "SENA | Elige tu destino" },
  { el: $("#pantalla-3"), hash: "#como-funciona", titulo: "SENA | ¿Cómo funciona?" },
  { el: $("#pantalla-4"), hash: "#contactos", titulo: "SENA | Contactos" },
  { el: $("#pantalla-5"), hash: "#preguntas", titulo: "SENA | Preguntas frecuentes" }
];
const cabecera = $(".top"), botonMenu = $(".menu-boton");
function cerrarMenu() { cabecera.classList.remove("abierto"); botonMenu.setAttribute("aria-expanded", "false"); }
botonMenu.addEventListener("click", () => botonMenu.setAttribute("aria-expanded", String(cabecera.classList.toggle("abierto"))));
document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".top")) cerrarMenu(); });

function vistaVentana(n) {
  const v = VENTANAS[n - 1];
  medir("page_view", { page_title: v.titulo, page_location: location.origin + location.pathname + v.hash, page_path: location.pathname + v.hash });
}
let actual = 1;
const desdeHash = () => Math.max(1, VENTANAS.findIndex((v) => v.hash === location.hash) + 1);
function ir(n, { historia = true } = {}) {
  cerrarMenu();                       // el menú móvil se cierra siempre al elegir una opción
  if (n === actual) return;
  actual = n;
  VENTANAS.forEach((v, i) => {
    const on = i + 1 === n;
    v.el.classList.toggle("activa", on);
    v.el.setAttribute("aria-hidden", String(!on));
    v.el.inert = !on;
  });
  $$(".menu a").forEach((a) => {
    const on = Number(a.dataset.ir) === n;
    a.classList.toggle("activo", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  VENTANAS[n - 1].el.scrollTop = 0;
  if (n === 2) sellar(p2, 900, 850);
  n === 1 ? vuelo1.iniciar() : vuelo1.detener();
  n === 2 ? vuelo2.iniciar() : vuelo2.detener();
  cerrarMenu();
  if (historia) history.pushState({ n }, "", VENTANAS[n - 1].hash);
  document.title = VENTANAS[n - 1].titulo;
  vistaVentana(n);
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-ir]");
  if (!a) return;
  e.preventDefault();
  ir(Number(a.dataset.ir));
});
window.addEventListener("popstate", () => ir(desdeHash(), { historia: false }));

/* ========================= INICIO ========================= */
const inicial = desdeHash();
if (inicial === 1) { vistaVentana(1); sellar(p1, 1500, 1100); vuelo1.iniciar(); }   // sellos y avión de la portada
else { actual = 0; ir(inicial, { historia: false }); }
