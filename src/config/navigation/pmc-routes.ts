import { Tent } from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"

export const PMC_SIDEBAR_ROUTES: SidebarRoute[] = [
  {
    id: "camp-management",
    title: "Camps",
    path: "/camp-management",
    icon: Tent,
  },
]
