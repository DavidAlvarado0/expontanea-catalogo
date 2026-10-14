import { Link } from 'react-router-dom';
import {
  Flower2,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Landmark,
  Banknote,
  Link2,
  Heart,
} from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppGeneralUrl } from '../data/businessInfo';

const CURRENT_YEAR = new Date().getFullYear();

const PAYMENT_ICONS = [Landmark, Banknote, Link2];

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
  </svg>
);

const TikTokIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const footerLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/ocasiones', label: 'Ocasiones' },
  { to: '/funebre', label: 'Condolencias y Fúnebre' },
  { to: '/detalles', label: 'Detalles y Complementos' },
  { to: '/nosotros', label: 'Sobre Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Footer() {
  const socials = [
    { href: BUSINESS_INFO.socials.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: BUSINESS_INFO.socials.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: BUSINESS_INFO.socials.tiktok, label: 'TikTok', Icon: TikTokIcon },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Marca */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center text-white">
                <Flower2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-gray-900">Expontanea</span>
                <span className="block text-[10px] tracking-widest uppercase font-semibold text-brand">
                  Floristería &amp; Detalles
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm">
              Arreglos florales frescos y detalles memorables en San Miguel, El Salvador. Diseñamos cada
              pedido con dedicación para que tu mensaje llegue directo al corazón.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-9 h-9 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-brand hover:border-brand hover:text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <a
                href={getWhatsAppGeneralUrl('consulta general')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-gray-900 mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-brand transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-gray-900 mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <span>
                  <a href={`tel:${BUSINESS_INFO.whatsappPhoneRaw}`} className="hover:text-brand">
                    {BUSINESS_INFO.whatsappPhone}
                  </a>{' '}
                  ·{' '}
                  <a href={`tel:${BUSINESS_INFO.localPhoneRaw}`} className="hover:text-brand">
                    {BUSINESS_INFO.localPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-brand break-all">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <span>{BUSINESS_INFO.schedule}</span>
              </li>
            </ul>
          </div>

          {/* Formas de pago */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-gray-900 mb-4">Formas de pago</h4>
            <ul className="space-y-2.5 text-sm">
              {BUSINESS_INFO.paymentMethods.map((m, i) => {
                const Icon = PAYMENT_ICONS[i] || Banknote;
                return (
                  <li key={m} className="flex items-start gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-brand-50 text-brand flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="pt-1">{m}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p className="text-center sm:text-left">
            © {CURRENT_YEAR} <strong className="text-gray-800">{BUSINESS_INFO.name}</strong>. Todos los derechos
            reservados. San Miguel, El Salvador.
          </p>
          <p className="inline-flex items-center gap-1">
            Hecho con <Heart className="w-3.5 h-3.5 text-brand fill-brand" /> por Floristería Expontanea
          </p>
        </div>
      </div>
    </footer>
  );
}
