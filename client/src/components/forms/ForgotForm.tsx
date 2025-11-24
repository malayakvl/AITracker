import React from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { BaseButton } from "../ui/BaseButton.tsx";
import CustomCheckbox from "../ui/CustomCheckbox.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import authService from "@/services/auth.service.ts";

export const forgotSchema = z.object({
  email: z.string().email({ message: "Invalid email" }),
  agreed: z.boolean().optional(),
});

export type ForgotFormData = z.infer<typeof forgotSchema>;

const ForgotForm: React.FC = () => {
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
  });

  const agreed = watch("agreed");

  const onSubmit = async (data: ForgotFormData) => {
    try {
      await authService.requestPasswordReset({ email: data.email });
      toast.success("Password reset link sent to your email");
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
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

      <Controller
        name="agreed"
        control={control}
        render={({ field: { value, onChange }, fieldState }) => (
          <CustomCheckbox
            value={value || false}
            onChange={(e) => onChange(e.target.checked)}
            name="agreed"
            label="I’m not a robot"
            error={fieldState.error}
          />
        )}
      />

      <BaseButton disabled={!agreed} variant="primary" fullWidth type="submit">
        Send
      </BaseButton>
    </form>
  );
};

export default ForgotForm;
