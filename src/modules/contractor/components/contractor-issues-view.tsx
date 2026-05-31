import { useMemo, useState } from "react"
import { SearchIcon } from "lucide-react"
import { FormInput } from "@/platform/primitives/form-input"
import { IssueDetailsDialog } from "@/modules/camp-management/components/issues/issue-details-dialog"
import {
  IssuesTable,
  type IssueTableRow,
} from "@/modules/camp-management/components/issues/issues-table"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  filterContractorIssues,
  getContractorIssues,
} from "@/modules/contractor/data/mock-contractor-issues"

const PAGE_SIZE = 10

export function ContractorIssuesView() {
  const [search, setSearch] = useState("")
  const [pageIndex, setPageIndex] = useState(0)
  const [selectedIssue, setSelectedIssue] = useState<CampIssue | null>(null)
  const [issueDialogOpen, setIssueDialogOpen] = useState(false)

  const allRows = useMemo(() => getContractorIssues(), [])
  const filteredRows = useMemo(
    () => filterContractorIssues(allRows, search),
    [allRows, search],
  )

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE))
  const currentPage = Math.min(pageIndex, pageCount - 1)
  const pageStart = currentPage * PAGE_SIZE
  const pageRows = filteredRows.slice(pageStart, pageStart + PAGE_SIZE)

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <FormInput
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPageIndex(0)
            }}
            placeholder="Search issues..."
            className="pl-8"
          />
        </div>

        <p className="text-sm text-muted-foreground sm:text-right">
          {filteredRows.length} issue{filteredRows.length === 1 ? "" : "s"}
        </p>
      </div>

      <IssuesTable
        showCampColumn
        issues={pageRows}
        totalCount={filteredRows.length}
        pageIndex={currentPage}
        pageSize={PAGE_SIZE}
        pageCount={pageCount}
        onPageChange={setPageIndex}
        emptyMessage="No issues found for your assigned camps."
        onViewIssue={(issue: IssueTableRow) => {
          setSelectedIssue(issue)
          setIssueDialogOpen(true)
        }}
      />

      <IssueDetailsDialog
        issue={selectedIssue}
        open={issueDialogOpen}
        onOpenChange={(open) => {
          setIssueDialogOpen(open)
          if (!open) {
            setSelectedIssue(null)
          }
        }}
      />
    </div>
  )
}
