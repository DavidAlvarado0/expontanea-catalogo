import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Ocasiones from './pages/Ocasiones';
import Funebre from './pages/Funebre';
import Detalles from './pages/Detalles';
import Nosotros from './pages/Nosotros';
import Contacto from './pages/Contacto';
import Buscar from './pages/Buscar';
import NotFound from './pages/NotFound';
import './App.css';

/** Estructura común a todas las páginas */
function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/ocasiones" element={<Ocasiones />} />
          <Route path="/funebre" element={<Funebre />} />
          <Route path="/detalles" element={<Detalles />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
