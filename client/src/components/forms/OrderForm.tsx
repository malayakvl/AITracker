import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";

export const schema = z.object({
  cost: z.string().min(1, { message: "The field is required" }),
  comment: z.string().min(1, { message: "The field is required" }),
});

export type OrderFormData = z.infer<typeof schema>;

interface OrderFormDataProps {
  onSubmit: (data: OrderFormData) => Promise<void>;
  onCancel: () => void;
  item?: Partial<OrderFormData>;
}

export const OrderForm: React.FC<OrderFormDataProps> = ({
  onSubmit,
  onCancel,
  item,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OrderFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ...(item && item),
    },
  });

  const send = async (data: OrderFormData) => {
    await onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(send)} className="w-full relative">
      <p className="mb-[30px] text-h4">Create order</p>
      <div className="grid grid-cols-1 gap-[15px] mb-[15px]">
        <BaseInput
          name="cost"
          placeholder="Cost"
          label="cost"
          type="number"
          register={register("cost")}
          error={errors.cost}
        />
        <BaseInput
          name="comment"
          placeholder="Comment"
          label="Comment"
          type="textarea"
          register={register("comment")}
          error={errors.comment}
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
