import PageHeader from '../components/PageHeader';
import CatalogView from '../components/CatalogView';
import { PRODUCTS, SUBCATEGORIES } from '../data/products';

const products = PRODUCTS.filter((p) => p.categoria === 'ocasiones');

export default function Ocasiones() {
  return (
    <>
      <PageHeader
        title="Ocasiones"
        subtitle="Flores para celebrar el amor, los cumpleaños, los aniversarios y la amistad. Filtra por ocasión y pide en segundos por WhatsApp."
      />
      <CatalogView products={products} filters={SUBCATEGORIES.ocasiones} />
    </>
  );
}

