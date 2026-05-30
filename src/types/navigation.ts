import type { LucideIcon } from "lucide-react"

export type SidebarRoute = {
  id: string
  title: string
  path: string
  icon?: LucideIcon
  children?: SidebarRoute[]
}

export type BreadcrumbItem = {
  id: string
  title: string
  path?: string
}

export type MatchedSidebarRoute = {
  route: SidebarRoute
  ancestors: SidebarRoute[]
}
