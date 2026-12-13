import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex w-fit cursor-pointer items-center justify-center gap-2 rounded-control border px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "border-accent bg-accent text-on-accent hover:bg-accent-hover",
        secondary:
          "border-control-line bg-surface text-accent hover:bg-soft-accent",
      },
      size: {
        sm: "min-h-11 px-3",
        md: "min-h-12",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
    />
  );
}
