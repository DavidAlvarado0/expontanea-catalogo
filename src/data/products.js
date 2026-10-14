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

export const PRODUCTS = [
  // ───────────────────────── OCASIONES ─────────────────────────
  {
    id: 1,
    nombre: "Docena de Rosas Rojas Premium",
    precio: 45.0,
    categoria: "ocasiones",
    subcategoria: "Amor y Romance",
    imagen: unsplash("1494972308805-463bc619d34e"),
    descripcion:
      "Doce rosas rojas de exportación seleccionadas una a una, con follaje fino y envoltura de lujo.",
    etiqueta: "Más vendido",
    popular: true,
    detalles: ["12 rosas rojas de tallo largo", "Envoltura premium con lazo", "Tarjeta dedicatoria gratis"],
  },
  {
    id: 2,
    nombre: "Corazón Floral Multicolor",
    precio: 58.0,
    categoria: "ocasiones",
    subcategoria: "Amor y Romance",
    imagen: unsplash("1526047932273-341f2a7631f9"),
    descripcion:
      "Diseño en forma de corazón con rosas, claveles y flores de temporada en tonos alegres.",
    etiqueta: "Romántico",
    popular: true,
    detalles: ["Base en forma de corazón", "Flores mixtas de temporada", "Ideal para sorprender"],
  },
  {
    id: 3,
    nombre: "Rosa Roja Única en Florero",
    precio: 15.0,
    categoria: "ocasiones",
    subcategoria: "Amor y Romance",
    imagen: unsplash("1496062031456-07b8f162a322"),
    descripcion: "Una rosa roja de exportación en florero de cristal: un detalle sencillo y elegante.",
    etiqueta: "Detalle express",
    popular: false,
    detalles: ["1 rosa premium", "Florero de cristal", "Entrega el mismo día"],
  },
  {
    id: 4,
    nombre: "Girasoles Radiantes",
    precio: 35.0,
    categoria: "ocasiones",
    subcategoria: "Cumpleaños",
    imagen: unsplash("1470509037663-253afd7f0f51"),
    descripcion: "Ramo de girasoles frescos que transmite alegría y energía para celebrar un año más.",
    etiqueta: "Alegre",
    popular: true,
    detalles: ["6 girasoles frescos", "Follaje verde selecto", "Envoltura kraft artesanal"],
  },
  {
    id: 5,
    nombre: "Arreglo Jardín de Cumpleaños",
    precio: 42.0,
    categoria: "ocasiones",
    subcategoria: "Cumpleaños",
    imagen: unsplash("1533616688419-b7a585564566"),
    descripcion: "Arreglo en florero con rosas, snapdragons y flores silvestres en tonos cálidos.",
    etiqueta: "Festivo",
    popular: false,
    detalles: ["Florero de vidrio incluido", "Flores mixtas de temporada", "Tarjeta de cumpleaños"],
  },
  {
    id: 6,
    nombre: "Ramo de Peonías Rosadas",
    precio: 65.0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: unsplash("1582794543139-8ac9cb0f7b11"),
    descripcion: "Exclusivo ramo de peonías rosadas, símbolo de amor duradero y prosperidad.",
    etiqueta: "Exclusivo",
    popular: true,
    detalles: ["Peonías importadas", "Envoltura de papel seda", "Lazo de satén"],
  },
  {
    id: 7,
    nombre: "Bouquet Romántico Pastel",
    precio: 52.0,
    categoria: "ocasiones",
    subcategoria: "Aniversario",
    imagen: unsplash("1533038590840-1cde6e668a91"),
    descripcion: "Rosas de jardín en tonos crema y rosa, arregladas en florero para celebrar su historia.",
    etiqueta: "Aniversario",
    popular: false,
    detalles: ["Rosas de jardín", "Florero incluido", "Dedicatoria personalizada"],
  },
  {
    id: 8,
    nombre: "Tulipanes de la Amistad",
    precio: 38.0,
    categoria: "ocasiones",
    subcategoria: "Amistad",
    imagen: unsplash("1561181286-d3fee7d55364"),
    descripcion: "Fresco ramo de tulipanes rosados para agradecer y celebrar a esa persona especial.",
    etiqueta: "Fresco",
    popular: false,
    detalles: ["10 tulipanes", "Envoltura transparente", "Lazo decorativo"],
  },
  {
    id: 9,
    nombre: "Bouquet Silvestre Kraft",
    precio: 30.0,
    categoria: "ocasiones",
    subcategoria: "Amistad",
    imagen: unsplash("1520763185298-1b434c919102"),
    descripcion: "Bouquet campestre con girasol, flores silvestres y eucalipto en envoltura kraft.",
    etiqueta: "Natural",
    popular: true,
    detalles: ["Flores silvestres", "Eucalipto aromático", "Etiqueta para mensaje"],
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
  ocasiones: ["Amor y Romance", "Cumpleaños", "Aniversario", "Amistad"],
  funebre: ["Coronas", "Cruces", "Arreglos sobrios"],
  detalles: ["Chocolates", "Peluches", "Globos"],
};

/** Tarjetas de acceso rápido (Home) */
export const MAIN_CATEGORIES = [
  {
    id: "ocasiones",
    path: "/ocasiones",
    title: "Ocasiones",
    description: "Amor, cumpleaños, aniversarios y amistad: flores para cada celebración.",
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
