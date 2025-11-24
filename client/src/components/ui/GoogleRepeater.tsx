import React, { useState } from "react";
import GoogleInput from "./GoogleInput";
import { Controller, type Control } from "react-hook-form";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { PlusIcon } from "@components/icons/plus.tsx";
import { TrashIcon } from "@components/icons/trash.tsx";

type Coordinates = {
  address?: string;
  lat?: number;
  lng?: number;
};

interface GoogleRepeaterProps {
  label?: string;
  placeholder: string;
  name: string;
  control: Control<any>;
  error?: any;
}

const GoogleRepeater: React.FC<GoogleRepeaterProps> = ({
  label,
  placeholder,
  name,
  control,
  error,
}) => {
  const [render, setRender] = useState(false);
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={[]}
      render={({ field: { value, onChange } }) => {
        const handleAdd = (e: React.SyntheticEvent<EventTarget>) => {
          e.stopPropagation();
          e.preventDefault();

          setRender(true);
          const newValue = [...value, ""];
          onChange(newValue);
          setTimeout(() => {
            setRender(false);
          }, 1);
        };

        const handleRemove = (
          e: React.SyntheticEvent<EventTarget>,
          index: number,
        ) => {
          e.stopPropagation();
          e.preventDefault();

          setRender(true);
          const updatedValue = value.filter(
            (_: string, i: number) => i !== index,
          );
          onChange(updatedValue);
          setTimeout(() => {
            setRender(false);
          }, 1);
        };

        const handleInputChange = (index: number, inputValue: Coordinates) => {
          const updatedValue = value.map((item: Coordinates, i: number) =>
            i === index ? inputValue : item,
          );
          onChange(updatedValue);
        };

        return (
          <div>
            <div className="flex justify-between items-center">
              {label && (
                <label className="block mb-1 font-medium text-caption">
                  {label}
                </label>
              )}
              <BaseButton
                size="xs"
                variant="primary"
                type="button"
                onClick={handleAdd}
              >
                <IconCustom icon={PlusIcon} size={20} />
              </BaseButton>
            </div>
            {value.map((val: Coordinates, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between w-full mt-[15px]"
              >
                {!render && (
                  <div className="mr-[10px] w-full">
                    <GoogleInput
                      inputId={`google-input-${index}`}
                      placeholder={placeholder}
                      defaultValue={val.address}
                      onPlaceSelected={(place) => {
                        const stop: Coordinates = {
                          address: place.fullAddress,
                          lat: place.lat,
                          lng: place.lng,
                        };
                        handleInputChange(index, stop);
                      }}
                    />
                  </div>
                )}
                <BaseButton
                  size="xs"
                  variant="danger"
                  type="button"
                  onClick={(e) => handleRemove(e, index)}
                  disabled={!value.length}
                  className="ml-auto"
                >
                  <IconCustom icon={TrashIcon} size={20} />
                </BaseButton>
              </div>
            ))}
            {error && (
              <p className="text-danger-200">
                {error.message || "Invalid input"}
              </p>
            )}
          </div>
        );
      }}
    />
  );
};

export default GoogleRepeater;
