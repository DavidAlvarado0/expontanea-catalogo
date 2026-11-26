import { Phone, Mail, MapPin, Clock, Navigation, Wallet, Landmark, Banknote, CreditCard, Heart } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from '../components/SocialIcons';
import { BUSINESS_INFO, WHATSAPP_BASE_URL, getWhatsAppGeneralUrl } from '../data/businessInfo';

const PAYMENT_ICONS = [Landmark, Banknote, CreditCard];

/** Redes activas (sin Facebook) */
const SOCIAL_LINKS = [
  {
    href: BUSINESS_INFO.socials.instagram,
    label: 'Instagram',
    Icon: InstagramIcon,
    className: 'bg-brand-50 text-brand hover:bg-brand hover:text-white',
  },
  {
    href: BUSINESS_INFO.socials.tiktok,
    label: 'TikTok',
    Icon: TikTokIcon,
    className: 'bg-gray-900 text-white hover:bg-gray-700',
  },
  {
    href: WHATSAPP_BASE_URL,
    label: 'WhatsApp',
    Icon: WhatsAppIcon,
    className: 'bg-whatsapp text-white hover:bg-whatsapp-hover',
  },
];

export default function Contacto() {
  const cards = [
    {
      Icon: Phone,
      title: 'Teléfonos',
      content: (
        <>
          <a
            href={getWhatsAppGeneralUrl('un pedido')}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-brand"
          >
            Pedidos / WhatsApp: <strong className="text-gray-900">{BUSINESS_INFO.whatsappPhone}</strong>
          </a>
          <a href={`tel:${BUSINESS_INFO.mobilePhoneRaw}`} className="block hover:text-brand">
            Móvil: <strong className="text-gray-900">{BUSINESS_INFO.mobilePhone}</strong>
          </a>
          <a href={`tel:${BUSINESS_INFO.localPhoneRaw}`} className="block hover:text-brand">
            Fijo: <strong className="text-gray-900">{BUSINESS_INFO.localPhone}</strong>
          </a>
        </>
      ),
    },
    {
      Icon: Mail,
      title: 'Correo',
      content: (
        <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-brand break-all">
          {BUSINESS_INFO.email}
        </a>
      ),
    },
    {
      Icon: MapPin,
      title: 'Ubicación',
      content: (
        <>
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-brand transition-colors"
            title="Ver ubicación en Google Maps"
          >
            {BUSINESS_INFO.address}
          </a>
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-brand font-semibold hover:underline"
          >
            <Navigation className="w-3.5 h-3.5" /> Cómo llegar
          </a>
        </>
      ),
    },
    {
      Icon: Heart,
      title: 'Redes sociales',
      content: (
        <div className="flex flex-wrap gap-2.5 pt-1">
          {SOCIAL_LINKS.map(({ href, label, Icon: SocialIcon, className }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${className}`}
            >
              <SocialIcon className="w-4 h-4" />
              {label}
            </a>
          ))}
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Contacto"
        subtitle="Estamos para ayudarte a elegir el detalle perfecto. Escríbenos, llámanos o visítanos en nuestro taller."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-5 gap-8">
        {/* Información */}
        <div className="lg:col-span-2 space-y-5">
          {/* WhatsApp destacado */}
          <div className="rounded-3xl bg-brand text-white p-7 shadow-lg">
            <h2 className="font-serif text-2xl font-bold">¿Listo para hacer tu pedido?</h2>
            <p className="mt-2 text-white/90 text-sm">
              La forma más rápida de pedir es por WhatsApp. Te respondemos en minutos durante nuestro horario.
            </p>
            <a
              href={getWhatsAppGeneralUrl('hacer un pedido')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white py-3.5 rounded-xl font-bold shadow-md transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Escribir por WhatsApp
            </a>
          </div>

          {cards.map(({ Icon, title, content }) => (
            <div key={title} className="flex gap-4 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <h3 className="font-semibold text-gray-900 text-base">{title}</h3>
                {content}
              </div>
            </div>
          ))}
        </div>

        {/* Horarios + Mapa */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand" />
              <h3 className="font-semibold text-gray-900 text-lg">Horarios de atención</h3>
            </div>
            <dl className="mt-4 divide-y divide-gray-200">
              {BUSINESS_INFO.scheduleDetail.map(({ days, hours }) => (
                <div key={days} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-gray-600">{days}</dt>
                  <dd className="font-semibold text-gray-900 text-right">{hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-brand" />
              <h3 className="font-semibold text-gray-900 text-lg">Métodos de pago</h3>
            </div>
            <ul className="mt-4 space-y-3 text-sm text-gray-700">
              {BUSINESS_INFO.paymentMethods.map((m, i) => {
                const Icon = PAYMENT_ICONS[i] || Banknote;
                return (
                  <li key={m} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="pt-1.5">{m}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-[4/3] lg:aspect-auto lg:h-[380px]">
            <iframe
              title="Ubicación de Floristería Expontanea"
              src={BUSINESS_INFO.mapsEmbed}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

