import {
  AlertTriangle,
  Building2,
  HardHat,
  LayoutDashboard,
  Settings,
  Shield,
  Tent,
  Users,
} from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"

export const SUPER_ADMIN_SIDEBAR_ROUTES: SidebarRoute[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "projects",
    title: "Projects",
    path: "/projects",
    icon: Building2,
  },
  {
    id: "contractors",
    title: "Contractors",
    path: "/contractors",
    icon: HardHat,
  },
  {
    id: "pmc",
    title: "PMC",
    path: "/pmc",
    icon: Shield,
  },
  {
    id: "camp-management",
    title: "Camp Management",
    path: "/camp-management",
    icon: Tent,
  },
  {
    id: "issues",
    title: "Issues",
    path: "/issues",
    icon: AlertTriangle,
  },
  {
    id: "users",
    title: "Users",
    path: "/users",
    icon: Users,
  },
  {
    id: "settings",
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
]
