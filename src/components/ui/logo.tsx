import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg";
  linked?: boolean;
  priority?: boolean;
  forceLightPlate?: boolean;
  pillPlate?: boolean;
};

const sizeMap = {
  xs: { width: 82, height: 52 },
  sm: { width: 108, height: 69 },
  md: { width: 120, height: 77 },
  lg: { width: 148, height: 94 },
};

/**
 * Renders the exact original Vriddhi Media logo PNG asset without distortion,
 * recolouring, shadows on the artwork, or SVG recreation.
 * Because the supplied artwork contains purple lettering on a transparent canvas,
 * dark surfaces place it inside a clean neutral white container for readability.
 */
export function BrandLogo({
  className,
  size = "md",
  linked = true,
  priority = false,
  forceLightPlate = false,
  pillPlate = false,
}: BrandLogoProps) {
  const dims = sizeMap[size];

  const artwork = (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-colors duration-200",
        pillPlate ? "rounded-full" : "rounded-xl",
        forceLightPlate
          ? pillPlate
            ? "bg-white px-3 py-1"
            : "bg-white px-2.5 py-1"
          : "bg-transparent px-0 py-0 dark:bg-white dark:px-2.5 dark:py-1",
        className
      )}
    >
      <Image
        src="/brand/vriddhi-media-logo-960.png"
        alt="Vriddhi Media official logo"
        width={dims.width}
        height={dims.height}
        priority={priority}
        className="h-auto object-contain"
        style={{
          width:
            size === "xs"
              ? "68px"
              : size === "sm"
                ? "86px"
                : size === "lg"
                  ? "136px"
                  : "112px",
          height: "auto",
        }}
      />
    </span>
  );

  if (!linked) {
    return artwork;
  }

  return (
    <Link
      href="/"
      aria-label="Vriddhi Media Home"
      className={cn(
        "inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange",
        pillPlate ? "rounded-full" : "rounded-xl"
      )}
    >
      {artwork}
    </Link>
  );
}
