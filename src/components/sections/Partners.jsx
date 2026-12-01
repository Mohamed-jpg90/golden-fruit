import { site } from "@/data/site";

export default function Partners() {
  return (
    <section className="px-6 py-12 md:py-16">
      <p className="mb-8 text-center text-sm text-body">
        Trusted by leading retailers and importers
      </p>

      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-12 gap-y-6 md:justify-between">
        {site.partners.map((name) => (
          // Replace with: <Image src="/images/partners/xxx.svg" alt={name} width={120} height={32} />
          <span
            key={name}
            className="text-lg font-semibold tracking-wide text-heading/60"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}