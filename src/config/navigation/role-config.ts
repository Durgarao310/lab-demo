import type { LucideIcon } from "lucide-react"
import { LayoutDashboard } from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"
import type { UserRole } from "@/types/auth"
import { AUTHORITY_SIDEBAR_ROUTES } from "./authority-routes"
import { CONTRACTOR_SIDEBAR_ROUTES } from "./contractor-routes"
import { PGMC_SIDEBAR_ROUTES } from "./pgmc-routes"
import { PMC_SIDEBAR_ROUTES } from "./pmc-routes"
import { SUPER_ADMIN_SIDEBAR_ROUTES } from "./super-admin-routes"

export type RoleLayoutConfig = {
  homePath: string
  portalLabel: string
  icon: LucideIcon
  routes: SidebarRoute[]
}

export const ROLE_LAYOUT_CONFIG: Record<UserRole, RoleLayoutConfig> = {
  SUPER_ADMIN: {
    homePath: "/dashboard",
    portalLabel: "Administration",
    icon: LayoutDashboard,
    routes: SUPER_ADMIN_SIDEBAR_ROUTES,
  },
  AUTHORITY: {
    homePath: "/camp-management",
    portalLabel: "Authority Portal",
    icon: LayoutDashboard,
    routes: AUTHORITY_SIDEBAR_ROUTES,
  },
  CONTRACTOR: {
    homePath: "/contractor/dashboard",
    portalLabel: "Contractor Portal",
    icon: LayoutDashboard,
    routes: CONTRACTOR_SIDEBAR_ROUTES,
  },
  PMC: {
    homePath: "/camp-management",
    portalLabel: "PMC Portal",
    icon: LayoutDashboard,
    routes: PMC_SIDEBAR_ROUTES,
  },
  PGMC: {
    homePath: "/camp-management",
    portalLabel: "PGMC Portal",
    icon: LayoutDashboard,
    routes: PGMC_SIDEBAR_ROUTES,
  },
}

export function getRoleLayoutConfig(role: UserRole) {
  return ROLE_LAYOUT_CONFIG[role]
}

export function getHomePathForRole(role: UserRole) {
  return ROLE_LAYOUT_CONFIG[role].homePath
}

export function getSidebarRoutesForRole(role: UserRole) {
  return ROLE_LAYOUT_CONFIG[role].routes
}
