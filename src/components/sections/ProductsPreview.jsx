import { products } from "@/data/products";
import SectionTitle from "@/components/ui/SectionTitle";
import ProductCard from "@/components/ui/ProductCard";
import Button from "@/components/ui/Button";

export default function ProductsPreview() {
  return (
    <section className="bg-alt px-6 py-16 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle
            badge="Our Products"
            title="Fresh picks from every season"
            description="Every fruit is carefully selected, graded and packed to reach your market at its best."
          />
          <Button href="/products" variant="dark" className="self-start">
            View all products
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}