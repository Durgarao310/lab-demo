import { AlertTriangleIcon, EyeIcon } from "lucide-react"
import { useEffect, useRef } from "react"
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
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import { cn } from "@/lib/utils"

export function SubmissionBlockIssuesSection({
  blockName,
  issues,
  focusOnMount,
  onViewIssue,
}: {
  blockName: string
  issues: CampIssue[]
  focusOnMount?: boolean
  onViewIssue?: (issue: CampIssue) => void
}) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (focusOnMount) {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [focusOnMount])

  return (
    <section ref={sectionRef} className="space-y-3">
      <div>
        <h4 className="text-sm font-semibold">Issues in {blockName}</h4>
        <p className="text-sm text-muted-foreground">
          {issues.length} issue{issues.length === 1 ? "" : "s"} raised for this
          block.
        </p>
      </div>

      {issues.length === 0 ? (
        <TableEmptyState
          icon={AlertTriangleIcon}
          title="No Issues Found"
          description="No issues reported for this block."
        />
      ) : (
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
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {issues.map((issue) => (
                <TableRow key={issue.id}>
                  <TableCell className="font-medium">{issue.issueId}</TableCell>
                  <TableCell>{issue.fieldSection}</TableCell>
                  <TableCell className="max-w-[240px] truncate">
                    {issue.description}
                  </TableCell>
                  <TableCell>{issue.raisedBy}</TableCell>
                  <TableCell>
                    {formatDisplayDateTime(issue.raisedAt)}
                  </TableCell>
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
    </section>
  )
}
