import type { BreadcrumbItem, MatchedSidebarRoute, SidebarRoute } from "@/types/navigation"

export function isRouteActive(pathname: string, path: string): boolean {
  if (path === "/") {
    return pathname === "/"
  }

  return pathname === path || pathname.startsWith(`${path}/`)
}

export function matchSidebarRoute(
  pathname: string,
  routes: SidebarRoute[],
  ancestors: SidebarRoute[] = [],
): MatchedSidebarRoute | null {
  for (const route of routes) {
    if (isRouteActive(pathname, route.path)) {
      return { route, ancestors }
    }

    if (route.children?.length) {
      const childMatch = matchSidebarRoute(pathname, route.children, [
        ...ancestors,
        route,
      ])

      if (childMatch) {
        return childMatch
      }
    }
  }

  return null
}

export function buildBreadcrumbs(
  pathname: string,
  routes: SidebarRoute[],
): BreadcrumbItem[] {
  const match = matchSidebarRoute(pathname, routes)

  if (!match) {
    return []
  }

  const trail: BreadcrumbItem[] = match.ancestors.map((route) => ({
    id: route.id,
    title: route.title,
    path: route.path,
  }))

  trail.push({
    id: match.route.id,
    title: match.route.title,
    path: match.route.path,
  })

  return trail
}

export function getPageTitle(pathname: string, routes: SidebarRoute[]): string {
  return matchSidebarRoute(pathname, routes)?.route.title ?? "LBC"
}
