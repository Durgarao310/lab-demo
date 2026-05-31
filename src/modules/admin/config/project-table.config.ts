import { PencilIcon, Trash2Icon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"
import type { Project } from "@/types/project"

type CreateProjectTableConfigOptions = {
  onEdit: (row: Project) => void
  onDelete: (row: Project) => void
}

export function createProjectTableConfig({
  onEdit,
  onDelete,
}: CreateProjectTableConfigOptions) {
  return defineTableConfig<Project>({
    id: "project-table",
    mode: "client",
    enableGlobalSearch: true,
    enableColumnVisibility: true,
    pageSize: 10,
    getRowId: (row) => row.id,
    emptyTitle: "No projects found",
    emptyDescription: "Add a project to get started.",
    columns: [
      {
        id: "name",
        accessorKey: "name",
        header: "Project name",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "code",
        accessorKey: "code",
        header: "Code",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "zone",
        accessorKey: "zone",
        header: "Zone",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "status",
        accessorKey: "status",
        header: "Status",
        cell: "badge",
        sortable: true,
        badgeVariant: (value) => {
          if (value === "active") return "default"
          if (value === "planning") return "secondary"
          return "outline"
        },
      },
      {
        id: "updatedAt",
        accessorKey: "updatedAt",
        header: "Last updated",
        cell: "date",
        sortable: true,
      },
      {
        id: "actions",
        header: "Actions",
        cell: "actions",
        enableHiding: false,
        sortable: false,
      },
    ],
    rowActions: [
      {
        id: "edit",
        label: "Edit",
        icon: PencilIcon,
        onClick: onEdit,
      },
      {
        id: "delete",
        label: "Delete",
        icon: Trash2Icon,
        variant: "destructive",
        onClick: onDelete,
      },
    ],
  })
}
