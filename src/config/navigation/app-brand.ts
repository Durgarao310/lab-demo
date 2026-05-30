import { LayoutDashboard } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type AppBrandConfig = {
  name: string
  subtitle: string
  homePath: string
  icon: LucideIcon
}

export const APP_BRAND: AppBrandConfig = {
  name: "LBC",
  subtitle: "Labour Camp Compliance",
  homePath: "/dashboard",
  icon: LayoutDashboard,
}
