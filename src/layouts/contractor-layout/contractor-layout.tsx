import { RoleAppLayout } from "@/layouts/role-app-layout"
import { CampProvider } from "@/modules/camp/providers/camp-provider"
import { CampRoutesProvider } from "@/providers/camp-routes-provider"
import { CONTRACTOR_CAMP_ROUTE_PATHS } from "@/modules/contractor/routes"

export function ContractorLayout() {
  return (
    <CampRoutesProvider routes={CONTRACTOR_CAMP_ROUTE_PATHS}>
      <CampProvider>
        <RoleAppLayout role="CONTRACTOR" />
      </CampProvider>
    </CampRoutesProvider>
  )
}
