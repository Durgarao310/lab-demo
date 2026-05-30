import { useMemo } from "react"
import { useLocation } from "react-router"
import { buildBreadcrumbs, getPageTitle } from "@/config/navigation"
import { useSidebarRoutes } from "@/hooks/use-sidebar-routes"

export function useAppNavigation() {
  const { pathname } = useLocation()
  const sidebarRoutes = useSidebarRoutes()

  const breadcrumbs = useMemo(
    () => buildBreadcrumbs(pathname, sidebarRoutes),
    [pathname, sidebarRoutes],
  )

  const pageTitle = useMemo(
    () => getPageTitle(pathname, sidebarRoutes),
    [pathname, sidebarRoutes],
  )

  return {
    sidebarRoutes,
    breadcrumbs,
    pageTitle,
  }
}
