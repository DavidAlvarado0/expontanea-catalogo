import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

const SORTS = {
  destacados: { label: 'Destacados', fn: (a, b) => Number(b.popular) - Number(a.popular) },
  'precio-asc': { label: 'Precio: menor a mayor', fn: (a, b) => a.precio - b.precio },
  'precio-desc': { label: 'Precio: mayor a menor', fn: (a, b) => b.precio - a.precio },
};

/**
 * Grilla de productos con filtros por subcategoría (sincronizados con ?filtro= en la URL)
 * y ordenamiento. Reutilizada por Ocasiones, Fúnebre y Detalles.
 */
export default function CatalogView({ products, filters = [], emptyMessage = 'No hay productos disponibles.' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('destacados');
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const activeFilter = filters.includes(searchParams.get('filtro')) ? searchParams.get('filtro') : 'Todos';

  const setFilter = (f) => {
    const next = new URLSearchParams(searchParams);
    if (f === 'Todos') next.delete('filtro');
    else next.set('filtro', f);
    setSearchParams(next, { replace: true });
  };

  const visible = useMemo(() => {
    const list = activeFilter === 'Todos' ? products : products.filter((p) => p.subcategoria === activeFilter);
    return [...list].sort(SORTS[sort].fn);
  }, [products, activeFilter, sort]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar productos">
            {['Todos', ...filters].map((f) => {
              const active = f === activeFilter;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    active
                      ? 'bg-brand border-brand text-white shadow-sm'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-brand hover:text-brand'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        )}

        <label className="flex items-center gap-2 text-sm text-gray-600 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-brand" />
          <span className="sr-only sm:not-sr-only">Ordenar:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-white border border-gray-200 rounded-full px-3 py-2 text-sm text-gray-700 focus:outline-none focus:border-brand"
          >
            {Object.entries(SORTS).map(([key, s]) => (
              <option key={key} value={key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="text-sm text-gray-500 mb-5">
        {visible.length} {visible.length === 1 ? 'producto' : 'productos'}
        {activeFilter !== 'Todos' && <> en <strong className="text-gray-800">{activeFilter}</strong></>}
      </p>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onView={setSelected} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl text-gray-500">{emptyMessage}</div>
      )}

      {selected && <ProductModal product={selected} onClose={closeModal} />}
    </section>
  );
}

