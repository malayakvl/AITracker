import React from "react";
import type { IUser } from "@/services/user.service.interfaces.ts";

interface AvatarProps {
  user: IUser;
  fontSize?: string;
  lineHeight?: string;
  width?: string;
  height?: string;
  additionalClasses?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  user,
  fontSize = "30px",
  lineHeight = "40px",
  width = "64px",
  height = "64px",
  additionalClasses = "",
}) => {
  const initials =
    (user?.firstName?.[0] || "").toUpperCase() +
    (user?.lastName?.[0] || "").toUpperCase();

  return (
    <div
      className={`font-medium bg-primary-400 text-white rounded-full flex items-center justify-center select-none overflow-hidden ${additionalClasses}`}
      style={{
        fontSize,
        lineHeight,
        width,
        height,
      }}
    >
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt="Avatar preview"
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="relative">{initials}</span>
      )}
    </div>
  );
};
