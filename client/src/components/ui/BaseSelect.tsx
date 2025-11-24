import React from "react";
import Select, {
  type GroupBase,
  type MultiValue,
  type SingleValue,
} from "react-select";
import type { FieldError } from "react-hook-form";
import { BaseButton } from "@components/ui/BaseButton.tsx";

export interface BaseSelectOption {
  value: string | number;
  label: string;
}

export interface BaseSelectProps<
  OptionType extends BaseSelectOption = BaseSelectOption,
  IsMulti extends boolean = false,
> {
  options: OptionType[];
  label?: string;
  id?: string;
  name?: string;
  placeholder?: string;
  className?: string;
  value?: IsMulti extends true
    ? OptionType["value"][]
    : OptionType["value"] | null;
  onChange?: (
    value: IsMulti extends true
      ? OptionType["value"][]
      : OptionType["value"] | null,
  ) => void;

  isClearable?: boolean;
  isSelectAllButon?: boolean;
  isDisabled?: boolean;
  isMulti?: IsMulti;
  error?: FieldError;
}

type SelectedType<Option, IsMulti extends boolean> = IsMulti extends true
  ? MultiValue<Option>
  : SingleValue<Option> | null;

const BaseSelect = <
  OptionType extends BaseSelectOption = BaseSelectOption,
  IsMulti extends boolean = false,
>({
  options,
  label,
  id,
  name,
  placeholder,
  value,
  onChange,
  isClearable = true,
  isDisabled = false,
  isSelectAllButon = true,
  className,
  error,
  isMulti = false as IsMulti,
}: BaseSelectProps<OptionType, IsMulti>) => {
  const [internalValue, setInternalValue] =
    React.useState<SelectedType<OptionType, IsMulti>>();

  // Sync internalValue with prop value
  React.useEffect(() => {
    if (isMulti) {
      setInternalValue(
        options.filter((opt) =>
          Array.isArray(value) ? value.includes(opt.value) : false,
        ) as unknown as SelectedType<OptionType, IsMulti>,
      );
    } else {
      setInternalValue(
        (options.find((opt) => opt.value === value) || null) as SelectedType<
          OptionType,
          IsMulti
        >,
      );
    }
  }, [value, options, isMulti]);

  const handleChange = (selected: SelectedType<OptionType, IsMulti>) => {
    setInternalValue(selected);

    if (isMulti) {
      const multiSelected = (selected as MultiValue<OptionType>)?.map(
        (opt) => opt.value,
      );
      onChange?.(multiSelected as any);
    } else {
      const singleSelected =
        (selected as SingleValue<OptionType>)?.value ?? null;
      onChange?.(singleSelected as any);
    }
  };

  const selectAll = (e: React.SyntheticEvent<EventTarget>) => {
    e.stopPropagation();
    e.preventDefault();

    if (isMulti) {
      const allSelected = options as unknown as SelectedType<
        OptionType,
        IsMulti
      >;
      setInternalValue(allSelected);
      onChange?.(options.map((o) => o.value) as any);
    }
  };

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={id || name}
          className="block mb-1 font-medium text-caption"
        >
          {label}
        </label>
      )}

      <div className="flex w-full">
        <Select<OptionType, IsMulti, GroupBase<OptionType>>
          inputId={id || name}
          options={options}
          value={internalValue}
          onChange={handleChange}
          placeholder={placeholder}
          isClearable={isClearable}
          isDisabled={isDisabled}
          isMulti={isMulti}
          className="base-select-input flex-1"
          menuPlacement="auto"
        />
        {isMulti && isSelectAllButon && (
          <BaseButton
            size="xs"
            variant="primary"
            onClick={selectAll}
            className="ml-2 pl-3 pr-3"
          >
            Select All
          </BaseButton>
        )}
      </div>

      {error && (
        <p className="text-danger-200 mt-1 text-caption-sm">{error.message}</p>
      )}
    </div>
  );
};

export default BaseSelect;
