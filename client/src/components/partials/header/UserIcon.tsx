import { NavLink } from "react-router-dom";
import { ROUTES } from "@/consts/routes.const.ts";
import { useAppSelector } from "@/store/hooks.ts";

export const UserIcon = () => {
  const user = useAppSelector((state) => state.user.user);

  const initials =
    (user?.firstName?.[0] || "").toUpperCase() +
    (user?.lastName?.[0] || "").toUpperCase();

  const avatarUrl = user?.avatar ? user.avatar : null;

  return (
    <NavLink to={ROUTES.SETTINGS}>
      <div className="w-[32px] h-[32px] bg-primary-400 flex justify-center items-center text-white rounded-full hover:cursor-pointer hover:opacity-80 transition-opacity relative overflow-hidden">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          initials
        )}
      </div>
      <div className="absolute right-9 bottom-3.5 w-[10px] h-[10px] bg-success-200 rounded-full border-white border-[2px]" />
    </NavLink>
  );
};
