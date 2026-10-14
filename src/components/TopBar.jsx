import { Phone, Mail, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export default function TopBar() {
  return (
    <div className="bg-brand text-white text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-1.5 md:gap-4">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
          <a
            href={`tel:${BUSINESS_INFO.whatsappPhoneRaw}`}
            className="inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="font-medium">{BUSINESS_INFO.whatsappPhone}</span>
          </a>
          <a
            href={`tel:${BUSINESS_INFO.localPhoneRaw}`}
            className="inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="font-medium">{BUSINESS_INFO.localPhone}</span>
          </a>
          <a
            href={`mailto:${BUSINESS_INFO.email}`}
            className="hidden sm:inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{BUSINESS_INFO.email}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-white/95">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>{BUSINESS_INFO.schedule}</span>
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>{BUSINESS_INFO.city}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
