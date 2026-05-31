import { EyeIcon } from "lucide-react"
import { defineTableConfig } from "@/platform/table/types"
import type { ContractorWorkQueueItem } from "@/modules/contractor/data/mock-contractor-work-queue"

type CreateContractorWorkQueueTableConfigOptions = {
  onOpenSubmission: (row: ContractorWorkQueueItem) => void
}

export function createContractorWorkQueueTableConfig({
  onOpenSubmission,
}: CreateContractorWorkQueueTableConfigOptions) {
  return defineTableConfig<ContractorWorkQueueItem>({
    id: "contractor-work-queue-table",
    mode: "client",
    enableGlobalSearch: true,
    enableColumnVisibility: true,
    pageSize: 10,
    getRowId: (row) => row.id,
    emptyTitle: "No pending submissions",
    emptyDescription:
      "Requested submissions from the authority will appear here when action is required.",
    onRowClick: onOpenSubmission,
    columns: [
      {
        id: "campName",
        accessorKey: "campName",
        header: "Camp",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "campCode",
        accessorKey: "campCode",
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
      },
      {
        id: "submissionNo",
        accessorKey: "submissionNo",
        header: "Submission",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "version",
        accessorKey: "version",
        header: "Version",
        cell: "text",
        sortable: true,
      },
      {
        id: "statusLabel",
        accessorKey: "statusLabel",
        header: "Status",
        cell: "text",
        sortable: true,
      },
      {
        id: "dueActionLabel",
        accessorKey: "dueActionLabel",
        header: "Due action",
        cell: "text",
        sortable: true,
        searchable: true,
      },
      {
        id: "issueCount",
        accessorKey: "issueCount",
        header: "Issues",
        cell: "number",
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
        id: "open",
        label: "Open submission",
        icon: EyeIcon,
        onClick: onOpenSubmission,
      },
    ],
  })
}
