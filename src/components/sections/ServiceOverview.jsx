import Image from "next/image";
import Button from "@/components/ui/Button";

const steps = [
  {
    number: "01",
    title: "From the farm",
    text: "Fruit is picked at the right ripeness, straight from our partner farms.",
    image: "/images/farm.jfif",
  },
  {
    number: "02",
    title: "Graded and packed",
    text: "Sorted by size and quality, then packed to your market's requirements.",
    image: "/images/packing.jfif",
  },
  {
    number: "03",
    title: "Shipped on time",
    text: "Cooled, loaded and delivered on a fixed schedule, worldwide.",
    image: "/images/export.jfif",
  },
];

export default function ServiceOverview() {
  return (
    <section className="px-6 py-16 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Top: heading + text */}
        <div className="grid gap-8 md:grid-cols-2 md:items-end md:gap-16">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gold-text">
              Service Overview
            </p>
            <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-heading md:text-5xl">
              Bring the best of the Egyptian harvest to the world
            </h2>
          </div>

          <div className="md:pb-1">
            <p className="mb-6 text-base leading-relaxed text-body">
              Reliable, high-quality produce on a fixed schedule, with flexible
              packing and clear communication from the first order to delivery.
            </p>
            <Button href="/products" variant="dark">
              Explore products
            </Button>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 md:mt-20 md:grid-cols-3 md:gap-6">
          {steps.map((s) => (
            <article key={s.number} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-leaf-tint">
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex items-baseline gap-4 border-t border-line pt-5">
                <span className="text-sm font-medium text-gold-text">{s.number}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-heading">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{s.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}