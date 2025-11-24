import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import PhoneInputField from "@components/ui/PhoneInputField.tsx";
import type { RootState } from "@/store/store.ts";
import { useAppSelector } from "@/store/hooks.ts";

export const userInfoSchema = z
  .object({
    firstName: z.string().min(2, { message: "Minimum 2 characters" }),
    company: z.string().min(2, { message: "Minimum 2 characters" }),
    lastName: z.string().min(2, { message: "Minimum 2 characters" }),
    email: z.string().email({ message: "Invalid email" }),
    phone: z.string().min(10, { message: "Invalid phone number" }),
    oldPassword: z.string().optional(),
    newPassword: z.string().optional(),
    repeatNewPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      const { oldPassword, newPassword, repeatNewPassword } = data;

      const anyPasswordFilled =
        !!oldPassword?.length ||
        !!newPassword?.length ||
        !!repeatNewPassword?.length;

      if (anyPasswordFilled) {
        return (
          (oldPassword?.length ?? 0) >= 8 &&
          (newPassword?.length ?? 0) >= 8 &&
          (repeatNewPassword?.length ?? 0) >= 8 &&
          newPassword === repeatNewPassword
        );
      }

      return true;
    },
    {
      message: "To change your password, fill all fields correctly",
      path: ["repeatNewPassword"],
    },
  );

export type UserInfoFormData = z.infer<typeof userInfoSchema>;

interface UserInfoFormProps {
  onSubmit: (data: UserInfoFormData) => Promise<void>;
}

const UserInfoForm: React.FC<UserInfoFormProps> = ({ onSubmit }) => {
  const user = useAppSelector((state: RootState) => state.user.user);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserInfoFormData>({
    resolver: zodResolver(userInfoSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      company: user?.company.name || "",
    },
  });
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-4"
      >
        <h6 className="font-medium mb-4 md:col-span-2">User Info</h6>
        <BaseInput
          label="First Name"
          name="firstName"
          placeholder="Enter your First Name"
          type="text"
          register={register("firstName")}
          error={errors.firstName}
        />
        <BaseInput
          label="Last Name"
          name="lastName"
          placeholder="Enter your Last Name"
          type="text"
          register={register("lastName")}
          error={errors.lastName}
        />
        <BaseInput
          label="Email"
          name="email"
          placeholder="Enter your email"
          type="email"
          register={register("email")}
          error={errors.email}
        />
        <PhoneInputField
          label="Phone"
          name="phone"
          control={control}
          error={errors.phone?.message}
        />
        <BaseInput
          label="Company"
          name="company"
          placeholder="Enter your company"
          register={register("company")}
          error={errors.company}
        />
        <span className="col-span-1 md:col-span-2 mt-3 border border-b border-solid border-[#0000000D]" />
        <h6 className="font-medium mb-4 mt-4 md:col-span-2">Password</h6>
        <BaseInput
          label="Old Password"
          name="oldPassword"
          placeholder="Enter your old password"
          type="password"
          register={register("oldPassword")}
          error={errors.oldPassword}
        />
        <div />
        <BaseInput
          label="New Password"
          name="newPassword"
          placeholder="Enter new password"
          type="password"
          register={register("newPassword")}
          error={errors.newPassword}
        />
        <BaseInput
          label="Repeat New Password"
          name="repeatNewPassword"
          placeholder="Confirm new password"
          type="password"
          register={register("repeatNewPassword")}
          error={errors.repeatNewPassword}
        />
        <div>
          <BaseButton variant="primary" className="mt-4" type="submit">
            Save changes
          </BaseButton>
        </div>
      </form>
    </>
  );
};

export default UserInfoForm;
