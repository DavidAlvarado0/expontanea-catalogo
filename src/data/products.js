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
  categoria = "ocasiones",
  subcategoria,
  etiqueta,
  descripcion,
  keywords = "",
}) =>
  Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const nombre = `${titlePrefix} #${num}`;
    return {
      id: startId + idx,
      name: nombre,
      nombre,
      precio: 0,
      categoria,
      subcategoria,
      imagen: `/images/${folder}/${folder}-${num}.png`,
      descripcion,
      etiqueta,
      keywords,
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
    keywords: "cumple fiesta celebracion regalo rosas flores ramo bouquet",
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
    keywords: "girasoles girasol amarillo amarillas ramo rosas sol alegria",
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
    keywords: "madre mami dia de la madre regalo rosas flores ramo",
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
    keywords: "pareja amor romance enamorados rosas rojas ramo regalo",
  }),

  // ───────────────────────── GRADUACIÓN (LOCAL) ─────────────────────────
  ...buildLocalCatalogSeries({
    startId: 90,
    count: 10,
    folder: "graduacion",
    titlePrefix: "Arreglo de Graduación",
    subcategoria: "Graduación",
    etiqueta: "Graduación",
    descripcion: "Arreglo floral especial para celebrar graduaciones.",
    keywords: "graduado graduada logro titulo diploma girasoles rosas ramo",
  }),

  // ───────────────────────── FÚNEBRE (LOCAL) ─────────────────────────
  ...buildLocalCatalogSeries({
    startId: 100,
    count: 10,
    folder: "funebre",
    titlePrefix: "Arreglo Fúnebre",
    categoria: "funebre",
    subcategoria: "Fúnebre",
    etiqueta: "Condolencias",
    descripcion: "Arreglo floral fúnebre, coronas y condolencias para acompañar con respeto.",
    keywords: "corona coronas cruz cruces pesame velorio despedida flores blancas",
  }),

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
    "Cumpleaños",
    "Aniversario",
    "Graduación",
    "Mamá",
    "Flores Amarillas",
    "Novia",
  ],
  funebre: [],
  detalles: ["Chocolates", "Peluches", "Globos"],
};

/** Tarjetas de acceso rápido (Home) */
export const MAIN_CATEGORIES = [
  {
    id: "ocasiones",
    path: "/ocasiones",
    title: "Ocasiones",
    description: "Cumpleaños, aniversarios, graduaciones, mamá y más: flores para cada celebración.",
    imagen: "/images/amor/amor-1.jpeg",
  },
  {
    id: "funebre",
    path: "/funebre",
    title: "Fúnebre",
    description: "Coronas, cruces y arreglos sobrios para acompañar con respeto.",
    imagen: "/images/funebre/funebre-1.png",
  },
  {
    id: "detalles",
    path: "/detalles",
    title: "Detalles",
    description: "Chocolates, peluches y globos para completar el regalo perfecto.",
    imagen: "/images/chocolates-ferrero.jpg",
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

export const HERO_IMAGE = "/images/hero-principal.png";
export const ABOUT_IMAGE = unsplash("1563241527-3004b7be0ffd", 1000);
export const FALLBACK_IMAGE = "/images/hero-floral.jpg";

/** Utilidad: normaliza texto para búsquedas sin tildes ni mayúsculas */
export const normalize = (str = "") =>
  str.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const STOP_WORDS = new Set(["de", "del", "la", "el", "los", "las", "para", "con", "y", "en", "un", "una"]);

/** Genera variantes simples singular/plural para tolerar búsquedas como "rosas"/"rosa" o "flores"/"flor" */
const tokenVariants = (token) => {
  const variants = [token];
  if (token.length > 4 && token.endsWith("es")) variants.push(token.slice(0, -2));
  else if (token.length > 3 && token.endsWith("s")) variants.push(token.slice(0, -1));
  return variants;
};

export function searchProducts(query) {
  const raw = normalize(query.trim());
  if (!raw) return [];

  const allTokens = raw.split(/\s+/).filter(Boolean);
  const meaningful = allTokens.filter((t) => !STOP_WORDS.has(t));
  const tokens = meaningful.length > 0 ? meaningful : allTokens;

  return PRODUCTS.map((p) => {
    const title = normalize(`${p.nombre} ${p.subcategoria} ${p.etiqueta}`);
    const body = normalize(
      `${title} ${p.descripcion} ${CATEGORY_LABELS[p.categoria] || ""} ${p.keywords || ""} ${(p.detalles || []).join(" ")}`
    );

    const matchesAll = tokens.every((t) => tokenVariants(t).some((v) => body.includes(v)));
    if (!matchesAll) return null;

    // Prioriza coincidencias en título / subcategoría y productos destacados
    const titleHits = tokens.filter((t) => tokenVariants(t).some((v) => title.includes(v))).length;
    const score = titleHits * 10 + (p.popular ? 1 : 0);
    return { product: p, score };
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
}
