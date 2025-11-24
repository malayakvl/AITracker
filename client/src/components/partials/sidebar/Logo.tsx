import { Link } from "react-router-dom";

interface SidebarLogoItem {
  menuHover: boolean;
}

const SidebarLogo = ({ menuHover }: SidebarLogoItem) => {
  return (
    <div
      className={`logo-segment bg-white z-9 border-b border-gray-800 py-[16px] px-[10px]`}
    >
      <Link to="/dashboard" className="flex justify-center items-center w-full">
        {!menuHover && (
          <img
            src="/logo3.png"
            alt="Logo"
            className="w-[40px] h-[30px] mr-[12px]"
          />
        )}
        {menuHover && (
          <div>
            <img src="/logo2.png" alt="Logo" className="mr-[12px] h-[30px]" />
          </div>
        )}
      </Link>
    </div>
  );
};

export default SidebarLogo;
