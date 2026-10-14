import { Link } from 'react-router-dom';
import { Heart, Sparkles, Clock, Award, MapPin, MessageCircle, Truck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { BUSINESS_INFO, getWhatsAppGeneralUrl } from '../data/businessInfo';
import { ABOUT_IMAGE, FALLBACK_IMAGE } from '../data/products';

const VALUES = [
  {
    Icon: Sparkles,
    title: 'Frescura',
    text: 'Trabajamos directamente con cultivadores para garantizar tallos firmes, pétalos vivos y máxima duración.',
  },
  {
    Icon: Clock,
    title: 'Puntualidad',
    text: 'Transportamos cada arreglo con cuidado para que llegue intacto y a tiempo a su destino.',
  },
  {
    Icon: Heart,
    title: 'Diseño artesanal',
    text: 'Cada ramo se confecciona a mano, cuidando la armonía de colores, texturas y envolturas.',
  },
  {
    Icon: Award,
    title: 'Cercanía',
    text: 'Te asesoramos en dedicatorias, combinaciones y cuidados para conservar tus flores por más tiempo.',
  },
];

export default function Nosotros() {
  return (
    <>
      <PageHeader
        title="Sobre Nosotros"
        breadcrumb="Nosotros"
        subtitle="Una floristería migueleña que convierte sentimientos en flores."
      />

      {/* Historia */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative max-w-md mx-auto w-full">
          <img
            src={ABOUT_IMAGE}
            alt="Taller de Floristería Expontanea"
            onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
            className="w-full aspect-[4/5] object-cover rounded-3xl shadow-xl"
          />
          <div className="absolute -bottom-6 -right-4 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center font-serif font-bold text-xl">
              +8
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">Años de trayectoria</p>
              <p className="text-xs text-gray-500">en San Miguel, El Salvador</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-brand bg-brand-50 px-3 py-1 rounded-full">
            <Heart className="w-3.5 h-3.5 fill-brand" />
            Nuestra historia
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Creando recuerdos inolvidables a través de las flores
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              En <strong className="text-gray-900">{BUSINESS_INFO.name}</strong> nacimos con una misión clara:
              convertir los sentimientos más puros en arreglos florales que cautiven a primera vista y perduren en la
              memoria.
            </p>
            <p>
              Desde nuestro taller en el corazón de <strong className="text-gray-900">San Miguel</strong>,
              seleccionamos diariamente las flores más frescas y cuidamos cada detalle con la dedicación que solo un
              florista apasionado puede brindar. Acompañamos celebraciones, aniversarios y también los momentos de
              despedida, siempre con respeto y calidez.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={getWhatsAppGeneralUrl('conocer más sobre su catálogo')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Hablar con un florista
            </a>
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 border border-gray-300 hover:border-brand hover:text-brand text-gray-700 px-6 py-3 rounded-full text-sm font-semibold transition-colors"
            >
              Visítanos
            </Link>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="font-serif text-3xl font-bold text-gray-900 text-center">Nuestros valores</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ Icon, title, text }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cobertura */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-brand text-white rounded-3xl p-8 sm:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex items-center gap-2 text-white/85 text-sm font-semibold uppercase tracking-wider">
              <Truck className="w-4 h-4" /> Cobertura local
            </div>
            <h2 className="mt-3 font-serif text-3xl font-bold">Entregamos en San Miguel y alrededores</h2>
            <p className="mt-3 text-white/90">
              Envíos a domicilio, oficinas, hospitales y funerarias. Consulta por zonas no listadas: ¡seguro
              encontramos la forma de llegar!
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {BUSINESS_INFO.coverage.map((zone) => (
              <li
                key={zone}
                className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 px-3 py-1.5 rounded-full text-sm"
              >
                <MapPin className="w-3.5 h-3.5" />
                {zone}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

