import React, { type ChangeEvent } from "react";
import { type FieldError } from "react-hook-form";

interface CheckboxProps {
  label: string | React.ReactNode;
  name: string;
  className?: string;
  onChange?: (value: ChangeEvent<HTMLInputElement>) => void;
  value?: boolean;
  error?: FieldError | undefined;
}

const CustomCheckbox: React.FC<CheckboxProps> = ({
  label,
  className = "",
  onChange,
  value,
  error,
}) => {
  return (
    <div>
      <label className={`flex items-center cursor-pointer ${className}`}>
        <div className="relative border rounded-md w-[20px] h-[20px] mr-[10px] border-gray-800">
          <input
            type="checkbox"
            checked={value}
            onChange={onChange}
            className="peer hidden"
          />
          <svg
            className="peer-checked:opacity-100"
            width="12"
            height="9"
            viewBox="0 0 12 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.1379 0.695262C11.3983 0.955612 11.3983 1.37772 11.1379 1.63807L4.47124 8.30474C4.21089 8.56509 3.78878 8.56509 3.52843 8.30474L0.861766 5.63807C0.601417 5.37772 0.601417 4.95561 0.861766 4.69526C1.12212 4.43491 1.54423 4.43491 1.80458 4.69526L3.99984 6.89052L10.1951 0.695262C10.4554 0.434913 10.8776 0.434913 11.1379 0.695262Z"
              fill="#8D99FF"
            />
          </svg>
        </div>
        <span>{label}</span>
      </label>
      {error && (
        <p className="text-danger-200 text-caption-sm mt-1">{error.message}</p>
      )}
    </div>
  );
};

export default CustomCheckbox;
