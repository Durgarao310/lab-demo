import {
  Building2,
  HardHat,
  LayoutDashboard,
  Shield,
  ShieldCheck,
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
    id: "pgmc",
    title: "PGMC",
    path: "/pgmc",
    icon: ShieldCheck,
  },
  {
    id: "camp-management",
    title: "Camp",
    path: "/camp-management",
    icon: Tent,
  },
  {
    id: "users",
    title: "Users",
    path: "/users",
    icon: Users,
  },
]
