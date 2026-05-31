import { PencilIcon, Trash2Icon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"
import type { AppUserListRow } from "@/types/app-user"

type CreateAppUserTableConfigOptions = {
  onEdit: (row: AppUserListRow) => void
  onDelete: (row: AppUserListRow) => void
}

export function createAppUserTableConfig({
  onEdit,
  onDelete,
}: CreateAppUserTableConfigOptions) {
  return defineTableConfig<AppUserListRow>({
    id: "app-user-table",
    mode: "client",
    enableGlobalSearch: true,
    enableColumnVisibility: true,
    pageSize: 10,
    getRowId: (row) => row.id,
    emptyTitle: "No users found",
    emptyDescription: "Add a user to get started.",
    columns: [
      {
        id: "name",
        accessorKey: "name",
        header: "Name",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "email",
        accessorKey: "email",
        header: "Email",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "mobileNumber",
        accessorKey: "mobileNumber",
        header: "Mobile",
        cell: "text",
        sortable: true,
      },
      {
        id: "role",
        accessorKey: "role",
        header: "Role",
        cell: "badge",
        badgeVariant: () => "secondary",
      },
      {
        id: "organizationLabel",
        accessorKey: "organizationLabel",
        header: "Organization",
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
          if (value === "pending") return "secondary"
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
