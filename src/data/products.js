/**
 * Catálogo mock de Floristería Expontanea.
 *
 * categoria:    'ocasiones' | 'funebre' | 'detalles'  (define la página / ruta)
 * subcategoria: filtro dentro de cada página (ej. 'Cumpleaños', 'Coronas', 'Chocolates')
 *
 * Las imágenes provienen de Unsplash (URLs directas y estables). Si alguna fallara,
 * ProductCard usa automáticamente una imagen local de respaldo.
 */
const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Genera entradas locales numeradas para una serie de imágenes en /images/<folder>/ */
const buildLocalCatalogSeries = ({
  startId,
  count,
  folder,
  titlePrefix,
  subcategoria,
  etiqueta,
  descripcion,
}) =>
  Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const nombre = `${titlePrefix} #${num}`;
    return {
      id: startId + idx,
      name: nombre,
      nombre,
      precio: 0,
      categoria: "ocasiones",
      subcategoria,
      imagen: `/images/${folder}/${folder}-${num}.png`,
      descripcion,
      etiqueta,
      popular: num === 1,
      detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
    };
  });

export const PRODUCTS = [
  // ───────────────────────── AMISTAD (LOCAL) ─────────────────────────
  {
    id: 23,
    name: "Arreglo Amistad #1",
    nombre: "Arreglo Amistad #1",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Solo porque sí",
    imagen: "/images/amistad/amistad-1.jpeg",
    descripcion: "Arreglo floral especial de amistad.",
    etiqueta: "Amistad",
    popular: true,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 24,
    name: "Arreglo Amistad #2",
    nombre: "Arreglo Amistad #2",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Solo porque sí",
    imagen: "/images/amistad/amistad-2.jpeg",
    descripcion: "Arreglo floral especial de amistad.",
    etiqueta: "Amistad",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 25,
    name: "Arreglo Amistad #3",
    nombre: "Arreglo Amistad #3",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Solo porque sí",
    imagen: "/images/amistad/amistad-3.jpeg",
    descripcion: "Arreglo floral especial de amistad.",
    etiqueta: "Amistad",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 26,
    name: "Arreglo Amistad #4",
    nombre: "Arreglo Amistad #4",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Solo porque sí",
    imagen: "/images/amistad/amistad-4.jpeg",
    descripcion: "Arreglo floral especial de amistad.",
    etiqueta: "Amistad",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 27,
    name: "Arreglo Amistad #5",
    nombre: "Arreglo Amistad #5",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Solo porque sí",
    imagen: "/images/amistad/amistad-5.jpeg",
    descripcion: "Arreglo floral especial de amistad.",
    etiqueta: "Amistad",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 28,
    name: "Arreglo Amistad #6",
    nombre: "Arreglo Amistad #6",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Solo porque sí",
    imagen: "/images/amistad/amistad-6.jpeg",
    descripcion: "Arreglo floral especial de amistad.",
    etiqueta: "Amistad",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },

  // ───────────────────────── AMOR (LOCAL) ─────────────────────────
  {
    id: 29,
    name: "Arreglo Amor #1",
    nombre: "Arreglo Amor #1",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: "/images/amor/amor-1.jpeg",
    descripcion: "Arreglo floral romántico.",
    etiqueta: "Amor",
    popular: true,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 30,
    name: "Arreglo Amor #2",
    nombre: "Arreglo Amor #2",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: "/images/amor/amor-2.jpeg",
    descripcion: "Arreglo floral romántico.",
    etiqueta: "Amor",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 31,
    name: "Arreglo Amor #3",
    nombre: "Arreglo Amor #3",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: "/images/amor/amor-3.jpeg",
    descripcion: "Arreglo floral romántico.",
    etiqueta: "Amor",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 32,
    name: "Arreglo Amor #4",
    nombre: "Arreglo Amor #4",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: "/images/amor/amor-4.jpeg",
    descripcion: "Arreglo floral romántico.",
    etiqueta: "Amor",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 33,
    name: "Arreglo Amor #5",
    nombre: "Arreglo Amor #5",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: "/images/amor/amor-5.jpeg",
    descripcion: "Arreglo floral romántico.",
    etiqueta: "Amor",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 34,
    name: "Arreglo Amor #6",
    nombre: "Arreglo Amor #6",
    precio: 0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: "/images/amor/amor-6.jpeg",
    descripcion: "Arreglo floral romántico.",
    etiqueta: "Amor",
    popular: false,
    detalles: ["Arreglo floral fresco", "Tarjeta dedicatoria gratis"],
  },

  // ───────────────────────── CUMPLEAÑOS (LOCAL) ─────────────────────────
  ...buildLocalCatalogSeries({
    startId: 35,
    count: 19,
    folder: "cumpleanos",
    titlePrefix: "Arreglo Cumpleaños",
    subcategoria: "Cumpleaños",
    etiqueta: "Cumpleaños",
    descripcion: "Arreglo floral especial para celebrar cumpleaños.",
  }),

  // ───────────────────────── FLORES AMARILLAS (LOCAL) ─────────────────────────
  ...buildLocalCatalogSeries({
    startId: 54,
    count: 11,
    folder: "flores-amarillas",
    titlePrefix: "Flores Amarillas",
    subcategoria: "Flores Amarillas",
    etiqueta: "Flores Amarillas",
    descripcion: "Arreglo especial de flores amarillas para regalar alegría.",
  }),

  // ───────────────────────── MAMÁ (LOCAL) ─────────────────────────
  ...buildLocalCatalogSeries({
    startId: 65,
    count: 17,
    folder: "mama",
    titlePrefix: "Arreglo para Mamá",
    subcategoria: "Mamá",
    etiqueta: "Mamá",
    descripcion: "Arreglo floral especial para consentir a mamá.",
  }),

  // ───────────────────────── NOVIA (LOCAL) ─────────────────────────
  ...buildLocalCatalogSeries({
    startId: 82,
    count: 8,
    folder: "novia",
    titlePrefix: "Arreglo para Novia",
    subcategoria: "Novia",
    etiqueta: "Novia",
    descripcion: "Arreglo floral romántico especial para tu novia.",
  }),

  // ───────────────────────── OCASIONES (SIN DATA LOCAL AÚN) ─────────────────────────
  {
    id: 8,
    nombre: "Tulipanes de Pronta Recuperación",
    precio: 38.0,
    categoria: "ocasiones",
    subcategoria: "Recupérate Pronto",
    imagen: unsplash("1561181286-d3fee7d55364"),
    descripcion: "Fresco ramo de tulipanes rosados para llevar ánimo y buenos deseos de una pronta recuperación.",
    etiqueta: "Buenos deseos",
    popular: false,
    detalles: ["10 tulipanes", "Envoltura transparente", "Lazo decorativo"],
  },
  {
    id: 21,
    nombre: "Arreglo Welcome Baby",
    precio: 40.0,
    categoria: "ocasiones",
    subcategoria: "Welcome Baby",
    imagen: unsplash("1582794543139-8ac9cb0f7b11"),
    descripcion: "Arreglo en tonos pastel para dar la bienvenida al nuevo integrante de la familia.",
    etiqueta: "Bienvenida",
    popular: true,
    detalles: ["Flores en tonos pastel", "Detalle para bebé incluido", "Tarjeta de felicitación"],
  },
  {
    id: 22,
    nombre: "Ramo de Graduación Triunfal",
    precio: 36.0,
    categoria: "ocasiones",
    subcategoria: "Graduación",
    imagen: unsplash("1470509037663-253afd7f0f51"),
    descripcion: "Ramo alegre de girasoles y flores de temporada para celebrar un logro importante.",
    etiqueta: "Logro",
    popular: false,
    detalles: ["Girasoles y flores de temporada", "Lazo con colores a elección", "Tarjeta de felicitación"],
  },

  // ───────────────────────── FÚNEBRE ─────────────────────────
  {
    id: 10,
    nombre: "Corona de Rosas Blancas",
    precio: 85.0,
    categoria: "funebre",
    subcategoria: "Coronas",
    imagen: unsplash("1597848212624-a19eb35e2651"),
    descripcion: "Corona solemne elaborada con rosas blancas y follaje, símbolo de paz y respeto.",
    etiqueta: "Condolencias",
    popular: true,
    detalles: ["Base de corona con pedestal", "Cinta con mensaje impreso", "Entrega prioritaria en funerarias"],
  },
  {
    id: 11,
    nombre: "Corona de Crisantemos",
    precio: 75.0,
    categoria: "funebre",
    subcategoria: "Coronas",
    imagen: unsplash("1460039230329-eb070fc6c77c"),
    descripcion: "Corona tradicional de crisantemos blancos, de larga duración y diseño sobrio.",
    etiqueta: "Tradicional",
    popular: false,
    detalles: ["Crisantemos blancos", "Pedestal incluido", "Cinta personalizada"],
  },
  {
    id: 12,
    nombre: "Cruz Floral de Margaritas",
    precio: 90.0,
    categoria: "funebre",
    subcategoria: "Cruces",
    imagen: unsplash("1508784411316-02b8cd4d3a3a"),
    descripcion: "Cruz floral con margaritas y flores blancas, un homenaje de fe y esperanza.",
    etiqueta: "Homenaje",
    popular: true,
    detalles: ["Estructura en forma de cruz", "Flores blancas frescas", "Soporte de pie"],
  },
  {
    id: 13,
    nombre: "Cruz Eterna Blanca",
    precio: 110.0,
    categoria: "funebre",
    subcategoria: "Cruces",
    imagen: unsplash("1548094990-c16ca90f1f0d"),
    descripcion: "Cruz de gran formato con flores blancas seleccionadas para despedidas memorables.",
    etiqueta: "Gran formato",
    popular: false,
    detalles: ["Altura aprox. 1.20 m", "Flores blancas premium", "Cinta de condolencia"],
  },
  {
    id: 14,
    nombre: "Arreglo de Lirios en Calma",
    precio: 60.0,
    categoria: "funebre",
    subcategoria: "Arreglos sobrios",
    imagen: unsplash("1502977249166-824b3a8a4d6d"),
    descripcion: "Arreglo sobrio con lirios, ideal para acompañar a la familia en momentos difíciles.",
    etiqueta: "Sobrio",
    popular: false,
    detalles: ["Lirios frescos", "Base decorativa", "Tarjeta de condolencia"],
  },
  {
    id: 15,
    nombre: "Arreglo de Condolencias Sereno",
    precio: 55.0,
    categoria: "funebre",
    subcategoria: "Arreglos sobrios",
    imagen: unsplash("1563241527-3004b7be0ffd"),
    descripcion: "Rosas en tonos crema y blanco con follaje suave para expresar acompañamiento.",
    etiqueta: "Acompañamiento",
    popular: false,
    detalles: ["Rosas crema y blancas", "Envoltura sobria", "Entrega en domicilio o capilla"],
  },

  // ───────────────────────── DETALLES ─────────────────────────
  {
    id: 16,
    nombre: "Caja de Bombones Finos",
    precio: 18.0,
    categoria: "detalles",
    subcategoria: "Chocolates",
    imagen: unsplash("1549007994-cb92caebd54b"),
    descripcion: "Selección de bombones finos surtidos en caja de regalo con lazo.",
    etiqueta: "Dulce detalle",
    popular: true,
    detalles: ["16 bombones surtidos", "Caja de regalo", "Lazo decorativo"],
  },
  {
    id: 17,
    nombre: "Trufas de Chocolate Artesanal",
    precio: 22.0,
    categoria: "detalles",
    subcategoria: "Chocolates",
    imagen: unsplash("1481391319762-47dff72954d9"),
    descripcion: "Trufas artesanales de cacao intenso, perfectas para complementar cualquier arreglo.",
    etiqueta: "Artesanal",
    popular: false,
    detalles: ["12 trufas artesanales", "Cacao seleccionado", "Empaque elegante"],
  },
  {
    id: 18,
    nombre: "Osito de Peluche Clásico",
    precio: 20.0,
    categoria: "detalles",
    subcategoria: "Peluches",
    imagen: unsplash("1559454403-b8fb88521f11"),
    descripcion: "Tierno osito de peluche extra suave, ideal para acompañar flores o globos.",
    etiqueta: "Tierno",
    popular: true,
    detalles: ["Aprox. 35 cm", "Material hipoalergénico", "Moño decorativo"],
  },
  {
    id: 19,
    nombre: "Set de Globos Metálicos",
    precio: 12.0,
    categoria: "detalles",
    subcategoria: "Globos",
    imagen: unsplash("1530103862676-de8c9debad1d"),
    descripcion: "Set de globos metálicos inflados con helio en colores a elegir.",
    etiqueta: "Fiesta",
    popular: false,
    detalles: ["6 globos con helio", "Cinta rizada", "Colores personalizables"],
  },
  {
    id: 20,
    nombre: "Caja Sorpresa de Regalo",
    precio: 28.0,
    categoria: "detalles",
    subcategoria: "Globos",
    imagen: unsplash("1549465220-1a8b9238cd48"),
    descripcion: "Caja sorpresa con globo de mensaje, confeti y espacio para tu detalle favorito.",
    etiqueta: "Sorpresa",
    popular: false,
    detalles: ["Globo con mensaje", "Caja decorada", "Confeti metálico"],
  },
];

/** Filtros disponibles por página */
export const SUBCATEGORIES = {
  ocasiones: [
    "Solo porque sí",
    "Recupérate Pronto",
    "Welcome Baby",
    "Cumpleaños",
    "Aniversario",
    "Graduación",
    "Mamá",
    "Flores Amarillas",
    "Novia",
  ],
  funebre: ["Coronas", "Cruces", "Arreglos sobrios"],
  detalles: ["Chocolates", "Peluches", "Globos"],
};

/** Tarjetas de acceso rápido (Home) */
export const MAIN_CATEGORIES = [
  {
    id: "ocasiones",
    path: "/ocasiones",
    title: "Ocasiones",
    description: "Cumpleaños, aniversarios, graduaciones, bienvenidas y más: flores para cada celebración.",
    imagen: unsplash("1526047932273-341f2a7631f9", 900),
  },
  {
    id: "funebre",
    path: "/funebre",
    title: "Fúnebre",
    description: "Coronas, cruces y arreglos sobrios para acompañar con respeto.",
    imagen: unsplash("1597848212624-a19eb35e2651", 900),
  },
  {
    id: "detalles",
    path: "/detalles",
    title: "Detalles",
    description: "Chocolates, peluches y globos para completar el regalo perfecto.",
    imagen: unsplash("1549465220-1a8b9238cd48", 900),
  },
];

/** Ruta filtrable de una subcategoría (ej. /ocasiones?filtro=Cumplea%C3%B1os) */
export const getFilterPath = (categoria, filtro) =>
  `/${categoria}?filtro=${encodeURIComponent(filtro)}`;

/** Submenú "Ocasiones" (Navbar desktop/móvil y Footer) */
export const OCASIONES_MENU = SUBCATEGORIES.ocasiones.map((filtro) => ({
  label: filtro,
  filtro,
  to: getFilterPath("ocasiones", filtro),
}));

export const CATEGORY_LABELS = {
  ocasiones: "Ocasiones",
  funebre: "Fúnebre",
  detalles: "Detalles",
};

export const HERO_IMAGE = unsplash("1487530811176-3780de880c2d", 1400);
export const ABOUT_IMAGE = unsplash("1563241527-3004b7be0ffd", 1000);
export const FALLBACK_IMAGE = "/images/hero-floral.jpg";

/** Utilidad: normaliza texto para búsquedas sin tildes ni mayúsculas */
export const normalize = (str = "") =>
  str.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function searchProducts(query) {
  const q = normalize(query.trim());
  if (!q) return [];
  return PRODUCTS.filter((p) =>
    normalize(
      `${p.nombre} ${p.descripcion} ${p.subcategoria} ${CATEGORY_LABELS[p.categoria]} ${p.etiqueta}`
    ).includes(q)
  );
}
