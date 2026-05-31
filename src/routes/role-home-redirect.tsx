import { Navigate } from "react-router"
import { getHomePathForRole } from "@/config/navigation"
import { useAuth } from "@/hooks/use-auth"

export function RoleHomeRedirect() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Navigate to={getHomePathForRole(user.role)} replace />
}
