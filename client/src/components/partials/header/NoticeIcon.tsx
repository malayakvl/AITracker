import IconCustom from "@components/ui/IconCustom.tsx";
import { BellIcon } from "@components/icons/bell.tsx";

export const NoticeIcon = () => {
  return (
    <div className="relative hover:cursor-pointer">
      <IconCustom icon={BellIcon} size={20} className="icon" />
      <div className="absolute leading-none left-2 -top-1 px-[4px] py-[2px] bg-warning-200 text-white rounded-[12px] flex items-center justify-center">
        <span className="text-[9px] font-normal">9</span>
      </div>
    </div>
  );
};
