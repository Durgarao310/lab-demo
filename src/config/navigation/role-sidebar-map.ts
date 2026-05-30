import type { UserRole } from "@/types/auth"
import type { SidebarRoute } from "@/types/navigation"
import { SUPER_ADMIN_SIDEBAR_ROUTES } from "./super-admin-routes"

export const ROLE_SIDEBAR_ROUTES: Partial<Record<UserRole, SidebarRoute[]>> = {
  SUPER_ADMIN: SUPER_ADMIN_SIDEBAR_ROUTES,
}

export function getSidebarRoutesForRole(role: UserRole): SidebarRoute[] {
  return ROLE_SIDEBAR_ROUTES[role] ?? []
}
