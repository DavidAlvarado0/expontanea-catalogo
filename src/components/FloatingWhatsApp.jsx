import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { getWhatsAppGeneralUrl } from '../data/businessInfo';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Tooltip bubble */}
      {showTooltip && (
        <div className="mb-2.5 hidden sm:flex items-center gap-2 bg-white text-gray-800 text-xs py-2 px-3.5 rounded-2xl shadow-xl border border-gray-100">
          <span className="w-2 h-2 rounded-full bg-whatsapp animate-ping"></span>
          <span className="font-semibold text-gray-800">¿Dudas con tu arreglo?</span>
          <span className="text-gray-500">¡Escríbenos!</span>
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            className="text-gray-400 hover:text-gray-600 ml-1 p-0.5"
            title="Cerrar mensaje"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={getWhatsAppGeneralUrl("asesoría rápida")}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 group focus:outline-none focus:ring-4 focus:ring-whatsapp/40"
        title="Chatear por WhatsApp con Floristería Expontanea"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
}
