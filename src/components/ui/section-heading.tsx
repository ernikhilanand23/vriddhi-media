import { cn } from "@/lib/utils";
import { Badge } from "./badge";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as = "h2",
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div>
          <Badge variant="orange">{eyebrow}</Badge>
        </div>
      )}
      <Heading
        className={cn(
          "font-display font-bold text-foreground",
          as === "h1" ? "fluid-h1" : "fluid-h2"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      )}
    </div>
  );
}
