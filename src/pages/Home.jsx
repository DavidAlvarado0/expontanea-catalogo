import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Flower2, HeartHandshake, MessageCircle } from 'lucide-react';
import { MAIN_CATEGORIES, PRODUCTS, HERO_IMAGE, FALLBACK_IMAGE } from '../data/products';
import { getWhatsAppGeneralUrl } from '../data/businessInfo';
import ProductCard from '../components/ProductCard';

const BENEFITS = [
  {
    Icon: Truck,
    title: 'Entrega puntual en San Miguel',
    text: 'Llevamos tu pedido a domicilio, oficinas, hospitales y funerarias, incluso el mismo día.',
  },
  {
    Icon: Flower2,
    title: 'Flores 100% frescas',
    text: 'Trabajamos con flores de corte diario para que cada arreglo luzca impecable por más tiempo.',
  },
  {
    Icon: HeartHandshake,
    title: 'Atención personalizada',
    text: 'Te asesoramos por WhatsApp para elegir el detalle ideal y personalizar tu dedicatoria.',
  },
];

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.popular).slice(0, 4);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative bg-brand text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-14 lg:py-16">
          <div className="relative z-10 lg:col-span-7 text-center lg:text-left">
            <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.25em] text-white/85 mb-3 sm:mb-4">
              Floristería en San Miguel, El Salvador
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1]">
              Detalles que nacen <br className="hidden sm:block" />
              <em className="font-normal italic">del corazón</em>
            </h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-white/90 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Arreglos florales frescos, coronas y detalles especiales diseñados a mano para expresar lo que
              las palabras no alcanzan.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
              <Link
                to="/ocasiones"
                className="inline-flex items-center gap-2 bg-white text-brand hover:bg-gray-50 px-6 py-3 rounded-full font-semibold text-sm shadow-lg transition-colors"
              >
                Ver catálogo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppGeneralUrl('un arreglo personalizado')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/70 hover:bg-white/10 text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Asesoría por WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-sm lg:col-span-5 lg:max-w-[410px]">
            <div className="absolute -inset-4 rounded-[2rem] border border-white/25 hidden lg:block" />
            <img
              src={HERO_IMAGE}
              alt="Arreglo floral de Floristería Expontanea"
              onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
              className="relative w-full aspect-[2/3] object-cover rounded-[1.75rem] shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* ───────── Categorías ───────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">Explora por categoría</h2>
          <p className="mt-3 text-gray-600">Encuentra el arreglo perfecto para cada momento.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MAIN_CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={c.path}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
            >
              <img
                src={c.imagen}
                alt={c.title}
                loading="lazy"
                onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/85 via-gray-900/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-bold">{c.title}</h3>
                <p className="mt-1.5 text-sm text-white/85">{c.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold bg-brand px-4 py-2 rounded-full group-hover:gap-3 transition-all">
                  Ver productos <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Beneficios ───────── */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map(({ Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center shrink-0 shadow-sm">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Destacados ───────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">Los más pedidos</h2>
            <p className="mt-2 text-gray-600">Favoritos de nuestros clientes en San Miguel.</p>
          </div>
          <Link to="/ocasiones" className="inline-flex items-center gap-1.5 text-brand font-semibold text-sm hover:gap-2.5 transition-all">
            Ver todo el catálogo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

