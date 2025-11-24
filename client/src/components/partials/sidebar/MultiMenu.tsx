import { Collapse } from "react-collapse";
import { NavLink, type NavLinkRenderProps } from "react-router-dom";
import type {
  SubMenuItems,
  MultiMenuItems,
} from "@components/menu/descktop.tsx";
import { useCallback } from "react";
import { useUserRoles } from "@/hooks/useUserRoles.tsx";
import { acl } from "@lib/acl.lib.tsx";

interface MultiMenuItemsProps {
  activeMultiMenu: number | null;
  index: number;
  subItem: SubMenuItems;
}

const MultiMenu = ({
  activeMultiMenu,
  index,
  subItem,
}: MultiMenuItemsProps) => {
  const userRoles = useUserRoles();
  const renderChildItem = useCallback((item: MultiMenuItems, i: number) => {
    return (
      <li key={i} className="block pl-[20px] py-[10px] first:pt-[20px]">
        <NavLink to={item.link}>
          {({ isActive }: NavLinkRenderProps) => (
            <span className={`${isActive ? "text-primary-500" : ""} link`}>
              <span className="flex-1">{item.title}</span>
            </span>
          )}
        </NavLink>
      </li>
    );
  }, []);
  return (
    <Collapse isOpened={activeMultiMenu === index}>
      <ul>
        {subItem?.children?.map((item: MultiMenuItems, i: number) =>
          acl(renderChildItem(item, i), userRoles, item.allowedRoles),
        )}
      </ul>
    </Collapse>
  );
};

export default MultiMenu;
