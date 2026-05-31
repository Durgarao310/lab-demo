import { ModulePage } from "@/modules/shared/module-page"
import { OrganizationListView } from "@/modules/admin/components/organization-list-view"

export function ContractorsPage() {
  return (
    <ModulePage
      title=""
      description=""
    >
      <OrganizationListView
        kind="contractor"
        description="Register contractors and maintain contact details used during camp setup."
      />
    </ModulePage>
  )
}
