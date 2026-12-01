import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Image from "next/image";
export default function ServiceOverview() {
  return (
    <section className="px-6 pb-16 md:px-12 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Text */}
        <div className="md:max-w-md">
          <Badge className="mb-4">Service Overview</Badge>

          <h2 className="mb-5 text-3xl font-normal leading-tight text-heading md:text-4xl">
            Bring the best of Egyptian harvest to the world
          </h2>

          <p className="mb-3 text-sm leading-relaxed text-body">
            Need reliable, high-quality produce on a fixed schedule? Golden Fruit
            delivers a smoother supply chain with flexible packing, clear
            communication, and dependable export.
          </p>
          <p className="mb-7 text-sm leading-relaxed text-body">
            Follow the season calendar to know exactly which products are
            available, and when, for every market you serve.
          </p>

          <Button href="/products" variant="dark">
            Explore products
          </Button>
        </div>

        {/* Image grid: 1 tall + 2 stacked */}
        <div className="grid h-[420px] grid-cols-2 gap-3 md:h-[460px]">
          {/* Tall image */}
          <div className="relative row-span-2 overflow-hidden rounded-2xl bg-leaf-tint">
            <Image src="/images/farm.jfif" alt="" fill className="object-cover" />
          </div>

          {/* Top right */}
          <div className="relative overflow-hidden rounded-2xl bg-alt">
            <Image src="/images/packing.jfif" alt="" fill className="object-cover" />
          </div>

          {/* Bottom right */}
          <div className="relative overflow-hidden rounded-2xl bg-gold/30">
            <Image src="/images/export.jfif" alt="" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}