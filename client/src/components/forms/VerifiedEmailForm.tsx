import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";

export const verifiedEmailSchema = z.object({
  email: z.string().email({ message: "Invalid email" }),
});

export type VerifiedEmailFormData = z.infer<typeof verifiedEmailSchema>;

const VerifiedEmailForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifiedEmailFormData>({
    resolver: zodResolver(verifiedEmailSchema),
  });

  const onSubmit = (data: VerifiedEmailFormData) => {
    console.log({ ...data });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full grid grid-cols-1 gap-[20px]"
    >
      <BaseInput
        name="email"
        key="email"
        placeholder="Enter your email"
        type="email"
        register={register("email")}
        error={errors.email}
      />

      <BaseButton variant="primary" fullWidth type="submit">
        Enter code manually
      </BaseButton>
    </form>
  );
};

export default VerifiedEmailForm;
