import { MessageCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CatalogView from '../components/CatalogView';
import { PRODUCTS, SUBCATEGORIES } from '../data/products';
import { getWhatsAppGeneralUrl } from '../data/businessInfo';

const products = PRODUCTS.filter((p) => p.categoria === 'funebre');

export default function Funebre() {
  return (
    <>
      <PageHeader
        title="Condolencias y Fúnebre"
        breadcrumb="Fúnebre"
        subtitle="Coronas, cruces y arreglos sobrios para acompañar con respeto. Entrega prioritaria en funerarias, capillas e iglesias de San Miguel."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-gray-50 border border-gray-200 rounded-2xl p-5">
          <p className="text-sm text-gray-700">
            <strong className="text-gray-900">¿Necesitas una entrega urgente?</strong> Escríbenos con el nombre de la
            funeraria y el horario; coordinamos el envío y la cinta con tu mensaje.
          </p>
          <a
            href={getWhatsAppGeneralUrl('un arreglo fúnebre urgente')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            Atención inmediata
          </a>
        </div>
      </div>

      <CatalogView products={products} filters={SUBCATEGORIES.funebre} />
    </>
  );
}

