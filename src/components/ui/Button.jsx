import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  citrus: "bg-citrus text-white hover:brightness-110",
  dark: "bg-heading text-page hover:opacity-90",
  gold: "bg-gold text-heading hover:bg-gold-dark hover:text-white",
};

export function ArrowIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-3.5 w-3.5", className)}
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Button({
  href,
  children,
  variant = "citrus",
  className,
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg py-2 pl-4 pr-2 text-sm font-medium transition",
        variants[variant],
        className
      )}
    >
      {children}
      <span className="grid h-6 w-6 place-items-center rounded-md bg-white/20">
        <ArrowIcon />
      </span>
    </Link>
  );
}