import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Encabezado consistente para las páginas internas */
export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <section className="bg-brand-50 border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <nav className="flex items-center gap-1 text-xs text-gray-500 mb-3" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-brand">Inicio</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-brand font-medium">{breadcrumb || title}</span>
        </nav>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-gray-600 text-base sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}

