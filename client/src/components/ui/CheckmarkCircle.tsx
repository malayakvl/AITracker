import IconCustom from "../../../src/components/ui/IconCustom";
import { MyCheckIcon } from "../icons/check.tsx";

export const CheckmarkCircle = () => {
  return (
    <div
      className={
        "w-[84px] h-[84px] bg-success-500 rounded-full flex items-center justify-center"
      }
    >
      <div
        className={
          "w-[72px] h-[72px] bg-success-500 rounded-full flex items-center justify-center"
        }
      >
        <IconCustom icon={MyCheckIcon} size={30} className="" />
      </div>
    </div>
  );
};
