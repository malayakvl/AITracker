import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { createPortal } from "react-dom";

interface DropdownItem {
  label: string;
  className?: string;
  onClickHandler: (e: React.MouseEvent, ...args: any[]) => void;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface DropdownProps {
  label: React.ReactNode;
  items: DropdownItem[];
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  menuItemClassName?: string;
}

const Dropdown = ({
  label,
  items,
  className,
  buttonClassName,
  menuClassName,
  menuItemClassName,
}: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({
    visibility: "hidden",
    position: "fixed",
  });

  const calculatePosition = () => {
    if (!buttonRef.current || !dropdownRef.current) return null;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const dropdownRect = dropdownRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    // Перевірка вертикального простору
    const spaceBelow = viewportHeight - buttonRect.bottom;
    const spaceAbove = buttonRect.top;
    const shouldPlaceBelow =
      spaceBelow >= dropdownRect.height || spaceBelow > spaceAbove;

    // Розрахунок горизонтальної позиції
    // Завжди розміщуємо дропдаун справа від кнопки, вирівнюючи по правому краю
    let left = Math.min(
      buttonRect.right - dropdownRect.width, // Спроба вирівняти по правому краю кнопки
      viewportWidth - dropdownRect.width - 16, // Але не далі ніж край екрану - відступ
    );

    // Якщо позиція виходить від'ємною (дропдаун занадто широкий),
    // встановлюємо мінімальний відступ зліва
    left = Math.max(16, left);

    const top = shouldPlaceBelow
      ? buttonRect.bottom
      : buttonRect.top - dropdownRect.height;

    return {
      position: "fixed" as const,
      top: `${top}px`,
      left: `${left}px`,
      visibility: "visible" as const,
      zIndex: 100,
      maxWidth: "calc(100vw - 32px)", // Зменшуємо максимальну ширину для відступів з обох боків
    };
  };

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!isOpen) {
      setDropdownStyle({
        visibility: "hidden",
        position: "fixed",
        zIndex: 100,
      });
    }

    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (!isOpen) return;

    requestAnimationFrame(() => {
      const newStyle = calculatePosition();
      if (newStyle) {
        setDropdownStyle(newStyle);
      }
    });

    const handleClickOutside = (event: MouseEvent) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    let frameId: number;
    const updatePosition = () => {
      const newStyle = calculatePosition();
      if (newStyle) {
        setDropdownStyle(newStyle);
      }
      frameId = requestAnimationFrame(updatePosition);
    };

    frameId = requestAnimationFrame(updatePosition);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className={cn("relative flex items-center", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        className={cn("p-[4px]", buttonClassName)}
      >
        {label}
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            style={dropdownStyle}
            className={cn("bg-white flex flex-col", menuClassName)}
          >
            {items.map((item, index) => (
              <button
                key={index}
                onClick={(e) => {
                  item.onClickHandler(e);
                  setIsOpen(false);
                }}
                disabled={item.disabled}
                className={cn(
                  "flex w-full",
                  item.className,
                  item.disabled && "cursor-not-allowed opacity-50",
                  menuItemClassName,
                )}
              >
                {item.icon && <span className="mr-3">{item.icon}</span>}
                {item.label}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default Dropdown;
