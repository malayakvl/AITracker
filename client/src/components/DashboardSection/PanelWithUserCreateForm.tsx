import React, { useEffect, useState } from "react";
import SlidingPanel from "@components/ui/SlidingPanel.tsx";
import { toast } from "react-toastify";
import { getErrorMessage } from "@lib/getErrorMessage.lib.ts";
import type { IUser } from "@/services/user.service.interfaces.ts";
import {
  type CreateUserFormData,
  type EditUserFormData,
  UserForm,
  type UserFormData,
} from "@components/forms/UserForm.tsx";
import userService from "@/services/user.service.ts";

interface UserPanelFormFormProps {
  className?: string;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  updatedUserId?: number | null;
}

export const PanelWithUserCreateForm = ({
  className = "",
  setRefresh,
  isActive,
  setIsActive,
  updatedUserId,
}: UserPanelFormFormProps): React.JSX.Element => {
  const [user, setUser] = useState<IUser | null>(null);

  const fetchItem = async () => {
    if (updatedUserId) {
      const data = await userService.getOne(updatedUserId);
      setUser(data);
    }
  };

  useEffect(() => {
    if (updatedUserId) {
      fetchItem();
    } else {
      setUser(null);
    }
  }, [updatedUserId]);

  const onSubmit = async (data: UserFormData) => {
    try {
      if (updatedUserId) {
        await userService.update(updatedUserId, data as EditUserFormData);
      } else {
        await userService.create(data as CreateUserFormData);
      }
      setRefresh((refresh) => !refresh);
      setIsActive(false);
      toast.success(
        `User ${updatedUserId ? "updated" : "added"} successfully.`,
      );
    } catch (error) {
      toast.error(getErrorMessage(error), { autoClose: 3000 });
    }
  };

  const onCancel = () => {
    setIsActive(false);
  };

  return (
    <div className={className}>
      <SlidingPanel
        setIsActive={setIsActive}
        active={isActive}
        position="right"
        size="lg"
      >
        <UserForm onSubmit={onSubmit} onCancel={onCancel} user={user} />
      </SlidingPanel>
    </div>
  );
};
