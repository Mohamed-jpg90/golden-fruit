"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import Button from "@/components/ui/Button";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const y = window.scrollY;
        const diff = y - lastY.current;

        setScrolled(y > 20);

        if (Math.abs(diff) > 8) {
          setHidden(diff > 0 && y > 120);
          lastY.current = y;
        }
        if (y < 10) setHidden(false);

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-3 top-3 z-30 transition-transform duration-500 ease-out md:inset-x-7 md:top-6 ${
        hidden && !open ? "-translate-y-[160%]" : "translate-y-0"
      }`}
    >
      <div
        className={`rounded-2xl border transition-all duration-500 ${
          scrolled || open
            ? "border-line bg-surface/85 shadow-sm backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold tracking-tight text-heading">
            Golden Fruit
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-8 lg:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link text-sm font-medium ${
                  pathname === item.href ? "is-active" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <ThemeToggle variant="page" />
            <Button href="/contact" variant="citrus" className="hidden sm:inline-flex">
              Get a Quote
            </Button>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-heading transition hover:bg-alt lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="mx-3 mb-3 flex flex-col border-t border-line pt-2 lg:hidden">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm transition hover:bg-alt ${
                  pathname === item.href ? "text-gold-text" : "text-heading"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
} 