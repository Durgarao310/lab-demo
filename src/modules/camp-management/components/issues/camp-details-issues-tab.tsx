import { DownloadIcon, SlidersHorizontalIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { FormInput } from "@/platform/primitives/form-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getMockCampIssuesData } from "@/modules/camp-management/data/mock-camp-issues-data"
import { IssueDetailsDialog } from "@/modules/camp-management/components/issues/issue-details-dialog"
import { IssuesTable } from "@/modules/camp-management/components/issues/issues-table"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"
import type {
  CampIssuesFilters,
  CampIssue,
} from "@/modules/camp-management/types/camp-issues"

const PAGE_SIZE = 5

const DEFAULT_FILTERS: CampIssuesFilters = {
  status: "all",
  raisedBy: "all",
  priority: "all",
  search: "",
}

export type CampDetailsIssuesTabProps = {
  details: CampDetailsViewModel
  onViewSubmission?: (submissionNo: string) => void
}

export function CampDetailsIssuesTab({
  details,
  onViewSubmission,
}: CampDetailsIssuesTabProps) {
  const [filters, setFilters] = useState<CampIssuesFilters>(DEFAULT_FILTERS)
  const [pageIndex, setPageIndex] = useState(0)
  const [selectedIssue, setSelectedIssue] = useState<CampIssue | null>(null)
  const [issueDialogOpen, setIssueDialogOpen] = useState(false)

  const allIssues = useMemo(
    () => getMockCampIssuesData(details.camp.id).issues,
    [details.camp.id],
  )

  const filteredIssues = useMemo(
    () => filterIssues(allIssues, filters),
    [allIssues, filters],
  )

  const pageCount = Math.max(1, Math.ceil(filteredIssues.length / PAGE_SIZE))
  const currentPage = Math.min(pageIndex, pageCount - 1)
  const pageStart = currentPage * PAGE_SIZE
  const pageIssues = filteredIssues.slice(pageStart, pageStart + PAGE_SIZE)

  const updateFilters = (patch: Partial<CampIssuesFilters>) => {
    setFilters((current) => ({ ...current, ...patch }))
    setPageIndex(0)
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight">Issues</h2>
          <p className="text-sm text-muted-foreground">
            List of all issues across submissions for this camp.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => console.info("Export issues", details.camp.id)}
        >
          <DownloadIcon />
          Export
        </Button>
      </div>

      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="flex flex-wrap gap-2">
          <FilterSelect
            label="Status"
            value={filters.status}
            options={[
              { value: "all", label: "All" },
              { value: "OPEN", label: "Open" },
              {
                value: "CONTRACTOR_ACTION_REQUIRED",
                label: "Contractor action required",
              },
              { value: "PMC_VERIFICATION_PENDING", label: "PMC pending" },
              { value: "PGMC_VERIFICATION_PENDING", label: "PGMC pending" },
              {
                value: "AUTHORITY_VERIFICATION_PENDING",
                label: "Authority pending",
              },
              { value: "CLOSED", label: "Closed" },
            ]}
            onChange={(value) =>
              updateFilters({
                status: value as CampIssuesFilters["status"],
              })
            }
          />
          <FilterSelect
            label="Raised By"
            value={filters.raisedBy}
            options={[
              { value: "all", label: "All" },
              { value: "PMC", label: "PMC" },
              { value: "PGMC", label: "PGMC" },
              { value: "Contractor", label: "Contractor" },
              { value: "Authority", label: "Authority" },
            ]}
            onChange={(value) =>
              updateFilters({
                raisedBy: value as CampIssuesFilters["raisedBy"],
              })
            }
          />
          <FilterSelect
            label="Priority"
            value={filters.priority}
            options={[
              { value: "all", label: "All" },
              { value: "high", label: "High" },
              { value: "medium", label: "Medium" },
              { value: "low", label: "Low" },
            ]}
            onChange={(value) =>
              updateFilters({
                priority: value as CampIssuesFilters["priority"],
              })
            }
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 xl:justify-end">
          <FormInput
            value={filters.search}
            onChange={(event) => updateFilters({ search: event.target.value })}
            placeholder="Search issue, field, submission..."
            className="min-w-[220px] flex-1"
          />
          <Button type="button" variant="outline">
            <SlidersHorizontalIcon />
            Filters
          </Button>
        </div>
      </div>

      <IssuesTable
        issues={pageIssues}
        totalCount={filteredIssues.length}
        pageIndex={currentPage}
        pageSize={PAGE_SIZE}
        pageCount={pageCount}
        onPageChange={setPageIndex}
        onViewIssue={(issue) => {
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
        onViewSubmission={onViewSubmission}
      />
    </section>
  )
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: Array<{ value: string; label: string }>
  onChange: (value: string) => void
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger size="sm" className="min-w-[140px]">
        <SelectValue placeholder={`${label}: All`} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {label}: {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function filterIssues(issues: CampIssue[], filters: CampIssuesFilters) {
  const search = filters.search.trim().toLowerCase()

  return issues.filter((issue) => {
    if (filters.status !== "all" && issue.status !== filters.status) {
      return false
    }

    if (filters.raisedBy !== "all" && issue.raisedBy !== filters.raisedBy) {
      return false
    }

    if (filters.priority !== "all" && issue.priority !== filters.priority) {
      return false
    }

    if (!search) {
      return true
    }

    const haystack = [
      issue.issueId,
      issue.submissionNo,
      issue.fieldSection,
      issue.description,
      issue.raisedBy,
    ]
      .join(" ")
      .toLowerCase()

    return haystack.includes(search)
  })
}
