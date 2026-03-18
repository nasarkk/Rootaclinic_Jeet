import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-6",
        align === "center" && "text-center",
        className
      )}
    >
      <h2
        className="font-serif text-3xl md:text-4xl font-bold tracking-tight"
        data-testid="text-section-title"
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto"
          data-testid="text-section-subtitle"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
