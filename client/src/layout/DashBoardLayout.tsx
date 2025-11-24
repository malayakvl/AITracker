import { Suspense, useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { NavbarSection } from "@components/DashboardSection/sections/NavbarSection/NavbarSection.tsx";
import Sidebar from "@components/partials/sidebar";
import { ROUTES } from "@/consts/routes.const.ts";
import { useAppDispatch, useAppSelector } from "@/store/hooks.ts";
import { fetchCurrentUser } from "@/store/slices/user.slice.ts";

const DashBoardLayout = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user, isLoading } = useAppSelector((s) => s.user);
  const location = useLocation();
  const hasToken = Boolean(
    localStorage.getItem("accessToken") ||
      sessionStorage.getItem("accessToken"),
  );

  useEffect(() => {
    if (hasToken && !user && !isLoading) {
      dispatch(fetchCurrentUser());
    }
  }, [hasToken, user, isLoading, dispatch]);

  if (!hasToken) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (!user) {
    return <div>Loading221322323321232332...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="relative">
        <Sidebar />
        <NavbarSection />
        <div className="pl-[95px] pr-[35px] pt-[90px] pb-[30px]">
          <Outlet />
        </div>
      </div>
    </Suspense>
  );
};

export default DashBoardLayout;
