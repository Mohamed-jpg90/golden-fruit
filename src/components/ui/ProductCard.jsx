import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./Button";

export default function ProductCard({ product }) {
  const { slug, name, description, image, season } = product;

  return (
    <Link
      href={`/products/${slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl hover:shadow-heading/5"
    >
      {/* Image area */}
      <div
        className="relative grid aspect-[1.08/1] place-items-center overflow-hidden bg-alt"
      >
        <span className="absolute h-40 w-40 rounded-full bg-surface/70 blur-2xl" />
        <span className="absolute bottom-[15%] h-2 w-1/3 rounded-full bg-heading/15 blur-md" />

        {/* Fruit (transparent PNG) */}
        <Image
          src={image}
          alt={name}
          width={400}
          height={400}
          className="relative z-10 h-auto w-3/5 drop-shadow-lg transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]"
        />

        {/* Season badge */}
        <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-line/80 bg-surface/90 px-3 py-1.5 text-[11px] font-medium tracking-wide text-body backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          In season · {season}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="mb-2 text-lg font-semibold tracking-tight text-heading">{name}</h3>
        <p className="mb-6 flex-1 text-[13px] leading-6 text-body">
          {description}
        </p>

        <span className="inline-flex items-center gap-2 border-t border-line pt-4 text-sm font-medium text-heading transition group-hover:text-gold-text">
          View details
          <span className="grid h-7 w-7 place-items-center rounded-full bg-alt text-body transition duration-300 group-hover:translate-x-1 group-hover:bg-gold group-hover:text-white">
            <ArrowIcon />
          </span>
        </span>
      </div>
    </Link>
  );
}
