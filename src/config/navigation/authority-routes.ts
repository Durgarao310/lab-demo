import {
  ClipboardCheck,
  LayoutDashboard,
  Tent,
} from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"

export const AUTHORITY_SIDEBAR_ROUTES: SidebarRoute[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "camp-management",
    title: "Camps",
    path: "/camp-management",
    icon: Tent,
  },
  {
    id: "approvals",
    title: "Final approvals",
    path: "/approvals",
    icon: ClipboardCheck,
  },
]
