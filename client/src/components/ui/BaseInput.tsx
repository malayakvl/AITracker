import React, { useState } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  register?: UseFormRegisterReturn<string>;
  error?: FieldError;
  name: string;
  type?: string;
  label?: string;
}

const BaseInput: React.FC<InputProps> = ({
  register,
  error,
  className,
  label,
  type = "text",
  ...rest
}) => {
  const inputId = rest.id || rest.name;
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === "password";
  const inputType = isPasswordType
    ? showPassword
      ? "text"
      : "password"
    : type;

  const inputClassName = `
    ${error ? "mb-[5px] border-danger-200 focus:border-danger-200" : ""}
    ${className || ""}
    ${isPasswordType ? "!pr-[50px]" : ""}
  `.trim();
  return (
    <div>
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1 font-medium text-caption"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {type === "textarea" ? (
          <textarea
            id={inputId}
            className={inputClassName}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${rest.name}-error` : undefined}
            {...register}
            {...rest}
          />
        ) : (
          <input
            id={inputId}
            className={inputClassName}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${rest.name}-error` : undefined}
            type={inputType}
            {...register}
            {...rest}
          />
        )}
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute top-3.5 right-4 text-gray-500 hover:text-gray-600"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && (
        <p className="text-danger-200 text-caption-sm">{error.message}</p>
      )}
    </div>
  );
};

export default BaseInput;
