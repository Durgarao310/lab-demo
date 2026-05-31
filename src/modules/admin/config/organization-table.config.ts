import { PencilIcon, Trash2Icon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"
import type { OrganizationListRow } from "@/types/organization"

type CreateOrganizationTableConfigOptions = {
  onEdit: (row: OrganizationListRow) => void
  onDelete: (row: OrganizationListRow) => void
}

export function createOrganizationTableConfig({
  onEdit,
  onDelete,
}: CreateOrganizationTableConfigOptions) {
  return defineTableConfig<OrganizationListRow>({
    id: "organization-table",
    mode: "client",
    enableGlobalSearch: true,
    enableColumnVisibility: true,
    pageSize: 10,
    getRowId: (row) => row.id,
    emptyTitle: "No organizations found",
    emptyDescription: "Add an organization to get started.",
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
        id: "contactName",
        accessorKey: "contactName",
        header: "Contact",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "contactMobile",
        accessorKey: "contactMobile",
        header: "Mobile",
        cell: "text",
        sortable: true,
      },
      {
        id: "contactEmail",
        accessorKey: "contactEmail",
        header: "Email",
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
        badgeVariant: (value) =>
          value === "active" ? "default" : "secondary",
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
