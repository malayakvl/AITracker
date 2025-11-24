import { cva } from "class-variance-authority";
import React from "react";
import type {
  AdditionalFilterOption,
  FilterOption,
} from "@components/ui/Filters/filters.interfaces.ts";

interface TabsFilterProps {
  value: string;
  options: (FilterOption & AdditionalFilterOption)[];
  onChange: (value: string | number) => void;
  className?: string;
}

const tabCva = cva(
  "flex justify-center items-center text-sm transition outline-none focus:outline-none",
  {
    variants: {
      active: {
        true: "text-dark",
        false: "text-gray-500 text-dark",
      },
    },
  },
);

const badgeCva = cva(
  "flex justify-center items-center text-sm rounded-full w-[24px] h-[24px] leading-none transition ml-[7px]",
  {
    variants: {
      variant: {
        primary400: "bg-primary-400 text-primary-400 bg-opacity-10",
        primary600: "bg-primary-600 text-primary-600 bg-opacity-10",
        warning: "bg-warning-200 text-warning-200 bg-opacity-10",
        success: "bg-success-200 text-success-200 bg-opacity-10",
        dark: "bg-black-400 text-black-400 bg-opacity-10",
      },
      active: {
        true: "!bg-opacity-100 !bg-black-400 !text-white",
      },
    },
    defaultVariants: {
      variant: "primary400",
      active: false,
    },
  },
);

export const TabsFilter: React.FC<TabsFilterProps> = ({
  value,
  options,
  onChange,
  className = "",
}) => (
  <div className={`flex gap-[24px] ${className}`}>
    {options.map((opt) => {
      const active = opt.value === value;
      const variant = opt.variant || "primary400";
      return (
        <button
          key={opt.value}
          type="button"
          className={tabCva({ active })}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
          {opt.count !== undefined && (
            <span className={badgeCva({ active, variant })}>{opt.count}</span>
          )}
        </button>
      );
    })}
  </div>
);
