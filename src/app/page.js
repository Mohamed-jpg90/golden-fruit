import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import ServiceOverview from "@/components/sections/ServiceOverview";
import ProductsPreview from "@/components/sections/ProductsPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <ServiceOverview />
      <ProductsPreview />
    </>
  );
}