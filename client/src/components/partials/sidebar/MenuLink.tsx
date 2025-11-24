import React from "react";
import { NavLink } from "react-router-dom";
import IconCustom from "@components/ui/IconCustom.tsx";

const MenuLink = ({
  to,
  icon,
  title,
  menuHover,
}: {
  to: string;
  icon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  title: string;
  menuHover: boolean;
}) => (
  <NavLink
    className="menu-link flex items-center hover:text-primary-500"
    to={to}
  >
    {({ isActive }) => (
      <>
        {icon && (
          <span className={`menu-icon ${isActive ? "active" : ""}`}>
            <IconCustom icon={icon} size={30} />
          </span>
        )}
        <div
          className={`ml-[10px] text-nowrap transition-all duration-300 ${menuHover ? "opacity-100" : "opacity-0"}  ${isActive ? "text-primary-500" : ""}`}
        >
          {title}
        </div>
      </>
    )}
  </NavLink>
);

export default MenuLink;
