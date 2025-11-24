import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import CustomCheckbox from "../ui/CustomCheckbox.tsx";
import { ROUTES } from "@/consts/routes.const.ts";
import authService from "@/services/auth.service.ts";
import { ROLES } from "@/consts/roles.const.ts";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import PhoneInputField from "@components/ui/PhoneInputField.tsx";

const registrationSchema = z.object({
  role: z
    .enum([ROLES.BROKER, ROLES.ADMIN], {
      required_error: "Please select a role",
    })
    .optional(),
  firstName: z.string().min(2, { message: "Minimum 2 characters" }),
  lastName: z.string().min(2, { message: "Minimum 2 characters" }),
  email: z.string().email({ message: "Invalid email" }),
  phone: z.string().min(6, { message: "Invalid phone number" }),
  company: z.string().min(1, { message: "Minimum 1 characters" }),
  // mcNumber: z.string().optional(),
  password: z.string().min(8, { message: "Minimum 8 characters" }),
  agreed: z.boolean().optional(),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const agreed = watch("agreed");
  // const role = watch("role");

  const onSubmit = async (data: RegistrationFormData) => {
    try {
      const res = await authService.registration({
        ...data,
        role: ROLES.BROKER,
      });
      localStorage.setItem("email", data.email);
      if (res) {
        navigate(ROUTES.VERIFIED_CODE);
      }
    } catch (err) {
      toast.error(getErrorMessage(err), { autoClose: 3000 });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full grid grid-cols-1 gap-[20px]"
    >
      {/*<Controller*/}
      {/*  name="role"*/}
      {/*  control={control}*/}
      {/*  render={({ field, fieldState }) => (*/}
      {/*    <BaseSelect*/}
      {/*      {...field}*/}
      {/*      name="role"*/}
      {/*      options={SELECTED_ROLES}*/}
      {/*      placeholder="Select an option"*/}
      {/*      error={fieldState.error}*/}
      {/*    />*/}
      {/*  )}*/}
      {/*/>*/}
      <BaseInput
        name="firstName"
        placeholder="Enter your First Name"
        type="text"
        register={register("firstName")}
        error={errors.firstName}
      />
      <BaseInput
        name="lastName"
        placeholder="Enter your Last Name"
        type="text"
        register={register("lastName")}
        error={errors.lastName}
      />
      <BaseInput
        name="email"
        placeholder="Enter your email"
        type="email"
        register={register("email")}
        error={errors.email}
      />
      <BaseInput
        name="company"
        placeholder="Enter your company"
        type="text"
        register={register("company")}
        error={errors.company}
      />
      {/*{role === ROLES.ADMIN && (*/}
      {/*  <BaseInput*/}
      {/*    name="mcNumber"*/}
      {/*    placeholder="Enter your mcNumber"*/}
      {/*    type="text"*/}
      {/*    register={register("mcNumber")}*/}
      {/*    error={errors.mcNumber}*/}
      {/*  />*/}
      {/*)}*/}
      <PhoneInputField
        name="phone"
        control={control}
        error={errors.phone?.message}
      />
      <BaseInput
        name="password"
        placeholder="Enter your password"
        type="password"
        register={register("password")}
        error={errors.password}
      />
      <Controller
        name="agreed"
        control={control}
        render={({ field: { value, onChange }, fieldState }) => (
          <CustomCheckbox
            value={value || false}
            onChange={(e) => onChange(e.target.checked)}
            name="agreed"
            label={
              <span>
                I accept&nbsp;
                <Link
                  className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300"
                  to={ROUTES.TERMS}
                >
                  Terms of Use
                </Link>{" "}
                and&nbsp;
                <Link
                  className="outline-transparent hover:text-gray-500 text-primary-500 underline transition-colors duration-300"
                  to={ROUTES.PRIVACY}
                >
                  Privacy Policy
                </Link>
              </span>
            }
            error={fieldState.error}
          />
        )}
      />

      <BaseButton disabled={!agreed} type="submit" fullWidth>
        Sign Up
      </BaseButton>
    </form>
  );
};

export default RegisterForm;
