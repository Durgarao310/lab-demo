import { useCallback, useMemo, useState } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/platform/table/data-table"
import { AppUserUpsertDialog } from "@/modules/admin/components/app-user-upsert-dialog"
import { DeleteConfirmDialog } from "@/modules/admin/components/delete-confirm-dialog"
import { createAppUserTableConfig } from "@/modules/admin/config/user-table.config"
import type { AppUserFormValues } from "@/modules/admin/config/user-form.config"
import { useAdminData } from "@/modules/admin/providers/admin-data-provider"
import type { AppUser, AppUserListRow } from "@/types/app-user"
import type { OrganizationKind } from "@/types/organization"

function resolveOrganizationLabel(
  user: AppUser,
  nameMaps: Record<OrganizationKind, Record<string, string>>,
) {
  if (!user.organizationId || !user.organizationKind) {
    return "—"
  }

  return nameMaps[user.organizationKind][user.organizationId] ?? user.organizationId
}

export function AppUserListView() {
  const {
    users,
    contractors,
    pmcs,
    pgmcs,
    contractorNameById,
    pmcNameById,
    pgmcNameById,
    addUser,
    updateUser,
    deleteUser,
  } = useAdminData()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<AppUser | null>(null)
  const [deleting, setDeleting] = useState<AppUser | null>(null)

  const nameMaps = useMemo(
    () => ({
      contractor: contractorNameById,
      pmc: pmcNameById,
      pgmc: pgmcNameById,
    }),
    [contractorNameById, pgmcNameById, pmcNameById],
  )

  const organizationOptions = useMemo(
    () => [
      ...contractors.map((item) => ({
        label: `[Contractor] ${item.name}`,
        value: item.id,
      })),
      ...pmcs.map((item) => ({
        label: `[PMC] ${item.name}`,
        value: item.id,
      })),
      ...pgmcs.map((item) => ({
        label: `[PGMC] ${item.name}`,
        value: item.id,
      })),
    ],
    [contractors, pmcs, pgmcs],
  )

  const rows = useMemo<AppUserListRow[]>(
    () =>
      users.map((user) => ({
        ...user,
        organizationLabel: resolveOrganizationLabel(user, nameMaps),
      })),
    [nameMaps, users],
  )

  const handleEdit = useCallback((row: AppUserListRow) => {
    setEditing(row)
    setDialogOpen(true)
  }, [])

  const handleDelete = useCallback((row: AppUserListRow) => {
    setDeleting(row)
  }, [])

  const handleAdd = useCallback(() => {
    setEditing(null)
    setDialogOpen(true)
  }, [])

  const handleSubmit = useCallback(
    async (values: AppUserFormValues) => {
      if (editing) {
        updateUser(editing.id, values)
        return
      }

      addUser(values)
    },
    [addUser, editing, updateUser],
  )

  const handleConfirmDelete = useCallback(() => {
    if (!deleting) return
    deleteUser(deleting.id)
    setDeleting(null)
  }, [deleteUser, deleting])

  const tableConfig = useMemo(
    () => ({
      ...createAppUserTableConfig({
        onEdit: handleEdit,
        onDelete: handleDelete,
      }),
      data: rows,
    }),
    [handleDelete, handleEdit, rows],
  )

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Users</h2>
          <p className="text-sm text-muted-foreground">
            Manage platform users, roles, and organization assignments.
          </p>
        </div>

        <Button type="button" onClick={handleAdd}>
          <PlusIcon />
          Add user
        </Button>
      </div>

      <DataTable config={tableConfig} />

      <AppUserUpsertDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        user={editing}
        organizationOptions={organizationOptions}
        onSubmit={handleSubmit}
      />

      <DeleteConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        title="Delete user?"
        description={
          deleting
            ? `"${deleting.name}" will be removed. Audit history for past actions is retained separately.`
            : ""
        }
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
