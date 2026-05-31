import { ModulePage } from "@/modules/shared/module-page"
import { OrganizationListView } from "@/modules/admin/components/organization-list-view"

export function PmcPage() {
  return (
    <ModulePage
      title=""
      description=""
    >
      <OrganizationListView
        kind="pmc"
        description="Maintain PMC organizations responsible for first-level submission verification."
      />
    </ModulePage>
  )
}
