import { useEffect, useRef, useState } from "react";
import SidebarLogo from "./Logo";
import SimpleBar from "simplebar-react";
import NavMenu from "@components/partials/sidebar/NavMenu.tsx";
import { menuItems } from "@components/menu/descktop.tsx";
import "simplebar-react/dist/simplebar.min.css";

const Sidebar = () => {
  const scrollableNodeRef = useRef<HTMLInputElement>(null);
  const [scroll, setScroll] = useState(false);
  const [menuHover, setMenuHover] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (
        scrollableNodeRef?.current &&
        scrollableNodeRef?.current.scrollTop > 0
      ) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };
    if (scrollableNodeRef?.current) {
      scrollableNodeRef?.current.addEventListener("scroll", handleScroll);
    }
  }, [scrollableNodeRef]);

  return (
    <div
      className={`sidebar-wrapper z-20 ${!menuHover ? "w-[64px] close_sidebar" : "w-[280px]"}`}
      onMouseEnter={() => {
        setMenuHover(true);
      }}
      onMouseLeave={() => {
        setMenuHover(false);
      }}
    >
      <SidebarLogo menuHover={menuHover} />
      <div
        className={`sidebar-menu-wrapper z-1 ${scroll ? " opacity-100" : " opacity-0"}`}
      />
      <SimpleBar
        className="sidebar-menu"
        scrollableNodeProps={{ ref: scrollableNodeRef }}
      >
        <NavMenu menuHover={menuHover} menus={menuItems} />
      </SimpleBar>
    </div>
  );
};

export default Sidebar;
