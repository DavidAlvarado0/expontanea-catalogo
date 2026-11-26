import { Link } from 'react-router-dom';
import {
  Flower2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Landmark,
  Banknote,
  CreditCard,
  Heart,
} from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_BASE_URL, getWhatsAppGeneralUrl } from '../data/businessInfo';
import { OCASIONES_MENU } from '../data/products';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

const PAYMENT_ICONS = [Landmark, Banknote, CreditCard];

const footerLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/ocasiones', label: 'Ocasiones', children: OCASIONES_MENU },
  { to: '/funebre', label: 'Condolencias y Fúnebre' },
  { to: '/detalles', label: 'Detalles y Complementos' },
  { to: '/nosotros', label: 'Sobre Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Footer() {
  const socials = [
    { href: BUSINESS_INFO.socials.instagram, label: 'Instagram', Icon: InstagramIcon },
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
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white flex items-center justify-center transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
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
                  {l.children && (
                    <ul className="mt-2 ml-1 pl-3 border-l-2 border-brand-100 space-y-1.5" aria-label={l.label}>
                      {l.children.map((c) => (
                        <li key={c.to}>
                          <Link to={c.to} className="text-gray-500 hover:text-brand transition-colors">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-gray-900 mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <span>
                  Pedidos (WhatsApp):{' '}
                  <a
                    href={getWhatsAppGeneralUrl('un pedido')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-gray-800 hover:text-brand"
                  >
                    {BUSINESS_INFO.whatsappPhone}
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
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand transition-colors"
                  title="Ver ubicación en Google Maps"
                >
                  {BUSINESS_INFO.address}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <ul className="space-y-0.5">
                  {BUSINESS_INFO.scheduleDetail.map(({ days, hours }) => (
                    <li key={days}>
                      <span className="font-medium text-gray-800">{days}:</span> {hours}
                    </li>
                  ))}
                </ul>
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
            Hecho con <Heart className="w-3.5 h-3.5 text-brand fill-brand" /> por {BUSINESS_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
