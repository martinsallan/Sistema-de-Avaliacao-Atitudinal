import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

const textFieldVariants = cva(
  "w-full rounded-control border bg-surface px-3 text-ink placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-danger",
  {
    variants: {
      variant: {
        default: "border-control-line",
        subtle: "border-line bg-page",
      },
      size: {
        sm: "min-h-11 text-sm",
        md: "min-h-12 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

type TextFieldProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof textFieldVariants> & {
    id: string;
    label: string;
  };

export function TextField({
  id,
  label,
  className,
  variant,
  size,
  ...props
}: TextFieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        {...props}
        id={id}
        className={cn(textFieldVariants({ variant, size }), className)}
      />
    </div>
  );
}
