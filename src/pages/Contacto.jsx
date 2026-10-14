import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BUSINESS_INFO, getWhatsAppGeneralUrl } from '../data/businessInfo';

export default function Contacto() {
  const cards = [
    {
      Icon: Phone,
      title: 'Teléfonos',
      content: (
        <>
          <a href={`tel:${BUSINESS_INFO.whatsappPhoneRaw}`} className="block hover:text-brand">
            Móvil / WhatsApp: <strong className="text-gray-900">{BUSINESS_INFO.whatsappPhone}</strong>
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
          <p>{BUSINESS_INFO.address}</p>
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
              <MessageCircle className="w-5 h-5" />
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
                <div key={days} className="flex justify-between py-3 text-sm">
                  <dt className="text-gray-600">{days}</dt>
                  <dd className="font-semibold text-gray-900">{hours}</dd>
                </div>
              ))}
            </dl>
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

