import { products } from "@/data/products";
import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";

export const metadata = {
  title: "Products | Golden Fruit",
};

export default function ProductsPage() {
  return (
    <section className="px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          center
          badge="Our Products"
          title="Egyptian fruits, ready for the world"
          description="Browse our full range and check the season calendar to plan your orders."
          className="mb-14"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}