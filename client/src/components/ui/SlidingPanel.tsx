import React, { useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@lib/utils.ts";
import { CloseIcon } from "@components/icons/Close.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import { CSSTransition } from "react-transition-group";

const panelVariants = cva(
  "fixed top-0 bottom-0 w-72 bg-white transform transition-transform duration-300 w-full border overflow-y-auto py-[40px] px-[30px]",
  {
    variants: {
      position: {
        left: "left-0 -translate-x-full",
        right: "right-0 translate-x-full",
      },
      active: {
        true: "translate-x-0",
        false: "",
      },
      size: {
        lg: "max-w-[780px]",
        md: "max-w-[600px]",
        sm: "max-w-[420px]",
      },
    },
    defaultVariants: {
      position: "right",
      active: false,
      size: "md",
    },
  },
);

interface SlidingPanelProps
  extends VariantProps<typeof panelVariants>,
    React.HTMLAttributes<HTMLDivElement> {
  active: boolean;
  position: "left" | "right";
  children: React.ReactNode;
  setIsActive: React.Dispatch<React.SetStateAction<boolean>>;
}

const SlidingPanel: React.FC<SlidingPanelProps> = ({
  active,
  position,
  size,
  children,
  setIsActive,
  ...props
}) => {
  const backdropRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (active) {
      document.body.classList.add("overlay-body");
    } else {
      document.body.classList.remove("overlay-body");
    }
    return () => {
      document.body.classList.remove("overlay-body");
    };
  }, [active]);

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
        classNames={position === "right" ? "slide-right" : "slide-left"}
      >
        <div
          ref={contentRef}
          className="fixed inset-0 z-[100] flex items-center justify-center "
        >
          <div
            className={cn(panelVariants({ active, position, size }))}
            {...props}
          >
            <IconCustom
              icon={CloseIcon}
              size={30}
              className="absolute right-[20px] top-[20px] cursor-pointer transition-colors hover:text-warning-200"
              onClick={() => setIsActive(false)}
            />
            {children}
          </div>
        </div>
      </CSSTransition>
    </>
  );
};

export default SlidingPanel;
