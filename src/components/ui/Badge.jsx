import { cn } from "@/lib/utils";

export default function Badge({ children, variant = "citrus", className }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-xs font-medium",
        variant === "glass" &&
          "border border-white/25 bg-white/15 text-white backdrop-blur-md",
        variant === "citrus" && "border border-gold/20 bg-leaf-tint text-gold-text",
        className
      )}
    >
      {children}
    </span>
  );
}
