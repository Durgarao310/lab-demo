import { SubmissionFieldReviewActions } from "@/modules/camp-management/components/submissions/page/submission-field-review-actions"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { UserRole } from "@/types/auth"
import { cn } from "@/lib/utils"

export function SubmissionReviewerFieldRow({
  label,
  value,
  danger,
  className,
  fieldIssues,
  canViewIssues = false,
  canRaiseIssue = false,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  label: string
  value: string
  danger?: boolean
  className?: string
  userRole?: UserRole
  fieldIssues: CampIssue[]
  canViewIssues?: boolean
  canRaiseIssue?: boolean
  onRaiseIssue?: () => void
  onViewFieldIssues?: () => void
}) {
  return (
    <div className={cn("rounded-lg border bg-muted/20 px-3 py-2", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{label}</p>
        <SubmissionFieldReviewActions
          issueCount={fieldIssues.length}
          canViewIssues={canViewIssues}
          canRaiseIssue={canRaiseIssue}
          onRaiseIssue={onRaiseIssue}
          onViewIssues={onViewFieldIssues}
        />
      </div>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
