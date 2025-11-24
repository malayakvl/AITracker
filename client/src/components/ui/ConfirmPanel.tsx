import React from "react";
import SlidingPanel from "@components/ui/SlidingPanel";
import { BaseButton } from "@components/ui/BaseButton.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { MyLogoIcon } from "@components/icons/logo.tsx";

type ConfirmDeletePanelProps = {
  isActive: boolean;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
  onConfirm: () => void;
  onCancel?: () => void;
  text?: string;
  subText?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

export const ConfirmPanel: React.FC<ConfirmDeletePanelProps> = ({
  isActive,
  setIsActive,
  onConfirm,
  onCancel,
  text = "Do it?",
  subText = "Are you sure?",
  confirmButtonText = "Delete",
  cancelButtonText = "Cancel",
}) => {
  return (
    <SlidingPanel
      active={isActive}
      setIsActive={setIsActive}
      position="right"
      size="sm"
    >
      <div className="flex flex-col min-h-full justify-center items-center text-center">
        <div className="mb-[16px]">
          <IconCustom icon={MyLogoIcon} size={46} />
        </div>
        <h2 className="mb-[8px] capitalize">{text}</h2>
        <p className="mb-[24px]">{subText}</p>
        <div className="flex gap-4 w-full max-w-[350px]">
          <BaseButton
            variant="danger"
            fullWidth
            onClick={() => {
              onConfirm();
              setIsActive(false);
            }}
          >
            {confirmButtonText}
          </BaseButton>
          <BaseButton
            variant="primary-outline"
            fullWidth
            onClick={() => {
              setIsActive(false);
              onCancel?.();
            }}
          >
            {cancelButtonText}
          </BaseButton>
        </div>
      </div>
    </SlidingPanel>
  );
};
