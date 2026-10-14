import PageHeader from '../components/PageHeader';
import CatalogView from '../components/CatalogView';
import { PRODUCTS, SUBCATEGORIES } from '../data/products';

const products = PRODUCTS.filter((p) => p.categoria === 'detalles');

export default function Detalles() {
  return (
    <>
      <PageHeader
        title="Detalles y Complementos"
        breadcrumb="Detalles"
        subtitle="Chocolates, peluches y globos para completar tu arreglo o sorprender por sí solos."
      />
      <CatalogView products={products} filters={SUBCATEGORIES.detalles} />
    </>
  );
}

