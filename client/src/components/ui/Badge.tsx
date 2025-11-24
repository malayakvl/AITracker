import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-block rounded-[8px] font-medium text-caption",
  {
    variants: {
      variant: {
        default: "bg-gray-400 text-black",
        success: "text-success-200 bg-success-200/10",
        info: "text-primary-500 bg-primary-500/10",
        warning: "text-warning-200 bg-warning-200/10",
        danger: "text-danger-300 bg-danger-300/10",
      },
      size: {
        sm: "",
        md: "!text-caption py-[6px] px-[16px]",
        lg: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant,
  size,
  ...props
}) => (
  <span
    className={[badgeVariants({ variant, size }), className]
      .filter(Boolean)
      .join(" ")}
    {...props}
  />
);
