import React from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { Controller, type Control } from "react-hook-form";

type Props = {
  name: string;
  control: Control<any>;
  error?: string;
  label?: string;
  defaultValue?: string; // для RHF, не для PhoneInput
};

const PhoneInputField: React.FC<Props> = ({
  name,
  control,
  error,
  label,
  defaultValue,
}) => {
  const inputId = name;

  const inputClass = `
    ${error ? "mb-[5px] border-danger-200 focus:border-danger-200" : ""}
    form-control
  `;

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

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue ?? ""}
        render={({ field: { onChange, value, name: fieldName } }) => (
          <PhoneInput
            country="us"
            onlyCountries={["us"]}
            value={value || ""}
            onChange={(val) => onChange(val)}
            inputProps={{ name: fieldName, id: inputId }}
            containerClass="w-full"
            inputClass={inputClass}
            placeholder="111-111-11-11"
            disableDropdown
            disableCountryCode
            masks={{ us: "...-...-..-.." }}
          />
        )}
      />

      {error && <p className="text-danger-200 text-caption-sm">{error}</p>}
    </div>
  );
};

export default PhoneInputField;
