import { ClipboardList, LayoutDashboard, Tent } from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"

export const PGMC_SIDEBAR_ROUTES: SidebarRoute[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "reviews",
    title: "Verification queue",
    path: "/reviews",
    icon: ClipboardList,
  },
  {
    id: "camp-management",
    title: "Camps",
    path: "/camp-management",
    icon: Tent,
  },
]
