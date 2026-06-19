import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "relative text-white font-medium border border-white/15 bg-white/[0.06] backdrop-blur-md shadow-[0_10px_34px_-12px_rgba(47,208,114,0.5),inset_0_1px_0_rgba(255,255,255,0.22)] hover:bg-white/[0.1] hover:border-white/25 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-12px_rgba(47,208,114,0.65),inset_0_1px_0_rgba(255,255,255,0.3)]",
        light:
          "bg-white text-[#0a0b0d] font-semibold shadow-[0_10px_30px_-12px_rgba(255,255,255,0.5)] hover:bg-white/90 hover:-translate-y-0.5",
        secondary:
          "bg-secondary text-secondary-foreground border border-border hover:bg-secondary/70 hover:border-foreground/20",
        outline:
          "border border-border bg-transparent text-foreground hover:bg-foreground/[0.04] hover:border-foreground/25",
        ghost: "text-foreground hover:bg-foreground/[0.05]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4",
        lg: "h-13 px-8 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
