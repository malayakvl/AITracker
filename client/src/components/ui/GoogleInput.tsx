import React from "react";
import Autocomplete from "react-google-autocomplete";
import type { FieldError } from "react-hook-form";

type placeType = {
  city: string;
  state: string;
  lat?: number;
  lng?: number;
  fullAddress?: string;
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  inputId: string;
  placeholder: string;
  onPlaceSelected: (place: placeType) => void;
  error?: FieldError | undefined;
}

const GoogleInput: React.FC<InputProps> = ({
  label,
  inputId,
  placeholder,
  onPlaceSelected,
  error,
  ...props
}) => {
  const inputClassName = `
    ${error ? "mb-[5px] border-danger-200 focus:border-danger-200" : ""}
  `.trim();

  const getGoogleComponents = (place: google.maps.places.PlaceResult) => {
    const addressComponents = place.address_components || [];
    const getComponent = (types: Array<string>) =>
      addressComponents.find((component) =>
        types.every((t) => component.types.includes(t)),
      )?.short_name || "";

    const city =
      getComponent(["locality"]) ||
      getComponent(["administrative_area_level_2"]);
    const state = getComponent(["administrative_area_level_1"]);
    const lat = place.geometry?.location?.lat();
    const lng = place.geometry?.location?.lng();
    const fullAddress = place.formatted_address;

    return {
      city,
      state,
      lat,
      lng,
      fullAddress,
    };
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1 font-medium text-caption"
        >
          {label}
        </label>
      )}
      <Autocomplete
        id={inputId}
        onPlaceSelected={(place) => {
          const data = getGoogleComponents(place);
          onPlaceSelected(data);
        }}
        placeholder={placeholder}
        options={{
          types: ["address"],
          componentRestrictions: { country: ["us"] },
        }}
        className={inputClassName}
        {...props}
      />
      {error && (
        <p className="text-danger-200 text-caption-sm">{error.message}</p>
      )}
    </div>
  );
};

export default GoogleInput;
