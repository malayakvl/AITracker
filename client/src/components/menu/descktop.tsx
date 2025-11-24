import React from "react";
import { DashboardIcon } from "@components/icons/dashboard.tsx";
import { ROUTES } from "@/consts/routes.const.ts";
import { BoxIcon } from "@components/icons/box.tsx";
import { ArchiveIcon } from "@components/icons/archive.tsx";
import { UsersIcon } from "@components/icons/users.tsx";
import { TruckIcon } from "@components/icons/truck.tsx";
import { SettingsIcon } from "@components/icons/settings.tsx";
// import { CopyIcon } from "@components/icons/copy.tsx";
import { ROLES } from "@/consts/roles.const.ts";

export interface MenuItems {
  title: string;
  isHeadr?: boolean;
  icon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  isOpen?: boolean;
  isHide?: boolean;
  badge?: string;
  link?: string;
  allowedRoles?: Array<string>;
  children?: Array<SubMenuItems>;
}

export interface SubMenuItems {
  title: string;
  link?: string;
  children?: Array<MultiMenuItems>;
  allowedRoles?: Array<string>;
}

export interface MultiMenuItems {
  title: string;
  link: string;
  allowedRoles?: Array<string>;
}

export const menuItems: Array<MenuItems> = [
  {
    isHeadr: false,
    title: "menu",
  },
  {
    title: "Shipments",
    icon: DashboardIcon,
    link: ROUTES.DASHBOARD,
    allowedRoles: [
      ROLES.BROKER,
      ROLES.DISPATCHER,
      ROLES.ADMIN,
      ROLES.SUPER_ADMIN,
    ],
  },
  {
    title: "Load Board",
    icon: BoxIcon,
    link: ROUTES.LOAD_BOARD,
    allowedRoles: [ROLES.DISPATCHER, ROLES.ADMIN],
  },
  {
    title: "Load Archive",
    icon: ArchiveIcon,
    link: ROUTES.LOAD_ARCHIVE_BOARD,
    allowedRoles: [ROLES.DISPATCHER, ROLES.ADMIN],
  },
  {
    title: "Carriers",
    icon: TruckIcon,
    link: ROUTES.TRUSTED_CARRIERS,
    allowedRoles: [ROLES.BROKER],
  },
  {
    title: "Users",
    icon: UsersIcon,
    link: ROUTES.USERS_BOARD,
    allowedRoles: [ROLES.ADMIN],
  },
  {
    title: "Trucks",
    icon: TruckIcon,
    link: ROUTES.TRUCKS_BOARD,
    allowedRoles: [ROLES.ADMIN],
  },
  {
    title: "Companies",
    icon: UsersIcon,
    link: ROUTES.COMPANIES_BOARD,
    allowedRoles: [ROLES.SUPER_ADMIN],
  },
  {
    title: "Settings",
    icon: SettingsIcon,
    link: ROUTES.SETTINGS,
  },
];
