import React from "react";

export const acl = (
  children: React.JSX.Element,
  roles: string[],
  allowedRoles?: string[],
): React.JSX.Element | null => {
  if (!allowedRoles) return children;
  if (roles.some((role: string) => allowedRoles.includes(role)))
    return children;
  return null;
};
