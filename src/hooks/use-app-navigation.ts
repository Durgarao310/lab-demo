import { useMemo } from "react"
import { useLocation } from "react-router"
import { buildBreadcrumbs, getPageTitle } from "@/config/navigation"
import { useSidebarRoutes } from "@/hooks/use-sidebar-routes"
import { useBreadcrumbTrailItems } from "@/providers/breadcrumb-provider"

export function useAppNavigation() {
  const { pathname } = useLocation()
  const sidebarRoutes = useSidebarRoutes()
  const breadcrumbTrail = useBreadcrumbTrailItems()

  const breadcrumbs = useMemo(() => {
    const base = buildBreadcrumbs(pathname, sidebarRoutes)

    if (breadcrumbTrail.length === 0) {
      return base
    }

    return [...base, ...breadcrumbTrail]
  }, [breadcrumbTrail, pathname, sidebarRoutes])

  const pageTitle = useMemo(() => {
    const trailTitle = breadcrumbTrail.at(-1)?.title

    if (trailTitle) {
      return trailTitle
    }

    return getPageTitle(pathname, sidebarRoutes)
  }, [breadcrumbTrail, pathname, sidebarRoutes])

  return {
    sidebarRoutes,
    breadcrumbs,
    pageTitle,
  }
}
