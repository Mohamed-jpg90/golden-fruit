"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import { site } from "@/data/site";

export default function Partners() {
  return (
    <section className="py-16 md:py-24">
      <p className="mb-10 px-6 text-center text-xs font-medium uppercase tracking-[0.3em] text-gold-text">
        Trusted by leading retailers and importers
      </p>

      <div className="marquee-x-mask">
        <Marquee
          speed={40}
          pauseOnHover
          autoFill
          gradient={false}
        >
          {site.partners.map((p) => (
            <div key={p.name} className="mx-8 md:mx-14">
              <Image
                src={p.logo}
                alt={p.name}
                width={140}
                height={48}
                className="h-10 w-auto object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-12"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}