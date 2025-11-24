export type FilterType = "string" | "number" | "date" | "select" | "tabs";
export type FilterVariantType =
  | "dark"
  | "primary400"
  | "primary600"
  | "warning"
  | "success";

export interface FilterOption {
  label: string;
  value: string | number;
}

export interface AdditionalFilterOption {
  variant?: FilterVariantType;
  count?: string | number;
}

export interface FilterConfig {
  name: string;
  label?: string;
  type: FilterType;
  options?: (FilterOption & AdditionalFilterOption)[];
  defaultValue?: string | number | string[];
  placeholder?: string;
  className?: string;
  mode?: "single" | "multiple" | "range" | "time";
}
