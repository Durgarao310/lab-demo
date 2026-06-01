import {
  Tent,
} from "lucide-react"
import type { SidebarRoute } from "@/types/navigation"

export const AUTHORITY_SIDEBAR_ROUTES: SidebarRoute[] = [
  {
    id: "camp-management",
    title: "Camps",
    path: "/camp-management",
    icon: Tent,
  },
]
