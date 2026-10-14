import { Link } from 'react-router-dom';
import { Flower2 } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="w-16 h-16 mx-auto rounded-full bg-brand-50 text-brand flex items-center justify-center">
        <Flower2 className="w-8 h-8" />
      </div>
      <h1 className="mt-6 font-serif text-4xl font-bold text-gray-900">Página no encontrada</h1>
      <p className="mt-3 text-gray-600">La página que buscas no existe o fue movida.</p>
      <Link
        to="/"
        className="mt-8 inline-block bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors"
      >
        Volver al inicio
      </Link>
    </section>
  );
}

