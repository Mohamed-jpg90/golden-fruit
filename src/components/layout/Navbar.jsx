"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import Button from "@/components/ui/Button";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const isHome = usePathname() === "/";
  const frameClass = isHome
    ? "text-white"
    : "rounded-2xl border border-line bg-surface/95 text-heading shadow-sm backdrop-blur-md";
  const linkClass = isHome
    ? "text-heading hover:bg-alt"
    : "text-heading hover:bg-alt";

  return (
    // Sits on top of the hero card (same offsets as <main> padding in layout)
    <header className={`${isHome ? "absolute inset-x-3  md:inset-x-7 " : "relative mb-3"} z-30 ${frameClass}`}>
      <div className="flex items-center justify-between px-5 py-5 md:px-8">
        {/* Logo */}
        <Link href="/" className={`text-xl font-semibold ${"text-heading"}`}>
          {/* <Image src="/images/logo.svg" alt="Golden Fruit" width={120} height={32} /> */}
          Golden Fruit
        </Link>

        {/* Desktop links */}
        <nav className={`hidden items-center gap-1 rounded-xl p-1 lg:flex ${   "border border-line bg-alt"}`}>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition ${linkClass}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <ThemeToggle variant={ "page"} />
          <Button href="/contact" variant="citrus" className="hidden sm:inline-flex">
            Get a Quote
          </Button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className={`grid h-9 w-9 place-items-center rounded-lg border transition lg:hidden ${ "border-line bg-alt text-heading hover:bg-page"}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className={`mx-5 flex flex-col rounded-2xl border p-2 backdrop-blur-xl lg:hidden ${isHome ? "border-white/20 bg-black/50" : "border-line bg-surface shadow-lg"}`}>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-4 py-3 text-sm transition ${linkClass}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
