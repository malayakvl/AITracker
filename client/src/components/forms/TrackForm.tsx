import React, { useEffect, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import BaseInput from "../ui/BaseInput.tsx";
import BaseSelect from "../ui/BaseSelect.tsx";
import { BaseButton } from "../ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";

import {
  TRUCK_TYPES,
  TRUCK_TYPES_LABELS_BY_VALUE,
} from "@/consts/truckTypes.const.ts";
import { TRUCK_EQUIPMENT } from "@/consts/truckEquipment.const.ts";
import BaseDateInput from "@components/ui/BaseDateInput.tsx";

// === SCHEMA ===
export const schema = z.object({
  truckNumber: z.string().max(255),
  truckVin: z.string().max(255),
  trailerNumber: z.string().max(255),
  trailerVin: z.string().max(255),
  yearOfIssue: z.string().min(4, { message: "Enter valid year" }),
  make: z.string().max(255),
  model: z.string().max(255),
  weight: z.number().positive({ message: "Weight must be positive" }),
  notes: z.string(),
  truckType: z.nativeEnum(TRUCK_TYPES, {
    errorMap: () => ({ message: "Select truck type" }),
  }),
  trailerLength: z.number().int(),
  equipment: z.array(z.string()),
});

export type TruckFormData = z.infer<typeof schema>;

interface TruckFormProps {
  onSubmit: (data: TruckFormData) => Promise<void>;
  onCancel: () => void;
  item: Partial<TruckFormData> | null;
}

export const TruckForm: React.FC<TruckFormProps> = ({
  onSubmit,
  onCancel,
  item,
}) => {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TruckFormData>({
    resolver: zodResolver(schema),
    defaultValues: {},
  });

  // === Reset form on edit ===
  useEffect(() => {
    if (item) {
      reset({
        truckNumber: item.truckNumber || "",
        truckVin: item.truckVin || "",
        trailerNumber: item.trailerNumber || "",
        trailerVin: item.trailerVin || "",
        yearOfIssue: item.yearOfIssue || "",
        make: item.make || "",
        model: item.model || "",
        weight: item.weight,
        notes: item.notes || "",
        truckType: item.truckType,
        trailerLength: item.trailerLength,
        equipment: item.equipment || [],
      });
    } else {
      reset({});
    }
  }, [item, reset]);

  const truckTypeOptions = useMemo(
    () =>
      Object.values(TRUCK_TYPES).map((value) => ({
        value,
        label: TRUCK_TYPES_LABELS_BY_VALUE[value],
      })),
    [],
  );

  const send = async (data: TruckFormData) => {
    await onSubmit(data);
    reset();
  };

  const cancel = () => {
    onCancel();
    reset();
  };

  return (
    <form onSubmit={handleSubmit(send)} className="w-full relative">
      {!item && <h6 className="font-medium mb-4">Add New Truck</h6>}
      {item && <h6 className="font-medium mb-4">Edit Truck</h6>}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[15px] mb-[15px]">
        <BaseInput
          label="Truck Number"
          name="truckNumber"
          placeholder="Enter truck number"
          type="text"
          register={register("truckNumber")}
          error={errors.truckNumber}
        />
        <BaseInput
          label="Truck VIN"
          name="truckVin"
          placeholder="Enter truck VIN"
          type="text"
          register={register("truckVin")}
          error={errors.truckVin}
        />
        <BaseInput
          label="Trailer Number"
          name="trailerNumber"
          placeholder="Enter trailer number"
          type="text"
          register={register("trailerNumber")}
          error={errors.trailerNumber}
        />
        <BaseInput
          label="Trailer VIN"
          name="trailerVin"
          placeholder="Enter trailer VIN"
          type="text"
          register={register("trailerVin")}
          error={errors.trailerVin}
        />
        <Controller
          name="yearOfIssue"
          control={control}
          render={({ field, fieldState }) => (
            <BaseDateInput
              {...field}
              placeholder="Year of Issue"
              label="Year of Issue"
              options={{
                dateFormat: "Y-m-d",
                enableTime: false,
              }}
              name="yearOfIssue"
              onChange={(date) => field.onChange(date[0]?.toISOString())}
              inputId="yearOfIssue"
              error={fieldState.error}
            />
          )}
        />
        <BaseInput
          label="Make"
          name="make"
          placeholder="Enter make"
          type="text"
          register={register("make")}
          error={errors.make}
        />
        <BaseInput
          label="Model"
          name="model"
          placeholder="Enter model"
          type="text"
          register={register("model")}
          error={errors.model}
        />
        <BaseInput
          label="Weight (kg)"
          name="weight"
          placeholder="Enter weight"
          type="number"
          register={register("weight", { valueAsNumber: true })}
          error={errors.weight}
        />
        <BaseInput
          label="Trailer Length (ft)"
          name="trailerLength"
          placeholder="Enter trailer length"
          type="number"
          register={register("trailerLength", { valueAsNumber: true })}
          error={errors.trailerLength}
        />

        <Controller
          name="truckType"
          control={control}
          render={({ field, fieldState }) => (
            <BaseSelect
              {...field}
              label="Truck Type"
              options={truckTypeOptions}
              placeholder="Select truck type"
              error={fieldState.error}
            />
          )}
        />
        <div className="col-span-2">
          <Controller
            name="equipment"
            control={control}
            render={({ field, fieldState }) => (
              <BaseSelect
                {...field}
                label="Equipment"
                options={TRUCK_EQUIPMENT}
                isMulti
                placeholder="Select equipment"
                error={fieldState.error}
              />
            )}
          />
        </div>
        <div className="col-span-2">
          <BaseInput
            label="Notes"
            name="notes"
            placeholder="Enter notes"
            type="textarea"
            register={register("notes")}
            error={errors.notes}
          />
        </div>
      </div>

      <div className="grid grid-cols- md:grid-cols-2 gap-4">
        <BaseButton variant="primary-outline" type="button" onClick={cancel}>
          <IconCustom icon={ArrowLeftIcon} size={20} /> Back
        </BaseButton>
        <BaseButton variant="primary" type="submit">
          {item ? "Save" : "+ Add New Truck"}
        </BaseButton>
      </div>
    </form>
  );
};
