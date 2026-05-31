import { LayoutDashboard } from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"
import { CONTRACTOR_DASHBOARD_PATH } from "@/modules/contractor/routes"

export const CONTRACTOR_SIDEBAR_ROUTES: SidebarRoute[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    path: CONTRACTOR_DASHBOARD_PATH,
    icon: LayoutDashboard,
  },
]
