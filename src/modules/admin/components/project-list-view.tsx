import { useCallback, useMemo, useState } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/platform/table/data-table"
import { DeleteConfirmDialog } from "@/modules/admin/components/delete-confirm-dialog"
import { ProjectUpsertDialog } from "@/modules/admin/components/project-upsert-dialog"
import { createProjectTableConfig } from "@/modules/admin/config/project-table.config"
import type { ProjectFormValues } from "@/modules/admin/config/project-form.config"
import { useAdminData } from "@/modules/admin/providers/admin-data-provider"
import type { Project } from "@/types/project"

export function ProjectListView() {
  const { projects, addProject, updateProject, deleteProject } = useAdminData()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState<Project | null>(null)

  const handleEdit = useCallback((row: Project) => {
    setEditing(row)
    setDialogOpen(true)
  }, [])

  const handleDelete = useCallback((row: Project) => {
    setDeleting(row)
  }, [])

  const handleAdd = useCallback(() => {
    setEditing(null)
    setDialogOpen(true)
  }, [])

  const handleSubmit = useCallback(
    async (values: ProjectFormValues) => {
      if (editing) {
        updateProject(editing.id, values)
        return
      }

      addProject(values)
    },
    [addProject, editing, updateProject],
  )

  const handleConfirmDelete = useCallback(() => {
    if (!deleting) return
    deleteProject(deleting.id)
    setDeleting(null)
  }, [deleteProject, deleting])

  const tableConfig = useMemo(
    () => ({
      ...createProjectTableConfig({
        onEdit: handleEdit,
        onDelete: handleDelete,
      }),
      data: projects,
    }),
    [handleDelete, handleEdit, projects],
  )

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Projects</h2>
          <p className="text-sm text-muted-foreground">
            Manage capital region projects that camps and submissions roll up to.
          </p>
        </div>

        <Button type="button" onClick={handleAdd}>
          <PlusIcon />
          Add project
        </Button>
      </div>

      <DataTable config={tableConfig} />

      <ProjectUpsertDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={editing}
        onSubmit={handleSubmit}
      />

      <DeleteConfirmDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
        title="Delete project?"
        description={
          deleting
            ? `"${deleting.name}" will be removed from the project registry.`
            : ""
        }
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
