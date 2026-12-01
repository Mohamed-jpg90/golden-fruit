import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="site-hero px-6 pb-10 pt-36 md:px-12 md:pb-14 md:pt-44">
      {/* Text */}
      <div className="mx-auto max-w-4xl text-center">
        <p className="fade-up mb-6 text-xs font-medium uppercase tracking-[0.3em] text-gold-text">
          Egyptian Fruits &amp; Vegetables
        </p>

        <h1 className="fade-up delay-1 text-5xl font-semibold leading-[1.05] tracking-tight text-heading md:text-7xl">
          Fresh from Egypt&apos;s farms,
          <br className="hidden md:block" /> delivered with care.
        </h1>

        <p className="fade-up delay-2 mx-auto mt-6 max-w-xl text-base leading-relaxed text-body">
          Handpicked, graded and packed for importers and retailers who need
          quality they can rely on, season after season.
        </p>

        <div className="fade-up delay-3 mt-9 flex items-center justify-center gap-6">
          <Button href="/contact" variant="citrus">
            Get a Quote
          </Button>
          <Link
            href="/products"
            className="text-sm font-medium text-heading underline decoration-gold decoration-1 underline-offset-8 transition hover:text-gold-text"
          >
            Explore products
          </Link>
        </div>
      </div>

      {/* Wide image */}
      <div className="fade-up delay-4 mx-auto mt-16 max-w-6xl">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-leaf-tint md:aspect-[21/9]">
          <Image
            src="/images/hero.jfif"
            alt="Fresh Egyptian produce"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Quiet line under the image */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs uppercase tracking-[0.2em] text-body">
          <span>Handpicked</span>
          <span className="h-3 w-px bg-line" />
          <span>Graded</span>
          <span className="h-3 w-px bg-line" />
          <span>Export-ready</span>
        </div>
      </div>
    </section>
  );
}