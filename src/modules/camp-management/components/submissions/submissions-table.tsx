import { type ReactNode } from "react"
import { AlertTriangleIcon, EyeIcon, FileTextIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TableEmptyState } from "@/components/ui/table-empty-state"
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
  formatSubmissionStatus,
  getSubmissionStatusBadgeClassName,
  getSubmissionStatusBadgeVariant,
} from "@/modules/camp-management/utils/format-submission-status"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import { cn } from "@/lib/utils"

export type SubmissionsTableProps = {
  submissions: CampSubmission[]
  onViewSubmission?: (submission: CampSubmission) => void
}

export function SubmissionsTable({
  submissions,
  onViewSubmission,
}: SubmissionsTableProps) {
  const total = submissions.length

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Submission No.</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Submitted By</TableHead>
              <TableHead>Submitted On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Issues</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-auto p-0">
                  <TableEmptyState
                    icon={FileTextIcon}
                    title="No Submissions Available"
                    description="Submissions will appear here once they are created and submitted."
                  />
                </TableCell>
              </TableRow>
            ) : (
              submissions.map((submission) => (
              <TableRow key={submission.id}>
                <TableCell className="font-medium">
                  {submission.submissionNo}
                </TableCell>
                <TableCell>{submission.version}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <p className="font-medium">{submission.submittedByName}</p>
                    <Badge variant="outline" className="font-normal">
                      {submission.submittedByRole}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  {formatDisplayDateTime(submission.submittedAt)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={getSubmissionStatusBadgeVariant(submission.status)}
                    className={cn(
                      getSubmissionStatusBadgeClassName(submission.status),
                    )}
                  >
                    {formatSubmissionStatus(submission.status)}
                  </Badge>
                </TableCell>
                <TableCell>
                  {submission.issueCount > 0 ? (
                    <Badge
                      variant="outline"
                      className="border-red-200 bg-red-50 font-normal text-red-700 tabular-nums dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                    >
                      <AlertTriangleIcon className="size-3" />
                      {submission.issueCount}
                    </Badge>
                  ) : (
                    <span className="text-sm text-muted-foreground tabular-nums">0</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-0.5">
                    <RowActionButton
                      label="View submission"
                      onClick={() => onViewSubmission?.(submission)}
                    >
                      <EyeIcon />
                    </RowActionButton>
                  </div>
                </TableCell>
              </TableRow>
            ))
            )}
          </TableBody>
        </Table>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing 1 to {total} of {total} submission{total === 1 ? "" : "s"}
      </p>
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
