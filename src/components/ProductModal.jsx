import { useEffect, useState } from 'react';
import { X, MessageCircle, Check, Tag } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../data/businessInfo';
import { CATEGORY_LABELS, FALLBACK_IMAGE } from '../data/products';

export default function ProductModal({ product, onClose }) {
  const [dedicationText, setDedicationText] = useState('');

  // Cerrar con Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!product) return null;

  const whatsappUrl = getWhatsAppOrderUrl(
    product.nombre,
    product.precio.toFixed(2),
    dedicationText ? `Dedicatoria: "${dedicationText}"` : ''
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.nombre}
        className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-gray-100 text-gray-700 flex items-center justify-center shadow-sm"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:w-1/2 bg-gray-100 h-64 md:h-auto">
          <img
            src={product.imagen}
            alt={product.nombre}
            onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:w-1/2 p-6 sm:p-7 flex flex-col overflow-y-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
            <Tag className="w-3.5 h-3.5" />
            {CATEGORY_LABELS[product.categoria]} · {product.subcategoria}
          </span>
          <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900 leading-tight">
            {product.nombre}
          </h3>
          <p className="mt-2 text-2xl font-extrabold text-gray-900">
            ${product.precio.toFixed(2)} <span className="text-xs font-medium text-gray-400">USD</span>
          </p>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">{product.descripcion}</p>

          {product.detalles?.length > 0 && (
            <ul className="mt-4 pt-4 border-t border-gray-100 space-y-1.5">
              {product.detalles.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-brand shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 pt-4 border-t border-gray-100">
            <label htmlFor="modal-dedication" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Dedicatoria para la tarjeta (opcional)
            </label>
            <input
              id="modal-dedication"
              type="text"
              value={dedicationText}
              onChange={(e) => setDedicationText(e.target.value)}
              placeholder="Ej: Con todo mi cariño..."
              className="w-full text-sm px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
            />
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white py-3 rounded-xl font-bold text-sm shadow-md transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Pedir por WhatsApp
          </a>
          <p className="mt-2 text-center text-[11px] text-gray-400">
            Entregas en San Miguel y alrededores · Confirmación directa
          </p>
        </div>
      </div>
    </div>
  );
}
