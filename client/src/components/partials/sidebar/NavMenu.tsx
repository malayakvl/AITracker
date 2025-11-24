import { useEffect, useState, useMemo, useCallback } from "react";
import { useLocation } from "react-router-dom";
import MenuLink from "@components/partials/sidebar/MenuLink.tsx";
import MenuWithChildren from "@components/partials/sidebar/MenuWithChildren.tsx";
import type {
  MenuItems,
  MultiMenuItems,
  SubMenuItems,
} from "@components/menu/descktop.tsx";
import { acl } from "@lib/acl.lib.tsx";
import { useUserRoles } from "@/hooks/useUserRoles.tsx";

type NavMenuProps = {
  menus: Array<MenuItems>;
  menuHover: boolean;
};

const NavMenu = ({ menus, menuHover }: NavMenuProps) => {
  const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
  const [activeMultiMenu, setMultiMenu] = useState<number | null>(null);
  const location = useLocation();
  const locationName = location.pathname.replace("/", "");
  const userRoles = useUserRoles();

  const isLocationMatch = useMemo(
    () => (targetLocation: string | undefined) => {
      return (
        targetLocation &&
        (locationName === targetLocation ||
          locationName.startsWith(`${targetLocation}/`))
      );
    },
    [locationName],
  );

  const activeMenu = useMemo(() => {
    let submenuIndex: number | null = null;
    let multiMenuIndex: number | null = null;

    menus.forEach((item: MenuItems, i: number) => {
      if (isLocationMatch(item.link)) submenuIndex = i;

      item.children?.forEach((childItem: SubMenuItems, j: number) => {
        if (isLocationMatch(childItem.link)) submenuIndex = i;

        childItem.children?.forEach((nestedItem: MultiMenuItems) => {
          if (isLocationMatch(nestedItem.link)) {
            submenuIndex = i;
            multiMenuIndex = j;
          }
        });
      });
    });

    return { submenuIndex, multiMenuIndex };
  }, [location, menus]);

  useEffect(() => {
    setActiveSubmenu(activeMenu.submenuIndex);
    setMultiMenu(activeMenu.multiMenuIndex);
  }, [activeMenu]);

  useEffect(() => {
    if (!menuHover) {
      setActiveSubmenu(null);
      setMultiMenu(null);
    }
  }, [menuHover]);

  const toggleSubmenu = useCallback((index: number) => {
    setActiveSubmenu((prev) => (prev === index ? null : index));
  }, []);

  const toggleMultiMenu = useCallback(
    (index: number) => setMultiMenu((prev) => (prev === index ? null : index)),
    [],
  );

  const renderMenuItem = (item: MenuItems, index: number) => {
    const isHeader = item.isHeadr && !item.children;
    const isMenuLink = !item.children && !item.isHeadr;
    return (
      <li
        key={index}
        className={`single-sidebar-menu [&:not(:empty)]:py-[10px] ${
          activeSubmenu === index ? "open" : ""
        }`}
      >
        {isHeader && menuHover && (
          <div className="uppercase text-caption text-gray-600">
            {item.title}
          </div>
        )}

        {isMenuLink &&
          item.link &&
          acl(
            <MenuLink
              to={item.link}
              title={item.title}
              icon={item.icon}
              menuHover={menuHover}
            />,
            userRoles,
            item.allowedRoles,
          )}

        {item.children &&
          acl(
            <MenuWithChildren
              item={item}
              index={index}
              onToggle={toggleSubmenu}
              activeSubmenu={activeSubmenu}
              toggleMultiMenu={toggleMultiMenu}
              activeMultiMenu={activeMultiMenu}
              menuHover={menuHover}
            />,
            userRoles,
            item.allowedRoles,
          )}
      </li>
    );
  };

  return <ul>{menus.map((item, i) => renderMenuItem(item, i))}</ul>;
};

export default NavMenu;
