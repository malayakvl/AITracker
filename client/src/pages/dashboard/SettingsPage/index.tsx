import UserInfoForm, {
  type UserInfoFormData,
} from "@components/forms/UserInfoForm.tsx";
import { useAppDispatch, useAppSelector } from "@/store/hooks.ts";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { logoutUser, updateUser } from "@/store/slices/user.slice.ts";
import { ROUTES } from "@/consts/routes.const.ts";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { CameraIcon } from "lucide-react";
import { useRef, useState } from "react";
import { formatPhone } from "@lib/formatPhone.lib.ts";

const SettingsPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.user.user);

  const initials =
    (user?.firstName?.[0] || "").toUpperCase() +
    (user?.lastName?.[0] || "").toUpperCase();

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const logoutHandler = async () => {
    const resultAction = await dispatch(logoutUser());
    if (logoutUser.fulfilled.match(resultAction)) {
      navigate(ROUTES.LOGIN);
    } else if (logoutUser.rejected.match(resultAction)) {
      const error = resultAction.payload;
      toast.error(error as string, { autoClose: 3000 });
    }
  };

  const onSubmit = async (data: UserInfoFormData) => {
    const payload: any = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      company: data.company,
    };

    if (data.oldPassword && data.newPassword && data.repeatNewPassword) {
      payload.currentPassword = data.oldPassword;
      payload.password = data.newPassword;
    }
    const resultAction = await dispatch(
      updateUser({ ...payload, avatar: avatarFile }),
    );
    if (updateUser.fulfilled.match(resultAction)) {
      toast.success("Profile was updated", { autoClose: 3000 });
    } else if (updateUser.rejected.match(resultAction)) {
      const error = resultAction.payload;
      toast.error(error as string, { autoClose: 3000 });
    }
  };

  return (
    <div className="flex flex-col lg:flex-row">
      <div className="border rounded-[10px] bg-white p-[32px] w-full lg:w-[65%] lg:mr-6 mb-6 lg:mb-0">
        <UserInfoForm onSubmit={onSubmit} />
      </div>
      <div className="border rounded-[10px] bg-white p-[32px] w-full lg:w-[35%] flex flex-col justify-center items-center">
        <div className="relative mb-4">
          <div className="font-medium text-[60px] leading-[106px] w-[160px] h-[160px] bg-primary-400 text-white rounded-full flex items-center justify-center select-none overflow-hidden">
            {avatarPreview || user?.avatar ? (
              <img
                src={avatarPreview || user?.avatar || ""}
                alt="Avatar preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="relative">
                {initials}
                <span className="block w-full h-[4px] mt-[-10px] rounded" />
              </span>
            )}
          </div>
          <button
            type="button"
            className="absolute -bottom-3 -right-3 bg-white w-[48px] h-[48px] rounded-full shadow flex items-center justify-center border hover:bg-gray-100 transition"
            onClick={handleAvatarClick}
          >
            <CameraIcon className="w-6 h-6 text-gray-700" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </div>
        <h6 className="font-medium mb-1 text-center">
          {user?.firstName} {user?.lastName}
        </h6>
        <div className="text-sm font-normal text-gray-500 mb-4 text-center">
          <p>{user?.email}</p>
          <p>{formatPhone(user?.phone)}</p>
        </div>
        <BaseButton variant="primary-outline" onClick={logoutHandler}>
          Log Out
        </BaseButton>
      </div>
    </div>
  );
};

export default SettingsPage;
