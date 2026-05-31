import { useCallback, useMemo } from "react"
import { useNavigate } from "react-router"
import { DataTable } from "@/platform/table/data-table"
import { createContractorWorkQueueTableConfig } from "@/modules/contractor/contractor-work-queue-table.config"
import { getContractorWorkQueue } from "@/modules/contractor/data/mock-contractor-work-queue"
import type { ContractorWorkQueueItem } from "@/modules/contractor/data/mock-contractor-work-queue"
import { useCampRoutes } from "@/providers/camp-routes-provider"

export function ContractorWorkQueueView() {
  const navigate = useNavigate()
  const { submissionDetailsPath } = useCampRoutes()
  const rows = useMemo(() => getContractorWorkQueue(), [])

  const handleOpenSubmission = useCallback(
    (row: ContractorWorkQueueItem) => {
      navigate(submissionDetailsPath(row.campId, row.submission.id))
    },
    [navigate, submissionDetailsPath],
  )

  const tableConfig = useMemo(
    () => ({
      ...createContractorWorkQueueTableConfig({
        onOpenSubmission: handleOpenSubmission,
      }),
      data: rows,
    }),
    [handleOpenSubmission, rows],
  )

  return <DataTable config={tableConfig} />
}
