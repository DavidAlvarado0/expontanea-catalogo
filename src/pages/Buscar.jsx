import { useCallback, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { searchProducts, MAIN_CATEGORIES } from '../data/products';

export default function Buscar() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const results = useMemo(() => searchProducts(query), [query]);
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <>
      <PageHeader
        title={query ? `Resultados para “${query}”` : 'Buscar productos'}
        breadcrumb="Búsqueda"
        subtitle={
          query
            ? `${results.length} ${results.length === 1 ? 'producto encontrado' : 'productos encontrados'}`
            : 'Usa la barra de búsqueda para encontrar flores, coronas o detalles.'
        }
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} onView={setSelected} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-3xl">
            <SearchX className="w-12 h-12 text-brand mx-auto" />
            <p className="mt-4 text-gray-700 font-medium">No encontramos productos que coincidan.</p>
            <p className="text-sm text-gray-500">Prueba con otra palabra o explora nuestras categorías:</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {MAIN_CATEGORIES.map((c) => (
                <Link
                  key={c.id}
                  to={c.path}
                  className="px-5 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors"
                >
                  {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {selected && <ProductModal product={selected} onClose={closeModal} />}
    </>
  );
}

