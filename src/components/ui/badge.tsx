import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-border/60 bg-foreground/[0.04] text-foreground/80",
        violet:
          "border-violet/30 bg-violet/10 text-violet [color:hsl(var(--violet))]",
        cyan: "border-cyan/30 bg-cyan/10 [color:hsl(var(--cyan))]",
        magenta: "border-magenta/30 bg-magenta/10 [color:hsl(var(--magenta))]",
        outline: "border-border/60 bg-transparent text-foreground/70",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
