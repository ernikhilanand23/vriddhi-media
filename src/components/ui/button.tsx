import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-orange text-brand-charcoal hover:bg-brand-orange-hover shadow-soft active:translate-y-px",
        secondary:
          "bg-brand-purple text-white hover:bg-brand-purple-deep active:translate-y-px",
        outline:
          "border border-border-strong bg-transparent text-foreground hover:bg-surface-accent hover:border-brand-purple/50",
        ghost: "bg-transparent text-foreground hover:bg-muted",
        link: "h-auto min-h-0 p-0 text-accent-ink underline-offset-4 hover:underline",
      },
      size: {
        sm: "min-h-[40px] px-4 py-2 text-sm",
        md: "min-h-[44px] px-5 py-2.5 text-sm",
        lg: "min-h-[48px] px-6 py-3 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
