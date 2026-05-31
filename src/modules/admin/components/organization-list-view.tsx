import { useCallback, useMemo, useState } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/platform/table/data-table"
import { DeleteConfirmDialog } from "@/modules/admin/components/delete-confirm-dialog"
import { OrganizationUpsertDialog } from "@/modules/admin/components/organization-upsert-dialog"
import { createOrganizationTableConfig } from "@/modules/admin/config/organization-table.config"
import type { OrganizationFormValues } from "@/modules/admin/config/organization-form.config"
import { useAdminData } from "@/modules/admin/providers/admin-data-provider"
import type { Organization, OrganizationKind } from "@/types/organization"
import { toOrganizationListRow } from "@/types/organization"

const ORGANIZATION_LABELS: Record<
  OrganizationKind,
  { singular: string; plural: string }
> = {
  contractor: { singular: "Contractor", plural: "Contractors" },
  pmc: { singular: "PMC", plural: "PMC organizations" },
  pgmc: { singular: "PGMC", plural: "PGMC organizations" },
}

export type OrganizationListViewProps = {
  kind: OrganizationKind
  description: string
}

export function OrganizationListView({
  kind,
  description,
}: OrganizationListViewProps) {
  const labels = ORGANIZATION_LABELS[kind]
  const {
    getOrganizations,
    addOrganization,
    updateOrganization,
    deleteOrganization,
  } = useAdminData()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Organization | null>(null)
  const [deleting, setDeleting] = useState<Organization | null>(null)

  const rows = useMemo(
    () => getOrganizations(kind).map(toOrganizationListRow),
    [getOrganizations, kind],
  )

  const handleEdit = useCallback((row: Organization) => {
    setEditing(row)
    setDialogOpen(true)
  }, [])

  const handleDelete = useCallback((row: Organization) => {
    setDeleting(row)
  }, [])

  const handleAdd = useCallback(() => {
    setEditing(null)
    setDialogOpen(true)
  }, [])

  const handleSubmit = useCallback(
    async (values: OrganizationFormValues) => {
      if (editing) {
        updateOrganization(kind, editing.id, values)
        return
      }

      addOrganization(kind, values)
    },
    [addOrganization, editing, kind, updateOrganization],
  )

  const handleConfirmDelete = useCallback(() => {
    if (!deleting) return
    deleteOrganization(kind, deleting.id)
    setDeleting(null)
  }, [deleteOrganization, deleting, kind])

  const tableConfig = useMemo(
    () => ({
      ...createOrganizationTableConfig({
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
          <h2 className="text-xl font-semibold tracking-tight">
            {labels.plural}
          </h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <Button type="button" onClick={handleAdd}>
          <PlusIcon />
          Add {labels.singular.toLowerCase()}
        </Button>
      </div>

      <DataTable config={tableConfig} />

      <OrganizationUpsertDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        organization={editing}
        entityLabel={labels.singular}
        onSubmit={handleSubmit}
      />

      <DeleteConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        title={`Delete ${labels.singular.toLowerCase()}?`}
        description={
          deleting
            ? `"${deleting.name}" will be removed. Existing camp records that reference this organization will keep their stored IDs.`
            : ""
        }
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
