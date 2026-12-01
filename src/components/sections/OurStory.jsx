import Image from "next/image";
import Button from "@/components/ui/Button";

// Placeholders: replace with the company's real milestones
const milestones = [
  { year: "20XX", text: "Golden Fruit starts with a single farm partnership in Egypt." },
  { year: "20XX", text: "First export shipment to Europe." },
  { year: "20XX", text: "Opens an office in Amsterdam to serve buyers closer to market." },
];

export default function OurStory() {
  return (
    <section className="px-6 py-16 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.9fr_1fr] md:gap-20">
        {/* Image */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-leaf-tint">
          <Image
            src="/images/story.jfif"
            alt="The Golden Fruit story"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gold-text">
            Our Story
          </p>

          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-heading md:text-5xl">
            Rooted in Egyptian soil, built on trust
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-body">
            <p>
              Golden Fruit began with a simple idea: Egyptian produce deserves to
              reach the world exactly as it leaves the farm, fresh, graded with
              care and on time.
            </p>
            <p>
              Today we work hand in hand with growers and buyers to make every
              shipment dependable, season after season.
            </p>
          </div>

          {/* Timeline */}
          <ul className="mt-10 border-t border-line">
            {milestones.map((m, i) => (
              <li
                key={i}
                className="flex gap-6 border-b border-line py-4"
              >
                <span className="w-14 shrink-0 text-sm font-medium text-gold-text">
                  {m.year}
                </span>
                <span className="text-sm leading-relaxed text-heading">{m.text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <Button href="/about" variant="dark">
              Read our story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}   