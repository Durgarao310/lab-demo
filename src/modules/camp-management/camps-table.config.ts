import { EyeIcon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"
import { campDetailsPath } from "@/modules/camp-management/routes"
import {
  formatCampStatus,
  getCampStatusBadgeClassName,
} from "@/modules/camp/utils/format-camp-status"
import type { CampListRow } from "@/types/camp"

type CreateCampsTableConfigOptions = {
  onViewCamp: (campId: string) => void
}

export function createCampsTableConfig({
  onViewCamp,
}: CreateCampsTableConfigOptions) {
  return defineTableConfig<CampListRow>({
    id: "camp-management-camps-table",
    mode: "client",
    enableGlobalSearch: true,
    enableColumnVisibility: true,
    pageSize: 10,
    getRowId: (row) => row.id,
    emptyTitle: "No Camps Created Yet",
    emptyDescription: "Camps will appear here once they are registered.",
    onRowClick: (row) => onViewCamp(row.id),
    columns: [
      {
        id: "name",
        accessorKey: "name",
        header: "Camp name",
        cell: "text",
        sortable: true,
        searchable: true,
        meta: {
          linkTo: (row: CampListRow) => campDetailsPath(row.id),
        },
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
        badgeLabel: (value) => formatCampStatus(value as CampListRow["status"]),
        badgeClassName: (value) =>
          getCampStatusBadgeClassName(value as CampListRow["status"]),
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
        onClick: (row) => onViewCamp(row.id),
      },
    ],
  })
}
