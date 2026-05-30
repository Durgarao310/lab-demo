import { EyeIcon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"
import type { CampListRow } from "@/types/camp"

export const dashboardTableConfig = defineTableConfig<CampListRow>({
  id: "dashboard-camps-table",
  mode: "client",
  enableGlobalSearch: true,
  enableColumnVisibility: true,
  pageSize: 10,
  getRowId: (row) => row.id,
  emptyTitle: "No camps found",
  emptyDescription: "Camps will appear here once they are registered.",
  columns: [
    {
      id: "name",
      accessorKey: "name",
      header: "Camp name",
      cell: "text",
      sortable: true,
      searchable: true,
    },
    {
      id: "code",
      accessorKey: "code",
      header: "Camp code",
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
      id: "village",
      accessorKey: "village",
      header: "Village",
      cell: "text",
      sortable: true,
      searchable: true,
    },
    {
      id: "contractorName",
      accessorKey: "contractorName",
      header: "Contractor",
      cell: "text",
      sortable: true,
      searchable: true,
    },
    {
      id: "activeIssues",
      accessorKey: "activeIssues",
      header: "Active issues",
      cell: "number",
      sortable: true,
    },
    {
      id: "isAuthorised",
      accessorKey: "isAuthorised",
      header: "Authorised",
      cell: "boolean",
      sortable: true,
    },
    {
      id: "status",
      accessorKey: "status",
      header: "Status",
      cell: "badge",
      sortable: true,
      badgeVariant: (value) => {
        if (value === "active") return "default"
        if (value === "under_construction") return "secondary"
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
      id: "view",
      label: "View camp",
      icon: EyeIcon,
      onClick: (row) => {
        console.info("View camp", row.id)
      },
    },
  ],
})
