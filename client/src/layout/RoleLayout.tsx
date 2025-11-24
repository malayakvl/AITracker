import { Navigate, useLocation } from "react-router-dom";
import { ROUTES } from "@/consts/routes.const.ts";
import { useAppSelector } from "@/store/hooks.ts";

interface RoleRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export const RoleLayout = ({ children, allowedRoles }: RoleRouteProps) => {
  const { user } = useAppSelector((s) => s.user);
  const location = useLocation();

  if (!user || !user.roles || user.roles.length === 0) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  const hasAccess = user.roles.some((role: string) =>
    allowedRoles.includes(role),
  );

  if (!hasAccess) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  return <>{children}</>;
};
