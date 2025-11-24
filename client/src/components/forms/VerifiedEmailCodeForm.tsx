import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import OtpInputGroup from "../ui/OtpInputGroup";
import authService from "@/services/auth.service.ts";
import { ROUTES } from "@/consts/routes.const.ts";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";

const verifiedEmailCodeSchema = z.object({
  code: z
    .string()
    .length(4, { message: "Code must be 4 numbers" })
    .regex(/^\d+$/, { message: "Code must contain only numbers" }),
});

export type VerifiedEmailCodeFormData = z.infer<typeof verifiedEmailCodeSchema>;

const VerifiedEmailCodeForm: React.FC = () => {
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<VerifiedEmailCodeFormData>({
    resolver: zodResolver(verifiedEmailCodeSchema),
    defaultValues: { code: "" },
  });

  const navigate = useNavigate();
  const code = watch("code");

  const onSubmit = async (data: VerifiedEmailCodeFormData) => {
    try {
      const email = localStorage.getItem("email") || "";
      await authService.confirmEmail({ email, code: data.code });
      navigate(ROUTES.VERIFIED_DONE);
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full grid grid-cols-1 gap-[20px]"
    >
      <OtpInputGroup
        length={4}
        value={code}
        onChange={(val) => setValue("code", val)}
        error={errors.code?.message}
      />
      <BaseButton variant="primary" fullWidth type="submit">
        Confirm
      </BaseButton>
    </form>
  );
};

export default VerifiedEmailCodeForm;
