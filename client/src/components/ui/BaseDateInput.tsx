import React from "react";
import Flatpickr from "react-flatpickr";
import type { Options } from "flatpickr/dist/types/options";
import { type FieldError } from "react-hook-form";

import "flatpickr/dist/themes/material_blue.css";
import IconCustom from "@components/ui/IconCustom.tsx";
import { CloseIcon } from "@components/icons/Close.tsx";

type DateOption = Date | string | number;

interface BaseDateInputProps {
  name: string;
  label?: string;
  inputId: string;
  placeholder?: string;
  className?: string;
  options?: Options;
  value?: DateOption | DateOption[] | undefined;
  onChange?: (value: Date[]) => void;
  onClear?: () => void;
  error?: FieldError | undefined;
}

const BaseDateInput: React.FC<BaseDateInputProps> = ({
  label,
  inputId,
  placeholder,
  className,
  value,
  onChange,
  onClear,
  options = {},
  error,
}) => {
  const inputClassName = `
    ${error ? "mb-[5px] border-danger-200 focus:border-danger-200" : ""}
  `.trim();

  return (
    <div className={`relative ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1 font-medium text-caption"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <Flatpickr
          id={inputId}
          value={value}
          onChange={onChange}
          options={options}
          placeholder={placeholder}
          data-enable-time
          className={`${inputClassName} ${onClear ? "!pr-[40px]" : ""}`}
        />
        {onClear && (
          <span className="absolute h-full right-0 top-0 flex items-center justify-center cursor-pointer border-l border-gray-800 w-[40px] transition-colors hover:text-warning-200">
            <span onClick={onClear}>
              <IconCustom icon={CloseIcon} size={20} />
            </span>
          </span>
        )}
      </div>
      {error && (
        <p className="text-danger-200 text-caption-sm">{error.message}</p>
      )}
    </div>
  );
};

export default BaseDateInput;
