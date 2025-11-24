import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/consts/routes.const.ts";
import authService from "@/services/auth.service.ts";
import { useLocation } from "react-router-dom";

export const setNewPasswordSchema = z.object({
  password: z
    .string()
    .min(8, { message: "Must be at least 8 characters, letters and numbers" }),
  newPassword: z.string().min(8, { message: "Must mach the first field" }),
});

export type SetNewPasswordData = z.infer<typeof setNewPasswordSchema>;

const SetNewPasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SetNewPasswordData>({
    resolver: zodResolver(setNewPasswordSchema),
  });

  const onSubmit = async (data: SetNewPasswordData) => {
    try {
      const searchParams = new URLSearchParams(location.search);
      const token = searchParams.get("token") || "";
      await authService.resetPassword({ token, newPassword: data.newPassword });

      toast.success("Password changed successfully");
      navigate(ROUTES.CHANGED_PASSWORD);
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
        name="password"
        key="password"
        placeholder="Enter your new password"
        type="password"
        register={register("password")}
        error={errors.password}
      />
      <BaseInput
        name="newPassword"
        key="newPassword"
        placeholder="Confirm your password"
        type="password"
        register={register("newPassword")}
        error={errors.newPassword}
      />

      <BaseButton variant="primary" type="submit" fullWidth>
        Set new password
      </BaseButton>
    </form>
  );
};

export default SetNewPasswordForm;
