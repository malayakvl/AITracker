import { type JSX } from "react";
import { useLocation } from "react-router-dom";
import { NoticeIcon } from "@components/partials/header/NoticeIcon.tsx";
import { UserIcon } from "@components/partials/header/UserIcon.tsx";

export const NavbarSection = (): JSX.Element => {
  const location = useLocation();
  const locationName = location.pathname.replace("/", "");
  return (
    <header className="z-10 fixed top-0 right-0 left-[64px] flex items-center justify-between bg-white border-b border-b-gray-800 py-[15px] px-[35px]">
      <div>
        <h1 className="font-normal text-lg capitalize">{locationName}</h1>
      </div>

      <div className="flex items-center gap-x-6">
        <NoticeIcon />
        <UserIcon />
      </div>
    </header>
  );
};
