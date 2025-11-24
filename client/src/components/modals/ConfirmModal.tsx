import React from "react";
import ModalPanel from "@components/ui/ModalPanel.tsx";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { MyLogoIcon } from "@components/icons/logo.tsx";

interface IConfirmModalProps {
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  text?: string;
  onConfirm: () => void;
}

const ConfirmModal = ({
  text = "Are you sure?",
  onConfirm,
  isActive,
  setIsActive,
}: IConfirmModalProps) => {
  const onConfirmHandler = () => {
    onConfirm();
    setIsActive(false);
  };

  return (
    <ModalPanel
      active={isActive}
      setIsActive={setIsActive}
      manipulateOverlay={false}
    >
      <div className="flex flex-col min-h-full justify-center items-center text-center">
        <div className="mb-[16px]">
          <IconCustom icon={MyLogoIcon} size={46} />
        </div>
        <h4 className="mb-[20px]">{text}</h4>
        <div className="flex gap-4 w-full max-w-[350px]">
          <BaseButton
            variant="danger"
            fullWidth
            type="button"
            onClick={() => setIsActive(false)}
          >
            No
          </BaseButton>
          <BaseButton
            fullWidth
            onClick={onConfirmHandler}
            variant="primary-outline"
          >
            Yes
          </BaseButton>
        </div>
      </div>
    </ModalPanel>
  );
};

export default ConfirmModal;
