import { getProducts } from "@/src/catalog/application/get-products.action";
import { CardProduct } from "@/src/catalog/presentation/components/CardProduct";

interface Props {
  params: Promise<{ category: string }>;
}

async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const products = await getProducts(category);

  return (
    <section
      aria-label="Catálogo de productos"
      className="grid grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
      {products.map((product) => (
        <CardProduct key={product.id} product={product} />
      ))}
    </section>
  );
}

export default CategoryPage;
