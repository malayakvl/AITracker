import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import CustomLogo from "../components/ui/CustomLogo.js";

const AuthLayout = () => {
  return (
    <Suspense fallback={<span></span>}>
      <div className="container">
        <div className="flex justify-center items-center min-h-screen py-[60px]">
          <div className="w-[480px] sm:max-m-[480px]">
            <CustomLogo />
            <div className="mt-[30px] border rounded-[10px] bg-white py-[20px] sm:py-[40px] px-[28px] sm:px-[40px]">
              {<Outlet />}
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default AuthLayout;
