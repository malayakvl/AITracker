import React from "react";

interface NumberProps {
  length: number;
  value: string;
  onChange: (val: string) => void;
  error?: string;
}

const OtpInputGroup: React.FC<NumberProps> = ({
  length,
  value,
  onChange,
  error,
}) => {
  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (val: string, idx: number) => {
    const codeArr = value.split("");
    codeArr[idx] = val.replace(/\D/, "");
    const newCode = codeArr.join("").slice(0, length);
    onChange(newCode);

    if (val && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    idx: number,
  ) => {
    if (e.key === "Backspace" && !value[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const inputClassName = `
    w-[72px] h-[72px] px-[8px] py-[20px] text-center !text-h4
    ${error ? "mb-1 border-red-500 focus:border-red-500" : ""}
  `;

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex justify-center gap-x-[15px] px-0 sm:px-[24px]">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[i] || ""}
            onChange={(e) => handleChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={inputClassName}
          />
        ))}
      </div>
      {error && (
        <p className="text-danger-200 mb-[16px] text-caption-sm">{error}</p>
      )}
    </div>
  );
};

export default OtpInputGroup;
