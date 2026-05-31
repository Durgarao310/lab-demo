import { ModulePage } from "@/modules/shared/module-page"
import { AppUserListView } from "@/modules/admin/components/app-user-list-view"

export function UsersPage() {
  return (
    <ModulePage
      title=""
      description=""
    >
      <AppUserListView />
    </ModulePage>
  )
}
