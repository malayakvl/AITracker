import { TabsFilter } from "@components/ui/Filters/FilterTypes/TabFilter.tsx";
import type { FilterConfig } from "@components/ui/Filters/filters.interfaces.ts";
import BaseSelect from "@components/ui/BaseSelect.tsx";
import BaseInput from "@components/ui/BaseInput.tsx";
import BaseDateInput from "@components/ui/BaseDateInput.tsx";

interface FiltersBarProps {
  configs: FilterConfig[];
  values: Record<string, string | number | undefined | string[]>;
  onChange: (key: string, value: string | number | string[]) => void;
  onReset?: () => void;
}

export function FiltersBar({ configs, values, onChange }: FiltersBarProps) {
  return (
    <>
      {configs.map((filter) => {
        const value = values[filter.name] ?? "";
        switch (filter.type) {
          case "select":
            return (
              <BaseSelect
                key={filter.name}
                placeholder={filter.placeholder}
                value={value as string | number}
                options={filter.options ?? []}
                onChange={(value) => onChange(filter.name, value ? value : "")}
                className={filter.className}
              />
            );
          case "string":
            return (
              <BaseInput
                key={filter.name}
                placeholder={filter.placeholder}
                name={filter.name}
                type="text"
                value={value}
                onChange={(e) => onChange(filter.name, e.target.value)}
                className={filter.className}
              />
            );
          case "number":
            return (
              <BaseInput
                key={filter.name}
                placeholder={filter.placeholder}
                name={filter.name}
                type="number"
                value={value}
                onChange={(e) => onChange(filter.name, e.target.value)}
                className={filter.className}
              />
            );
          case "date":
            return (
              <BaseDateInput
                key={filter.name}
                placeholder={filter.placeholder}
                className={filter.className}
                name={filter.name}
                value={
                  Array.isArray(value)
                    ? value.map((date) => new Date(date))
                    : value
                      ? new Date(value)
                      : undefined
                }
                options={{ mode: filter.mode }}
                inputId={filter.name}
                onClear={() => onChange(filter.name, "")}
                onChange={(date) => {
                  if (!date.length) return;
                  if (filter.mode === "range") {
                    if (date.length < 2) return;
                    onChange(filter.name, [
                      date[0].toISOString(),
                      date[1].toISOString(),
                    ]);
                  } else {
                    onChange(filter.name, date[0]?.toISOString());
                  }
                }}
              />
            );
          case "tabs":
            return (
              <TabsFilter
                className={filter.className}
                key={filter.name}
                value={String(value)}
                options={filter.options ?? []}
                onChange={(val) => onChange(filter.name, val)}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
