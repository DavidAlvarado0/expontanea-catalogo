import { MapPin } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_BASE_URL } from '../data/businessInfo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

/** Barra superior minimalista: Instagram · Ubicación · WhatsApp */
export default function TopBar() {
  return (
    <div className="bg-brand text-white text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        {/* Izquierda: Instagram */}
        <a
          href={BUSINESS_INFO.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium hover:text-white/80 transition-colors"
          aria-label="Instagram de Expontanea"
          title="Síguenos en Instagram"
        >
          <InstagramIcon className="w-4 h-4" />
          <span className="hidden sm:inline">Instagram</span>
        </a>

        {/* Centro o Derecha: Texto discreto con icono de ubicación (Google Maps) */}
        <a
          href={BUSINESS_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-white/95 hover:text-white/80 transition-colors"
          title="Ver ubicación en Google Maps"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>{BUSINESS_INFO.city}</span>
        </a>

        {/* Derecha: WhatsApp de pedidos */}
        <a
          href={WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold hover:text-white/80 transition-colors"
          aria-label={`WhatsApp ${BUSINESS_INFO.whatsappPhone}`}
          title="Pedidos por WhatsApp"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span className="hidden min-[400px]:inline">{BUSINESS_INFO.whatsappPhone}</span>
        </a>
      </div>
    </div>
  );
}
