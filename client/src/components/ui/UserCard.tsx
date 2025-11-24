import React, { useMemo } from "react";
import IconCustom from "@components/ui/IconCustom.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import { PhoneIcon } from "@components/icons/PhoneIcon.tsx";
import { Badge } from "@components/ui/Badge.tsx";

interface UserCardProps {
  firstName: string;
  lastName: string;
  phone: string;
  role: string;
  avatar?: string;
}

export const UserCard: React.FC<UserCardProps> = (props) => {
  const { firstName, lastName, phone, role, avatar } = props;

  const initials = useMemo(() => {
    return (
      (firstName?.[0] || "").toUpperCase() + (lastName?.[0] || "").toUpperCase()
    );
  }, [firstName, lastName]);

  return (
    <div className="border rounded-[10px] p-[15px] bg-gray-100 flex gap-[15px] items-center">
      <div className="font-medium text-[30px] leading-[48px] w-[48px] h-[48px] bg-primary-400 text-white rounded-full flex items-center justify-center select-none overflow-hidden">
        {avatar ? (
          <img
            src={avatar}
            alt="Avatar preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="relative">{initials}</span>
        )}
      </div>
      <div>
        <p className="text-black-500 font-medium mb-[5px]">
          {firstName} {lastName}
        </p>
        <Badge variant="default" className="capitalize">
          {role}
        </Badge>
      </div>
      <div className="ml-auto">
        <a href={`tel:${phone}`}>
          <BaseButton size="xs" variant="primary" round="rounded">
            <IconCustom icon={PhoneIcon} size={20} />
          </BaseButton>
        </a>
      </div>
    </div>
  );
};
