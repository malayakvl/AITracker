import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@lib/utils.ts";

const buttonVariants = cva(
  "border-[2px] outline-transparent transition-colors duration-300 ease-in-out font-medium",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-500 fill-white border-primary-500 stroke-white text-white hover:bg-transparent hover:text-primary-500 hover:stroke-primary-500 hover:fill-primary-500",
        danger:
          "bg-danger-200 text-white fill-white border-danger-200 stroke-white hover:bg-transparent hover:text-danger-200 hover:stroke-danger-200 hover:fill-danger-200",
        "primary-outline":
          "bg-transparent border-primary-500 text-primary-500 stroke-primary-500 fill-primary-500 hover:bg-primary-500 hover:text-white hover:fill-white hover:stroke-white",
        "primary-transparent":
          "border-0 bg-primary-500/10 fill-primary-500 stroke-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white hover:fill-white hover:stroke-white",
        grey: "bg-gray-100 border-gray-100 text-black-500 hover:bg-primary-500 hover:border-primary-500 hover:text-white",
      },
      size: {
        default: "px-[24px] py-[13px]",
        sm: "px-[24px] py-[9px]",
        xs: "px-[8px] py-[8px]",
      },
      round: {
        default: "rounded-[10px]",
        rounded: "rounded-full ",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
      disabled: {
        true: "opacity-50 pointer-events-none",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      fullWidth: false,
      round: "default",
      disabled: false,
    },
  },
);

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled">,
    VariantProps<typeof buttonVariants> {
  disabled?: boolean;
}

const BaseButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      fullWidth,
      children,
      disabled,
      size,
      round,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        className={cn(
          buttonVariants({
            variant,
            fullWidth,
            size,
            round,
            className,
            disabled,
          }),
        )}
        ref={ref}
        disabled={disabled}
        {...props}
      >
        <span className="flex items-center justify-center gap-[10px] leading-[18px]">
          {children}
        </span>
      </button>
    );
  },
);

BaseButton.displayName = "BaseButton";

export { BaseButton, buttonVariants };
