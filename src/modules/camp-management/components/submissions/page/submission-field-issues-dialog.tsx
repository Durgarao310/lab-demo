import { AlertTriangleIcon, EyeIcon } from "lucide-react"
import { AppDialog } from "@/components/app-dialog/app-dialog"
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
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  formatIssuePriority,
  formatIssueStatus,
  getIssuePriorityBadgeClassName,
  getIssueStatusBadgeClassName,
} from "@/modules/camp-management/utils/format-issue-status"
import { cn } from "@/lib/utils"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"

export function SubmissionFieldIssuesDialog({
  open,
  onOpenChange,
  fieldLabel,
  fieldSection,
  issues,
  onViewIssue,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  fieldLabel: string
  fieldSection: string
  issues: CampIssue[]
  onViewIssue?: (issue: CampIssue) => void
}) {
  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title={`Issues — ${fieldLabel}`}
      description={fieldSection}
      size="2xl"
      footer={
        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
          Close
        </Button>
      }
    >
      {issues.length === 0 ? (
        <TableEmptyState
          icon={AlertTriangleIcon}
          title="No Issues Found"
          description="No issues raised for this field yet."
        />
      ) : (
        <div className="overflow-hidden rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Issue ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Raised By</TableHead>
                <TableHead>Raised On</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {issues.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell className="font-medium">{issue.issueId}</TableCell>
                  <TableCell className="max-w-[240px] truncate">{issue.description}</TableCell>
                  <TableCell>{issue.raisedBy}</TableCell>
                  <TableCell>{formatDisplayDateTime(issue.raisedAt)}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={getIssueStatusBadgeClassName(issue.status)}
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
                    {onViewIssue ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onViewIssue(issue)}
                      >
                        <EyeIcon />
                      </Button>
                    ) : null}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </AppDialog>
  )
}
