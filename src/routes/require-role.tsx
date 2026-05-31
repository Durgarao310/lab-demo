import { Navigate, Outlet } from "react-router"
import { getHomePathForRole } from "@/config/navigation"
import { useAuth } from "@/hooks/use-auth"
import type { UserRole } from "@/types/auth"

export type RequireRoleProps = {
  roles: UserRole[]
}

export function RequireRole({ roles }: RequireRoleProps) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!roles.includes(user.role)) {
    return <Navigate to={getHomePathForRole(user.role)} replace />
  }

  return <Outlet />
}
