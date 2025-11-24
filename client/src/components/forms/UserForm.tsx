import React, { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseInput from "../ui/BaseInput.tsx";
import { z } from "zod";
import { BaseButton } from "../ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { ArrowLeftIcon } from "@components/icons/arrowLeft.tsx";
import PhoneInputField from "@components/ui/PhoneInputField.tsx";
import { ROLE_LABELS, ROLES } from "@/consts/roles.const.ts";
import BaseSelect from "@components/ui/BaseSelect.tsx";
import type { IUser } from "@/services/user.service.interfaces.ts";
import userService from "@/services/user.service.ts";
import truckService from "@/services/truck.service.ts";

const createSchema = z.object({
  role: z.enum(
    [ROLES.DISPATCHER, ROLES.ACCOUNTANT, ROLES.DRIVER, ROLES.ADMIN],
    {
      required_error: "Please select a role",
    },
  ),
  firstName: z.string().min(2, { message: "Minimum 2 characters" }),
  lastName: z.string().min(2, { message: "Minimum 2 characters" }),
  email: z.string().email({ message: "Invalid email" }),
  phone: z.string().min(6, { message: "Invalid phone number" }),
  password: z.string().min(8, { message: "Minimum 8 characters" }),
  driverIds: z.array(z.number()).optional(),
  dispatcherIds: z.array(z.number()).optional(),
  truckId: z.number().nullable().optional(),
});

const editSchema = createSchema.extend({
  password: z.string().min(8, { message: "Minimum 8 characters" }).optional(),
});

export type CreateUserFormData = z.infer<typeof createSchema>;
export type EditUserFormData = z.infer<typeof editSchema>;
export type UserFormData = CreateUserFormData | EditUserFormData;

interface UserFormProps {
  onSubmit: (data: UserFormData) => Promise<void>;
  onCancel: () => void;
  user: IUser | null;
}

export const UserForm: React.FC<UserFormProps> = ({
  onSubmit,
  onCancel,
  user,
}) => {
  const [driversOptions, setDriversOptions] = useState<
    { label: string; value: number }[]
  >([]);
  const [dispatchersOptions, setDispatchersOptions] = useState<
    { label: string; value: number }[]
  >([]);
  const [trucksOptions, setTrucksOptions] = useState<
    { label: string; value: number }[]
  >([]);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(user ? editSchema : createSchema),
    defaultValues: {},
  });

  const selectedRole = watch("role");

  const fetchOptions = async () => {
    const [drivers, dispatchers, trucks] = await Promise.all([
      userService.getList({
        ["roles.name"]: ROLES.DRIVER,
      }),
      userService.getList({
        ["roles.name"]: ROLES.DISPATCHER,
      }),
      truckService.getList(),
    ]);
    setDispatchersOptions(
      dispatchers.map((d) => ({
        label: d.firstName + " " + d.lastName,
        value: d.id,
      })),
    );
    setDriversOptions(
      drivers.map((d) => ({
        label: d.firstName + " " + d.lastName,
        value: d.id,
      })),
    );
    setTrucksOptions(
      trucks.map((t) => ({
        label: t.truckNumber,
        value: t.id,
      })),
    );
  };

  useEffect(() => {
    fetchOptions();
  }, []);

  const prevRole = useRef<string | null>(null);

  useEffect(() => {
    // если роль поменялась и это не первый заход
    if (prevRole.current && prevRole.current !== selectedRole) {
      setValue("driverIds", []);
      setValue("dispatcherIds", []);
      setValue("truckId", null);
    }
    prevRole.current = selectedRole || null;
  }, [selectedRole, setValue]);

  useEffect(() => {
    if (user) {
      reset({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.roles[0]?.name as UserFormData["role"],
        dispatcherIds: user.dispatchers?.map((d) => d.id) || [],
        driverIds: user.drivers?.map((d) => d.id) || [],
        truckId: user.truck?.id,
      });
      setTrucksOptions((prevTrucksOptions) => {
        if (!user.truck?.id || !user.truck?.truckNumber) {
          return prevTrucksOptions;
        }

        return [
          ...prevTrucksOptions,
          {
            label: user.truck.truckNumber.toString(),
            value: user.truck.id,
          },
        ];
      });
    } else {
      reset({});
    }
  }, [user, reset]);

  const send = async (data: UserFormData) => {
    await onSubmit(data);
    reset();
  };

  const cancel = async () => {
    onCancel();
    reset();
    setDispatchersOptions([]);
    setDriversOptions([]);
  };

  const rolesOptions = useMemo(() => {
    return Object.values(ROLES)
      .filter((role) => role !== ROLES.BROKER && role !== ROLES.SUPER_ADMIN)
      .map((role) => ({
        value: role,
        label: ROLE_LABELS[role],
      }));
  }, []);

  return (
    <form onSubmit={handleSubmit(send)} className="w-full relative">
      {user && <h6 className="font-medium mb-4">Edit User</h6>}
      {!user && <h6 className="font-medium mb-4">Create new User</h6>}
      <div className="w-full grid grid-cols-1 gap-[20px] mb-[20px]">
        <Controller
          name="role"
          control={control}
          render={({ field, fieldState }) => (
            <BaseSelect
              {...field}
              name="role"
              options={rolesOptions}
              placeholder="Select an option"
              error={fieldState.error}
            />
          )}
        />
        <BaseInput
          label="First Name"
          name="firstName"
          placeholder="Enter First Name"
          type="text"
          register={register("firstName")}
          error={errors.firstName}
        />
        <BaseInput
          label="Last Name"
          name="lastName"
          placeholder="Enter Last Name"
          type="text"
          register={register("lastName")}
          error={errors.lastName}
        />
        <BaseInput
          label="Email address"
          name="email"
          placeholder="Enter email"
          type="email"
          register={register("email")}
          error={errors.email}
        />
        <PhoneInputField
          label="Phone number"
          name="phone"
          control={control}
          error={errors.phone?.message}
        />
        <BaseInput
          name="password"
          placeholder="Password"
          type="password"
          register={register("password")}
          error={errors.password}
        />
        {selectedRole === ROLES.DISPATCHER && (
          <>
            <Controller
              name="driverIds"
              control={control}
              render={({ field, fieldState }) => (
                <BaseSelect
                  {...field}
                  name="driverIds"
                  label="Drivers assigned"
                  options={driversOptions}
                  placeholder="Select an option"
                  isMulti={true}
                  isSelectAllButon={false}
                  error={fieldState.error}
                />
              )}
            />
            <Controller
              name="dispatcherIds"
              control={control}
              render={({ field, fieldState }) => (
                <BaseSelect
                  {...field}
                  name="dispatcherIds"
                  label="Dispatchers assigned"
                  options={dispatchersOptions}
                  placeholder="Select an option"
                  isMulti={true}
                  isSelectAllButon={false}
                  error={fieldState.error}
                />
              )}
            />
          </>
        )}
        {selectedRole === ROLES.DRIVER && (
          <>
            <Controller
              name="truckId"
              control={control}
              render={({ field, fieldState }) => (
                <BaseSelect
                  {...field}
                  name="truckId"
                  label="Truck assigned"
                  options={trucksOptions}
                  placeholder="Select an option"
                  isSelectAllButon={false}
                  error={fieldState.error}
                />
              )}
            />
          </>
        )}
      </div>
      <div className="grid grid-cols- md:grid-cols-2 gap-4">
        <BaseButton variant="primary-outline" type="button" onClick={cancel}>
          <IconCustom icon={ArrowLeftIcon} size={20} /> Back
        </BaseButton>
        <BaseButton variant="primary" type="submit">
          {user ? "Save" : "+ Add New"}
        </BaseButton>
      </div>
    </form>
  );
};
