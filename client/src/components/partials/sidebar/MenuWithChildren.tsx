import IconCustom from "@components/ui/IconCustom";
import { ChevronDownIcon } from "@components/icons/chevron-down";
import SubMenu from "@components/partials/sidebar/SubMenu.tsx";
import type { MenuItems } from "@components/menu/descktop.tsx";

interface MenuWithChildrenProps {
  menuHover: boolean;
  item: MenuItems;
  index: number;
  onToggle: (index: number) => void;
  activeSubmenu: number | null;
  toggleMultiMenu: (index: number) => void;
  activeMultiMenu: number | null;
}

const MenuWithChildren = ({
  menuHover,
  item,
  index,
  onToggle,
  activeSubmenu,
  toggleMultiMenu,
  activeMultiMenu,
}: MenuWithChildrenProps) => {
  return (
    <>
      <div
        className={`menu-link ${
          activeSubmenu === index ? "parent_active not-collapsed" : "collapsed"
        }`}
        onClick={() => onToggle(index)}
      >
        <div className="flex items-center hover:text-primary-500 hover:cursor-pointer">
          {item.icon && (
            <span className="menu-icon">
              <IconCustom icon={item.icon} size={30} />
            </span>
          )}
          {menuHover && (
            <div className="ml-[10px] flex items-center justify-between w-full">
              {item.title}
              <IconCustom icon={ChevronDownIcon} size={16} />
            </div>
          )}
        </div>
      </div>

      {menuHover && (
        <SubMenu
          activeSubmenu={activeSubmenu}
          item={item}
          index={index}
          toggleMultiMenu={toggleMultiMenu}
          activeMultiMenu={activeMultiMenu}
        />
      )}
    </>
  );
};

export default MenuWithChildren;
