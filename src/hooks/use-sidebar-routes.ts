import { useMemo } from "react"
import { getSidebarRoutesForRole } from "@/config/navigation"
import { useAuth } from "@/hooks/use-auth"

export function useSidebarRoutes() {
  const { user } = useAuth()

  return useMemo(
    () => (user ? getSidebarRoutesForRole(user.role) : []),
    [user],
  )
}
