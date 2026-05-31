import { type ReactNode } from "react"
import { EyeIcon, PencilIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import {
  formatIssuePriority,
  formatIssueStatus,
  getIssuePriorityClassName,
  getIssueStatusBadgeClassName,
} from "@/modules/camp-management/utils/format-issue-status"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import { cn } from "@/lib/utils"

export type IssueTableRow = CampIssue & {
  campName?: string
}

export type IssuesTableProps = {
  issues: IssueTableRow[]
  totalCount: number
  pageIndex: number
  pageSize: number
  pageCount: number
  onPageChange: (pageIndex: number) => void
  onViewIssue?: (issue: IssueTableRow) => void
  showCampColumn?: boolean
  emptyMessage?: string
}

export function IssuesTable({
  issues,
  totalCount,
  pageIndex,
  pageSize,
  pageCount,
  onPageChange,
  onViewIssue,
  showCampColumn = false,
  emptyMessage = "No issues match the selected filters.",
}: IssuesTableProps) {
  const rangeStart = totalCount === 0 ? 0 : pageIndex * pageSize + 1
  const rangeEnd = Math.min(totalCount, (pageIndex + 1) * pageSize)
  const columnCount = showCampColumn ? 10 : 9

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-left">Issue ID</TableHead>
              {showCampColumn ? (
                <TableHead className="text-left">Camp</TableHead>
              ) : null}
              <TableHead className="text-left">Submission No.</TableHead>
              <TableHead className="text-left">Field / Section</TableHead>
              <TableHead className="text-left">Issue Description</TableHead>
              <TableHead className="text-center">Raised By</TableHead>
              <TableHead className="text-center">Raised On</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">Priority</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columnCount}
                  className="h-24 text-center text-muted-foreground"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            ) : (
              issues.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell className="text-left font-medium">
                    {issue.issueId}
                  </TableCell>
                  {showCampColumn ? (
                    <TableCell className="text-left">{issue.campName}</TableCell>
                  ) : null}
                  <TableCell className="text-left">
                    {issue.submissionNo} ({issue.submissionVersion})
                  </TableCell>
                  <TableCell className="text-left">{issue.fieldSection}</TableCell>
                  <TableCell className="max-w-xs truncate text-left">
                    {issue.description}
                  </TableCell>
                  <TableCell className="text-center">{issue.raisedBy}</TableCell>
                  <TableCell className="text-center">
                    {formatDisplayDateTime(issue.raisedAt)}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant="outline"
                      className={cn(getIssueStatusBadgeClassName(issue.status))}
                    >
                      {formatIssueStatus(issue.status)}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={cn(
                      "text-center font-medium",
                      getIssuePriorityClassName(issue.priority),
                    )}
                  >
                    {formatIssuePriority(issue.priority)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-0.5">
                      <RowActionButton
                        label="View issue"
                        onClick={() => onViewIssue?.(issue)}
                      >
                        <EyeIcon />
                      </RowActionButton>
                      <RowActionButton
                        label="Edit issue"
                        onClick={() => console.info("Edit issue", issue.id)}
                      >
                        <PencilIcon />
                      </RowActionButton>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {rangeStart} to {rangeEnd} of {totalCount} issue
          {totalCount === 1 ? "" : "s"}
        </p>

        {pageCount > 1 ? (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(event) => {
                    event.preventDefault()
                    onPageChange(Math.max(0, pageIndex - 1))
                  }}
                  aria-disabled={pageIndex === 0}
                  className={
                    pageIndex === 0 ? "pointer-events-none opacity-50" : undefined
                  }
                />
              </PaginationItem>

              {Array.from({ length: pageCount }).map((_, index) => (
                <PaginationItem key={index}>
                  <PaginationLink
                    href="#"
                    isActive={index === pageIndex}
                    onClick={(event) => {
                      event.preventDefault()
                      onPageChange(index)
                    }}
                  >
                    {index + 1}
                  </PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(event) => {
                    event.preventDefault()
                    onPageChange(Math.min(pageCount - 1, pageIndex + 1))
                  }}
                  aria-disabled={pageIndex >= pageCount - 1}
                  className={
                    pageIndex >= pageCount - 1
                      ? "pointer-events-none opacity-50"
                      : undefined
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ) : null}
      </div>
    </div>
  )
}

function RowActionButton({
  label,
  children,
  onClick,
}: {
  label: string
  children: ReactNode
  onClick: () => void
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          onClick={onClick}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}
