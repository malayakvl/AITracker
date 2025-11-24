import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";
import PhoneInputField from "@components/ui/PhoneInputField.tsx";

export const schema = z.object({
  firstName: z.string().min(2, { message: "Minimum 2 characters" }),
  lastName: z.string().min(2, { message: "Minimum 2 characters" }),
  email: z.string().email({ message: "Invalid email" }),
  phone: z.string().min(6, { message: "Invalid phone number" }),
  companyName: z.string().min(2, { message: "Minimum 2 characters" }),
});

export type TrustedCarrierFormData = z.infer<typeof schema>;

interface TrustedCarrierFormDataProps {
  onSubmit: (data: TrustedCarrierFormData) => Promise<void>;
  onCancel: () => void;
  item: Partial<TrustedCarrierFormData> | null;
}

export const TrustedCarrierForm: React.FC<TrustedCarrierFormDataProps> = ({
  onSubmit,
  onCancel,
  item,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<TrustedCarrierFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      ...(item && item),
    },
  });

  const send = async (data: TrustedCarrierFormData) => {
    await onSubmit(data);
    reset();
  };

  const cancel = async () => {
    onCancel();
    reset();
  };

  useEffect(() => {
    if (item) reset(item);
    if (!item) reset({ firstName: "", lastName: "", email: "", phone: "" });
  }, [item]);

  return (
    <form
      onSubmit={handleSubmit(send)}
      className="w-full grid grid-cols-1 gap-[20px]"
    >
      {item && <h6 className="font-medium mb-4">Edit Trusted Carrier</h6>}
      {!item && <h6 className="font-medium mb-4">Create Trusted Carrier</h6>}
      <BaseInput
        name="firstName"
        placeholder="Enter First Name"
        type="text"
        register={register("firstName")}
        error={errors.firstName}
      />
      <BaseInput
        name="lastName"
        placeholder="Enter Last Name"
        type="text"
        register={register("lastName")}
        error={errors.lastName}
      />
      <BaseInput
        name="email"
        placeholder="Enter email"
        type="email"
        register={register("email")}
        error={errors.email}
      />
      <PhoneInputField
        name="phone"
        control={control}
        error={errors.phone?.message}
      />
      <BaseInput
        name="companyName"
        placeholder="Enter company name"
        type="companyName"
        register={register("companyName")}
        error={errors.companyName}
      />
      <div className="grid grid-cols- md:grid-cols-2 gap-4">
        <BaseButton variant="primary-outline" type="button" onClick={cancel}>
          <IconCustom icon={ArrowLeftIcon} size={20} /> Cancel
        </BaseButton>
        <BaseButton variant="primary" type="submit">
          {item ? "Save" : "Create"}
        </BaseButton>
      </div>
    </form>
  );
};
