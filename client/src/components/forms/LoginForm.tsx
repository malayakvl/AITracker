import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import CustomCheckbox from "../ui/CustomCheckbox.tsx";
import { BaseButton } from "../ui/BaseButton.tsx";
import { loginUser } from "@/store/slices/user.slice.ts";
import { useAppDispatch } from "@/store/hooks.ts";
import { ROUTES } from "@/consts/routes.const.ts";
import { toast } from "react-toastify";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email" }),
  password: z.string().min(8, { message: "Minimum 8 characters" }),
  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

const LoginForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const rememberMe = watch("rememberMe");

  const onSubmit = async (data: LoginFormData) => {
    const resultAction = await dispatch(loginUser({ ...data, rememberMe }));
    if (loginUser.fulfilled.match(resultAction)) {
      navigate(ROUTES.DASHBOARD);
    } else if (loginUser.rejected.match(resultAction)) {
      const error = resultAction.payload;
      toast.error(error as string, { autoClose: 3000 });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full grid grid-cols-1 gap-[20px]"
    >
      <BaseInput
        name="email"
        placeholder="Enter your email"
        type="email"
        register={register("email")}
        error={errors.email}
      />
      <BaseInput
        name="password"
        placeholder="Password"
        type="password"
        register={register("password")}
        error={errors.password}
      />

      <div className="flex flex-wrap items-center justify-between">
        <Controller
          name="rememberMe"
          control={control}
          render={({ field: { value, onChange }, fieldState }) => (
            <CustomCheckbox
              value={value || false}
              onChange={(e) => onChange(e.target.checked)}
              name="rememberMe"
              label="Remember me"
              error={fieldState.error}
            />
          )}
        />
        <Link
          className="outline-transparent text-gray-500 hover:text-primary-500 no-underline transition-colors duration-300"
          to="/forgot"
        >
          Forgot password?
        </Link>
      </div>

      <BaseButton variant="primary" fullWidth type="submit">
        Continue
      </BaseButton>
    </form>
  );
};

export default LoginForm;
