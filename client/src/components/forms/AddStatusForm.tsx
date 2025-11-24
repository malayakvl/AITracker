import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";
import BaseSelect from "@components/ui/BaseSelect.tsx";
import {
  LOAD_STATUS_LABELS_BY_VALUE,
  LOAD_STATUSES,
  type LoadStatusType,
} from "@/consts/statuses.const.ts";
const loadStatusValues = Object.values(LOAD_STATUSES).filter(
  (s) => s !== LOAD_STATUSES.AVAILABLE,
) as [
  Exclude<LoadStatusType, typeof LOAD_STATUSES.AVAILABLE>,
  ...LoadStatusType[],
];
export const schema = z.object({
  status: z.enum(loadStatusValues, {
    required_error: "The field is required",
    invalid_type_error: "Invalid status",
  }),
});

export type AddStatusFormData = z.infer<typeof schema>;

interface AddStatusFormProps {
  onSubmit: (data: AddStatusFormData) => Promise<void>;
  onCancel: () => void;
}

export const AddStatusForm: React.FC<AddStatusFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const { handleSubmit, reset, control } = useForm<AddStatusFormData>({
    resolver: zodResolver(schema),
  });

  const send = async (data: AddStatusFormData) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(send)} className="w-full relative">
      <p className="mb-[30px] text-h4">Add status</p>
      <div className="grid grid-cols-1 gap-[15px] mb-[15px]">
        <Controller
          name="status"
          control={control}
          render={({ field, fieldState }) => (
            <BaseSelect
              {...field}
              value={field.value}
              name="status"
              label="Status"
              options={Object.values(LOAD_STATUSES)
                .filter((status) => status !== LOAD_STATUSES.AVAILABLE)
                .map((name) => ({
                  value: name as string,
                  label: LOAD_STATUS_LABELS_BY_VALUE[name] as string,
                }))}
              placeholder="Select an option"
              error={fieldState.error}
            />
          )}
        />
      </div>
      <div className="grid grid-cols- md:grid-cols-2 gap-4">
        <BaseButton variant="primary-outline" type="button" onClick={onCancel}>
          <IconCustom icon={ArrowLeftIcon} size={20} /> Back
        </BaseButton>
        <BaseButton variant="primary" type="submit">
          Send
        </BaseButton>
      </div>
    </form>
  );
};
