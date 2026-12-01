    import Badge from "./Badge";
import { cn } from "@/lib/utils";

export default function SectionTitle({
  badge,
  title,
  description,
  center = false,
  className,
}) {
  return (
    <div className={cn(center && "mx-auto text-center", "max-w-2xl", className)}>
      {badge && <Badge className="mb-4">{badge}</Badge>}
      <h2 className="text-3xl font-normal leading-tight text-heading md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-body md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}