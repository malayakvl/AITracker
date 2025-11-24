import { Collapse } from "react-collapse";
import { NavLink, type NavLinkRenderProps } from "react-router-dom";
import MultiMenu from "@components/partials/sidebar/MultiMenu.tsx";
import { ChevronDownIcon } from "@components/icons/chevron-down.tsx";
import IconCustom from "@components/ui/IconCustom.tsx";
import type { MenuItems, SubMenuItems } from "@components/menu/descktop.tsx";
import { useCallback } from "react";
import { useUserRoles } from "@/hooks/useUserRoles.tsx";
import { acl } from "@lib/acl.lib.tsx";

interface SubmenuItemsProps {
  activeSubmenu: number | null;
  item: MenuItems;
  index: number;
  toggleMultiMenu: (index: number) => void;
  activeMultiMenu: number | null;
}

const SubMenu = ({
  activeSubmenu,
  item,
  index,
  toggleMultiMenu,
  activeMultiMenu,
}: SubmenuItemsProps) => {
  const userRoles = useUserRoles();
  const renderChildItem = useCallback(
    (subItem: SubMenuItems, subIndex: number) => {
      return (
        <li
          key={subIndex}
          className="block pl-[20px] py-[10px] first:pt-[20px]"
        >
          {subItem?.children && (
            <>
              <div
                onClick={() => toggleMultiMenu(subIndex)}
                className={`${activeMultiMenu === subIndex ? "text-primary-500" : ""} link`}
              >
                <span className="flex-1">{subItem.title}</span>
                <IconCustom icon={ChevronDownIcon} size={16} />
              </div>
              <MultiMenu
                activeMultiMenu={activeMultiMenu}
                index={subIndex}
                subItem={subItem}
              />
            </>
          )}
          {subItem?.link && (
            <NavLink to={subItem.link}>
              {({ isActive }: NavLinkRenderProps) => (
                <span className={`${isActive ? "text-primary-500" : ""} link`}>
                  <span className="flex-1">{subItem.title}</span>
                </span>
              )}
            </NavLink>
          )}
        </li>
      );
    },
    [activeMultiMenu, toggleMultiMenu],
  );

  return (
    <Collapse isOpened={activeSubmenu === index}>
      <ul className="sub-menu">
        {item.children?.map((subItem: SubMenuItems, subIndex: number) =>
          acl(
            renderChildItem(subItem, subIndex),
            userRoles,
            subItem.allowedRoles,
          ),
        )}
      </ul>
    </Collapse>
  );
};

export default SubMenu;
