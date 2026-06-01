import { AlertTriangleIcon, EyeIcon } from "lucide-react"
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
import { IssueDetailsSection } from "@/modules/camp-management/components/issues/issue-details-sections"
import type { SubmissionDetailsViewModel } from "@/modules/camp-management/types/submission-details"
import {
  formatIssuePriority,
  formatIssueStatus,
  getIssuePriorityBadgeClassName,
  getIssueStatusBadgeClassName,
} from "@/modules/camp-management/utils/format-issue-status"
import { cn } from "@/lib/utils"

export type SubmissionDetailsIssuesTabProps = {
  details: SubmissionDetailsViewModel
  onViewIssue?: (issueId: string) => void
}

export function SubmissionDetailsIssuesTab({
  details,
  onViewIssue,
}: SubmissionDetailsIssuesTabProps) {
  if (details.relatedIssues.length === 0) {
    return (
      <IssueDetailsSection title="Related Issues">
        <TableEmptyState
          icon={AlertTriangleIcon}
          title="No Issues Found"
          description="No issues are linked to this submission yet."
        />
      </IssueDetailsSection>
    )
  }

  return (
    <IssueDetailsSection title={`Related Issues (${details.relatedIssues.length})`}>
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Issue ID</TableHead>
              <TableHead>Field / Section</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Raised By</TableHead>
              <TableHead>Raised On</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {details.relatedIssues.map((issue) => (
              <TableRow key={issue.id}>
                <TableCell className="font-medium">{issue.issueId}</TableCell>
                <TableCell>{issue.fieldSection}</TableCell>
                <TableCell className="max-w-xs truncate">
                  {issue.description}
                </TableCell>
                <TableCell>{issue.raisedBy}</TableCell>
                <TableCell>{formatDisplayDateTime(issue.raisedAt)}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(getIssueStatusBadgeClassName(issue.status))}
                  >
                    {formatIssueStatus(issue.status)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(getIssuePriorityBadgeClassName(issue.priority))}
                  >
                    {formatIssuePriority(issue.priority)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label="View issue"
                          onClick={() => onViewIssue?.(issue.id)}
                        >
                          <EyeIcon />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>View issue</TooltipContent>
                    </Tooltip>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </IssueDetailsSection>
  )
}
