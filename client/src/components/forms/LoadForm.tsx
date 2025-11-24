import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import GoogleInput from "@components/ui/GoogleInput.tsx";
import BaseDateInput from "@components/ui/BaseDateInput.tsx";
import CustomCheckbox from "@components/ui/CustomCheckbox.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";
import BaseSelect from "@components/ui/BaseSelect.tsx";
import GoogleRepeater from "@components/ui/GoogleRepeater.tsx";
import { TRUCK_TYPES_OPTIONS } from "@/consts/truckTypes.const.ts";
import { useAppSelector } from "@/store/hooks.ts";
import trustedCarrierService from "@/services/trustedCarrier.service.ts";
import { ROLES } from "@/consts/roles.const.ts";
import { getDrivingDistance } from "@lib/getDrivingDistance.ts";
import PhoneInputField from "@components/ui/PhoneInputField.tsx";

export const schema = z.object({
  customerFirstName: z.string().min(1, { message: "The field is required" }),
  customerLastName: z.string().min(1, { message: "The field is required" }),
  customerPhone: z.string().min(6, { message: "Invalid phone number" }),
  commodity: z.string().min(1, { message: "The field is required" }),
  rate: z.string().min(1, { message: "The field is required" }).optional(),
  mileage: z.string().min(1, { message: "The field is required" }),
  weight: z.string().optional(),
  height: z.string().optional(),
  length: z.string().optional(),
  brokerId: z.number({ message: "The field is required" }).nullable(),
  pickUpLocation: z.string().min(1, { message: "The field is required" }),
  pickUpPolitical: z.string().optional(),
  pickUpCity: z.string().optional(),
  pickUpLat: z.number().optional(),
  pickUpLng: z.number().optional(),
  pickUpDate: z.string().min(1, { message: "The field is required" }),
  pickUpAppointment: z.boolean().optional(),
  pickUpNote: z.string().optional(),
  deliveryLocation: z.string().min(1, { message: "The field is required" }),
  deliveryPolitical: z.string().optional(),
  deliveryCity: z.string().optional(),
  deliveryLat: z.number().optional(),
  deliveryLng: z.number().optional(),
  deliveryDate: z.string().min(1, { message: "The field is required" }),
  deliveryAppointment: z.boolean().optional(),
  deliveryNote: z.string().optional(),
  loadType: z.string().optional(),
  truckType: z.string().min(1, { message: "The field is required" }),
  stops: z
    .array(
      z.object({
        address: z.string().optional(),
        lat: z.number().optional(),
        lng: z.number().optional(),
      }),
    )
    .optional(),
  expenses: z.string().optional(),
  notes: z.string().optional(),
  trustedCarriers: z.array(z.number()).optional(),
});

export type LoadFormData = z.infer<typeof schema>;

interface LoadFormDataProps {
  onSubmit: (data: LoadFormData) => Promise<void>;
  onCancel: () => void;
  item?: Partial<LoadFormData>;
}

export const LoadForm: React.FC<LoadFormDataProps> = ({
  onSubmit,
  onCancel,
  item,
}) => {
  const {
    control,
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm<LoadFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ...(item && item),
    },
  });

  const user = useAppSelector((state) => state.user.user);
  const [isBroker, setIsBroker] = useState<boolean>(false);
  const [trustedCarrier, setTrustedCarrier] = useState<
    { value: number | string; label: string }[]
  >([]);

  const fetchTrustedCarriers = async () => {
    const res = await trustedCarrierService.getList();
    const mappedResult = res.map((el) => ({ value: el.id, label: el.email }));
    setTrustedCarrier(mappedResult);
  };

  useEffect(() => {
    if (!user) return;

    setIsBroker(user.roles.includes(ROLES.BROKER));

    if (user.roles.includes(ROLES.BROKER)) {
      fetchTrustedCarriers();
    }
  }, [user]);

  const send = async (data: LoadFormData) => {
    await onSubmit(data);
    reset();
  };

  useEffect(() => {
    if (item) reset(item);
  }, [item]);

  const pickUpLocation = watch("pickUpLocation");
  const deliveryLocation = watch("deliveryLocation");

  useEffect(() => {
    if (!pickUpLocation || !deliveryLocation) {
      setValue("mileage", "", { shouldValidate: false, shouldDirty: true });
      clearErrors("mileage");
      return;
    }

    const { pickUpLat, pickUpLng, deliveryLat, deliveryLng } = getValues();

    const pickupOk =
      typeof pickUpLat === "number" &&
      typeof pickUpLng === "number" &&
      !Number.isNaN(pickUpLat) &&
      !Number.isNaN(pickUpLng);

    const deliveryOk =
      typeof deliveryLat === "number" &&
      typeof deliveryLng === "number" &&
      !Number.isNaN(deliveryLat) &&
      !Number.isNaN(deliveryLng);

    if (!pickupOk || !deliveryOk) {
      setValue("mileage", "", { shouldValidate: false, shouldDirty: true });
      clearErrors("mileage");
      return;
    }

    const t = setTimeout(async () => {
      try {
        const { miles } = await getDrivingDistance(
          { lat: pickUpLat, lng: pickUpLng },
          { lat: deliveryLat, lng: deliveryLng },
        );
        setValue("mileage", Math.round(miles).toString(), {
          shouldValidate: true,
        });
      } catch (e) {
        console.warn("Mileage calc error:", e);
        setValue("mileage", "", { shouldValidate: false, shouldDirty: true });
        clearErrors("mileage");
      }
    }, 350);

    return () => clearTimeout(t);
  }, [pickUpLocation, deliveryLocation, getValues, setValue]);

  return (
    <form onSubmit={handleSubmit(send)} className="w-full relative">
      <p className="mb-[30px] text-h4">Create Load</p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[15px] mb-[15px]">
        <BaseInput
          name="customerFirstName"
          placeholder="Customer First Name"
          label="Customer First Name"
          register={register("customerFirstName")}
          error={errors.customerFirstName}
        />
        <BaseInput
          name="customerLastName"
          placeholder="Customer Last Name"
          label="Customer Last Name"
          register={register("customerLastName")}
          error={errors.customerLastName}
        />
        <PhoneInputField
          name="customerPhone"
          label="Customer Phone"
          control={control}
          error={errors.customerPhone?.message}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[15px] mb-[15px]">
        <div className={!isBroker ? "lg:col-span-2 col-span-1" : ""}>
          <Controller
            name="truckType"
            control={control}
            render={({ field, fieldState }) => (
              <BaseSelect
                {...field}
                value={item?.truckType || field.value}
                name="truckType"
                label="Truck type"
                options={TRUCK_TYPES_OPTIONS}
                placeholder="Select an option"
                error={fieldState.error}
              />
            )}
          />
        </div>
        {!isBroker && (
          <BaseInput
            name="rate"
            placeholder="Rate"
            label="Rate"
            type="number"
            register={register("rate")}
            error={errors.rate}
          />
        )}
        <BaseInput
          name="mileage"
          placeholder="Mileage"
          label="Mileage"
          type="number"
          register={register("mileage")}
          error={errors.mileage}
          disabled
        />
        <Controller
          name="pickUpLocation"
          control={control}
          render={({ field, fieldState }) => (
            <GoogleInput
              {...field}
              label="Pick Up Location"
              placeholder="Pick Up Location"
              inputId="pickUpLocation"
              onPlaceSelected={(place) => {
                field.onChange(place.fullAddress);
                setValue("pickUpPolitical", place.state);
                setValue("pickUpCity", place.city);
                setValue("pickUpLat", place.lat);
                setValue("pickUpLng", place.lng);
              }}
              error={fieldState.error}
            />
          )}
        />
        <Controller
          name="deliveryLocation"
          control={control}
          render={({ field, fieldState }) => (
            <GoogleInput
              {...field}
              label="Delivery Location"
              placeholder="Delivery Location"
              inputId="deliveryLocation"
              onPlaceSelected={(place) => {
                field.onChange(place.fullAddress);
                setValue("deliveryPolitical", place.state);
                setValue("deliveryCity", place.city);
                setValue("deliveryLat", place.lat);
                setValue("deliveryLng", place.lng);
              }}
              error={fieldState.error}
            />
          )}
        />
        <Controller
          name="pickUpDate"
          control={control}
          render={({ field, fieldState }) => (
            <BaseDateInput
              {...field}
              placeholder="Pick Up Date"
              label="Pick Up Date"
              name="pickUpDate"
              onChange={(date) => field.onChange(date[0]?.toISOString())}
              inputId="pickUpDate"
              error={fieldState.error}
            />
          )}
        />
        <Controller
          name="deliveryDate"
          control={control}
          render={({ field, fieldState }) => (
            <BaseDateInput
              {...field}
              placeholder="Delivery Date"
              label="Delivery Date"
              name="deliveryDate"
              onChange={(date) => field.onChange(date[0]?.toISOString())}
              inputId="deliveryDate"
              error={fieldState.error}
            />
          )}
        />
        <Controller
          name="pickUpAppointment"
          control={control}
          render={({ field: { value, onChange }, fieldState }) => (
            <CustomCheckbox
              value={value || false}
              onChange={(e) => onChange(e.target.checked)}
              name="pickUpAppointment"
              label="Pick up appointment"
              error={fieldState.error}
            />
          )}
        />
        <Controller
          name="deliveryAppointment"
          control={control}
          render={({ field: { value, onChange }, fieldState }) => (
            <CustomCheckbox
              value={value || false}
              onChange={(e) => onChange(e.target.checked)}
              name="deliveryAppointment"
              label="Delivery appointment"
              error={fieldState.error}
            />
          )}
        />
        <BaseInput
          name="pickUpNote"
          placeholder="Pick Up Note"
          label="Pick Up Note"
          type="textarea"
          register={register("pickUpNote")}
        />
        <BaseInput
          name="deliveryNote"
          placeholder="Delivery Note"
          label="Delivery Note"
          type="textarea"
          register={register("deliveryNote")}
        />
        <BaseInput
          name="commodity"
          placeholder="Commodity"
          label="Commodity"
          type="text"
          register={register("commodity")}
          error={errors.commodity}
        />
        <BaseInput
          name="height"
          placeholder="Height"
          label="Height"
          type="number"
          register={register("height")}
        />
        <BaseInput
          name="weight"
          placeholder="Weight"
          label="Weight"
          type="number"
          register={register("weight")}
        />
        <BaseInput
          name="length"
          placeholder="Length"
          label="Length"
          type="number"
          register={register("length")}
        />
        <div className="lg:col-span-2 col-span-1">
          <Controller
            name="loadType"
            control={control}
            render={({ field, fieldState }) => (
              <BaseSelect
                {...field}
                name="loadType"
                label="Load type"
                options={[
                  { value: "1", label: "LTL" },
                  { value: "2", label: "Full truck" },
                ]}
                placeholder="Select an option"
                error={fieldState.error}
              />
            )}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-[15px] mb-[15px]">
        <GoogleRepeater
          name="stops"
          label="Stops"
          placeholder="Location"
          control={control}
          error={errors.stops}
        />
        <BaseInput
          name="notes"
          placeholder="Notes"
          label="Notes"
          type="textarea"
          register={register("notes")}
        />
      </div>
      {isBroker && (
        <div className="grid grid-cols-1 gap-[15px] mb-[15px]">
          <Controller
            name="trustedCarriers"
            control={control}
            render={({ field, fieldState }) => (
              <BaseSelect
                {...field}
                name="trustedCarriers"
                label="Carrier Select"
                options={trustedCarrier}
                placeholder="Select an option"
                isMulti={true}
                error={fieldState.error}
              />
            )}
          />
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BaseButton variant="primary-outline" type="button" onClick={onCancel}>
          <IconCustom icon={ArrowLeftIcon} size={20} /> Cancel
        </BaseButton>
        <BaseButton variant="primary" type="submit">
          Publish Load
        </BaseButton>
      </div>
    </form>
  );
};
