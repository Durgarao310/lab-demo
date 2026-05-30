import { Outlet } from "react-router"
import { CampProvider } from "@/modules/camp/providers/camp-provider"

export function CampManagementPage() {
  return (
    <CampProvider>
      <Outlet />
    </CampProvider>
  )
}
