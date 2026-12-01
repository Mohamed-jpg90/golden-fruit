import Badge from "@/components/ui/Badge";
import HeroSearch from "./HeroSearch";
import Image from "next/image";
export default function Hero() {
  return (
    <section className="site-hero relative min-h-[640px]   md:min-h-[700px]">
          {/* <Image src="/images/hero.jfif" alt="" fill priority className="object-cover" /> */}
   
      {/* Content */} 
      <div className="relative  flex min-h-[640px] flex-col justify-start align-top gap-8 px-6 pb-8 pt-32 md:min-h-[700px] md:flex-col   md:items-start  md:px-12 md:pb-10">
        {/* Left: headline */}
        <div className="max-w-[80%] mx-auto">
          {/* <Badge variant="glass" className="mb-4">
            Premium Egyptian Fruits &amp; Vegetables
          </Badge> */}
          <h1 className="text-4xl font-bold text-center leading-[1.1] text-leaf md:text-6xl">
            Fresh from Egypt&apos;s farms — Handpicked, on time and trusted
          </h1>
        </div>
        <div className="w-x-[80%] m-auto " >

        </div>

        {/* Right: glass search card */}
        {/* <HeroSearch />? */}
      </div>
    </section>
  );
}
