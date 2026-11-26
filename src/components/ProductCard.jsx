import { WhatsAppIcon } from './SocialIcons';
import { FALLBACK_IMAGE } from '../data/products';

/**
 * Tarjeta minimalista de producto.
 * @param {object} product Producto del catálogo
 */
export default function ProductCard({ product }) {
  const productName = product.name || product.nombre;
  const whatsappUrl = `https://wa.me/50375289962?text=${encodeURIComponent(
    `Hola Floristería Expontanea, me gustaría solicitar información y precio sobre este arreglo: ${productName}`
  )}`;

  const handleImgError = (e) => {
    if (!e.currentTarget.src.endsWith(FALLBACK_IMAGE)) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 rounded-t-2xl">
        <img
          src={product.imagen}
          alt={productName}
          loading="lazy"
          onError={handleImgError}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-3 sm:p-4">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white py-2.5 px-4 rounded-xl text-sm font-semibold shadow-sm transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          Solicitar información
        </a>
      </div>
    </article>
  );
}

