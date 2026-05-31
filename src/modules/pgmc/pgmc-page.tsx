import { ModulePage } from "@/modules/shared/module-page"
import { OrganizationListView } from "@/modules/admin/components/organization-list-view"

export function PgmcPage() {
  return (
    <ModulePage
      title=""
      description=""
    >
      <OrganizationListView
        kind="pgmc"
        description="Maintain PGMC organizations responsible for second-level submission verification."
      />
    </ModulePage>
  )
}
