import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, MessageCircle, Phone, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppGeneralUrl } from '../data/businessInfo';
import { OCASIONES_MENU } from '../data/products';

const NAV_LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/ocasiones', label: 'Ocasiones', children: OCASIONES_MENU },
  { to: '/funebre', label: 'Condolencias y Fúnebre' },
  { to: '/detalles', label: 'Detalles y Complementos' },
  { to: '/nosotros', label: 'Sobre Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

/**
 * Formulario de búsqueda: redirige a /buscar?q=...
 * Se monta con `key={initialQuery}` para reflejar la búsqueda actual de la URL.
 */
function SearchForm({ className = '', inputClassName = '', initialQuery = '', onSubmitted }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/buscar?q=${encodeURIComponent(q)}`);
    onSubmitted?.();
  };

  return (
    <form onSubmit={handleSubmit} role="search" className={className}>
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar rosas, coronas, peluches..."
          aria-label="Buscar productos"
          className={`w-full pl-10 pr-20 py-2.5 bg-gray-50 text-sm rounded-full border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/15 transition-all ${inputClassName}`}
        />
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-brand hover:bg-brand-dark text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors"
        >
          Buscar
        </button>
      </div>
    </form>
  );
}

const linkClass = ({ isActive }) =>
  `relative px-3 py-2 text-[14px] font-medium transition-colors ${
    isActive
      ? 'text-brand after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand'
      : 'text-gray-700 hover:text-brand'
  }`;

const mobileLinkClass = ({ isActive }) =>
  `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
    isActive ? 'bg-brand text-white' : 'text-gray-700 hover:bg-brand-50 hover:text-brand'
  }`;

const subLinkClass = (isActive) =>
  `block px-4 py-2.5 text-sm transition-colors ${
    isActive ? 'text-brand font-semibold bg-brand-50' : 'text-gray-700 hover:text-brand hover:bg-brand-50'
  }`;

export default function Navbar() {
  const location = useLocation();
  // El menú queda "abierto" solo para la ruta en que se abrió: al navegar se cierra solo.
  const [openOnPath, setOpenOnPath] = useState(null);
  const mobileOpen = openOnPath === location.pathname;
  const setMobileOpen = (open) => setOpenOnPath(open ? location.pathname : null);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  // Submenú "Ocasiones" en el drawer: por defecto se expande si estamos en /ocasiones
  const [ocasionesToggle, setOcasionesToggle] = useState(null);
  const ocasionesOpen = ocasionesToggle ?? location.pathname === '/ocasiones';

  // Filtro activo (?filtro=) para resaltar la ocasión actual en los submenús
  const activeFiltro =
    location.pathname === '/ocasiones' ? new URLSearchParams(location.search).get('filtro') : null;

  // Cierra el dropdown de escritorio (abierto por focus) tras elegir una opción
  const closeDropdown = (e) => e.currentTarget.blur();

  // Texto actual de búsqueda (si estamos en /buscar) para precargar el input
  const currentQuery =
    location.pathname === '/buscar' ? new URLSearchParams(location.search).get('q') || '' : '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Bloquea el scroll del body con el menú abierto
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b border-gray-100 transition-shadow ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-36 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" aria-label="Expontanea - Inicio">
            {!logoError ? (
              <img
                src="/images/logo.png"
                alt="Floristería Expontanea"
                onError={() => setLogoError(true)}
                className="h-24 md:h-36 w-auto object-contain"
              />
            ) : (
              <div className="h-24 md:h-36 flex items-center px-1">
                <span className="font-serif text-2xl sm:text-[26px] font-bold tracking-tight text-gray-900 leading-none">
                  Expontanea
                </span>
              </div>
            )}
          </Link>

          {/* Búsqueda (desktop) */}
          <SearchForm key={currentQuery} initialQuery={currentQuery} className="hidden md:block flex-1 max-w-sm" />

          {/* Botón hamburguesa */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2.5 rounded-xl text-gray-700 hover:text-brand hover:bg-brand-50 transition-colors"
            aria-label="Abrir menú"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Búsqueda (móvil) */}
        <SearchForm key={currentQuery} initialQuery={currentQuery} className="md:hidden pb-3" inputClassName="text-xs py-2" />

        {/* Enlaces (desktop): segunda fila para que los nombres completos quepan sin desbordar */}
        <nav
          className="hidden lg:flex items-center justify-center gap-1 h-12 border-t border-gray-100"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((l) =>
            l.children ? (
              <div key={l.to} className="relative group">
                <NavLink
                  to={l.to}
                  aria-haspopup="true"
                  className={(state) => `${linkClass(state)} inline-flex items-center gap-1`}
                >
                  {l.label}
                  <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                </NavLink>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-60 z-50 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-200">
                  <ul className="bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden" aria-label={l.label}>
                    {l.children.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} onClick={closeDropdown} className={subLinkClass(activeFiltro === c.filtro)}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            )
          )}
        </nav>
      </div>

      {/* Drawer móvil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl flex flex-col p-6 overflow-y-auto animate-slideLeft">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <span className="font-serif text-xl font-bold text-gray-900">
                Expontanea
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="py-4 space-y-1" aria-label="Navegación móvil">
              {NAV_LINKS.map((l) =>
                l.children ? (
                  <div key={l.to}>
                    <div className="flex items-center gap-1">
                      <NavLink
                        to={l.to}
                        onClick={() => setMobileOpen(false)}
                        className={(state) => `flex-1 ${mobileLinkClass(state)}`}
                      >
                        {l.label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setOcasionesToggle(!ocasionesOpen)}
                        className="p-3 rounded-xl text-gray-500 hover:text-brand hover:bg-brand-50 transition-colors"
                        aria-expanded={ocasionesOpen}
                        aria-controls="mobile-submenu-ocasiones"
                        aria-label={ocasionesOpen ? 'Ocultar ocasiones' : 'Mostrar ocasiones'}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${ocasionesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    {ocasionesOpen && (
                      <ul
                        id="mobile-submenu-ocasiones"
                        className="mt-1 ml-4 pl-2 border-l-2 border-brand-100 space-y-0.5"
                      >
                        {l.children.map((c) => (
                          <li key={c.to}>
                            <Link
                              to={c.to}
                              onClick={() => setMobileOpen(false)}
                              className={`rounded-lg ${subLinkClass(activeFiltro === c.filtro)}`}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.end}
                    onClick={() => setMobileOpen(false)}
                    className={mobileLinkClass}
                  >
                    {l.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="mt-auto pt-6 border-t border-gray-100 space-y-3">
              <a
                href={getWhatsAppGeneralUrl('un pedido')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white py-3 rounded-xl font-semibold text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Escribir por WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS_INFO.whatsappPhoneRaw}`}
                className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-brand" />
                Llamar: {BUSINESS_INFO.whatsappPhone}
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
