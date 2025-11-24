import { useAppSelector } from "@/store/hooks.ts";

export function useUserRoles() {
  const user = useAppSelector((state) => state.user.user);
  return user ? user.roles : [];
}
