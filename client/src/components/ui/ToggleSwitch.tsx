import React from "react";

interface ToggleSwitchProps {
  value: boolean;
  onChange: (checked: boolean) => void;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  value,
  onChange,
}) => {
  const handleToggle = () => {
    onChange(!value);
  };
  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
        value ? "bg-primary-500" : "bg-gray-300"
      }`}
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
          value ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
};
