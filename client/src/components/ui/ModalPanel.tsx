import React, { useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@lib/utils.ts";
import { CloseIcon } from "@components/icons/Close.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { CSSTransition } from "react-transition-group";

const panelVariants = cva(
  "relative w-full bg-white border rounded-[10px] py-[40px] px-[30px]",
  {
    variants: {
      size: {
        lg: "max-w-[780px]",
        md: "max-w-[600px]",
        sm: "max-w-[420px]",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

interface ModalPanelProps
  extends VariantProps<typeof panelVariants>,
    React.HTMLAttributes<HTMLDivElement> {
  active: boolean;
  manipulateOverlay?: boolean;
  children: React.ReactNode;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
}

const ModalPanelContent: React.FC<
  Omit<ModalPanelProps, "active" | "manipulateOverlay">
> = ({ size, children, setIsActive, ...props }) => {
  return (
    <div className={cn(panelVariants({ size }))} {...props}>
      <IconCustom
        icon={CloseIcon}
        size={30}
        className="absolute right-[20px] top-[20px] cursor-pointer transition-colors hover:text-warning-200"
        onClick={() => setIsActive(false)}
      />
      {children}
    </div>
  );
};

const ModalPanel: React.FC<ModalPanelProps> = (props) => {
  const {
    active,
    setIsActive,
    manipulateOverlay = true,
    ...contentProps
  } = props;
  const backdropRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (!manipulateOverlay) return;
    if (active) {
      document.body.classList.add("overlay-body");
    } else {
      document.body.classList.remove("overlay-body");
    }
    return () => {
      document.body.classList.remove("overlay-body");
    };
  }, [active, manipulateOverlay]);

  return (
    <>
      <CSSTransition
        in={active}
        nodeRef={backdropRef}
        timeout={300}
        unmountOnExit
        classNames="fade"
      >
        <div
          ref={backdropRef}
          className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
        />
      </CSSTransition>

      <CSSTransition
        in={active}
        nodeRef={contentRef}
        timeout={300}
        unmountOnExit
        classNames="fade"
      >
        <div
          ref={contentRef}
          className="fixed inset-0 z-[110] flex items-center justify-center "
        >
          <ModalPanelContent {...contentProps} setIsActive={setIsActive} />
        </div>
      </CSSTransition>
    </>
  );
};

export default ModalPanel;
