import { MessageCircle, Eye } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../data/businessInfo';
import { CATEGORY_LABELS, FALLBACK_IMAGE } from '../data/products';

/**
 * Tarjeta reutilizable de producto.
 * @param {object}   product  Producto del catálogo
 * @param {function} onView   (opcional) abre la vista de detalle
 */
export default function ProductCard({ product, onView }) {
  const price = product.precio.toFixed(2);
  const whatsappUrl = getWhatsAppOrderUrl(
    product.nombre,
    price,
    `Categoría: ${CATEGORY_LABELS[product.categoria]} / ${product.subcategoria}`
  );

  const handleImgError = (e) => {
    if (!e.currentTarget.src.endsWith(FALLBACK_IMAGE)) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={product.imagen}
          alt={product.nombre}
          loading="lazy"
          onError={handleImgError}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.etiqueta && (
          <span className="absolute top-3 left-3 bg-white/95 text-brand text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {product.etiqueta}
          </span>
        )}
        {onView && (
          <button
            type="button"
            onClick={() => onView(product)}
            className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1.5 bg-white/95 hover:bg-white text-gray-800 text-xs font-semibold py-2 rounded-xl shadow-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus:opacity-100 focus:translate-y-0 transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            Ver detalles
          </button>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
          {product.subcategoria}
        </span>
        <h3 className="mt-1 font-serif text-lg font-bold text-gray-900 leading-snug">
          {product.nombre}
        </h3>
        <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{product.descripcion}</p>

        <div className="mt-auto pt-4">
          <p className="text-2xl font-extrabold text-gray-900">
            ${price} <span className="text-xs font-medium text-gray-400">USD</span>
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

