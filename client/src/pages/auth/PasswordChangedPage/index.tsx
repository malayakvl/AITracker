import { BaseButton } from "../../../components/ui/BaseButton.tsx";
import IconCustom from "../../../components/ui/IconCustom.tsx";
import { MyCheckIcon } from "../../../components/icons/check.tsx";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/consts/routes.const.ts";

const PasswordChangedPage = () => {
  const navigate = useNavigate();
  const continueHandler = () => navigate(ROUTES.LOGIN);
  return (
    <>
      <div
        className={
          "w-[84px] h-[84px] bg-success-500 rounded-full flex items-center justify-center mx-auto"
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
      <h2 className="my-[10px] text-center">Password Changed</h2>
      <p className="text-center mb-[35px]">
        Your password has been securely updated
      </p>
      <BaseButton onClick={continueHandler} variant="primary" fullWidth>
        Continue
      </BaseButton>
    </>
  );
};

export default PasswordChangedPage;
