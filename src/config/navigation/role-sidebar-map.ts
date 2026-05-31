import type { UserRole } from "@/types/auth"
import type { SidebarRoute } from "@/types/navigation"
import { getSidebarRoutesForRole as getRoutesFromRoleConfig } from "./role-config"

export const ROLE_SIDEBAR_ROUTES: Partial<Record<UserRole, SidebarRoute[]>> = {
  SUPER_ADMIN: getRoutesFromRoleConfig("SUPER_ADMIN"),
  AUTHORITY: getRoutesFromRoleConfig("AUTHORITY"),
  CONTRACTOR: getRoutesFromRoleConfig("CONTRACTOR"),
  PMC: getRoutesFromRoleConfig("PMC"),
  PGMC: getRoutesFromRoleConfig("PGMC"),
}

export function getSidebarRoutesForRole(role: UserRole): SidebarRoute[] {
  return getRoutesFromRoleConfig(role)
}

export { getHomePathForRole, getRoleLayoutConfig } from "./role-config"
