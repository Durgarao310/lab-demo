import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionFirstAiderIssues } from "@/modules/camp-management/data/mock-submission-medical-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  type SubmissionFirstAiderRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

const MEDICAL_SECTION_GROUP = "Medical"

export function SubmissionFirstAiderDetailPanel({
  isFreshDraft = false,
  firstAider,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  isFreshDraft?: boolean
  firstAider: SubmissionFirstAiderRow
  submissionNo: string
  focusIssues?: boolean
  onBack?: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionFirstAiderIssues(submissionNo, firstAider.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `First Aider ${firstAider.name}`

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, MEDICAL_SECTION_GROUP, recordName, label, reviewerHandlers)}
      />
    ) : (
      <DetailPill
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
      />
    )


  return (
    <div className="space-y-4">
      {onBack ? (
        <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <button type="button" className="hover:text-foreground" onClick={onBack}>
            First Aider
          </button>
          <ChevronRightIcon className="size-3.5" />
          <span className="font-medium text-foreground">{firstAider.name}</span>
        </nav>
      ) : null}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{firstAider.name}</h3>
          <p className="text-sm text-muted-foreground">
            IFirstAider submitted details
          </p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[firstAider.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {field("Name", firstAider.name)}
        {field("Mobile", firstAider.mobileNumber)}
        {field("Qualification", firstAider.qualification)}
        {field("Certification No.", firstAider.certificationNumber ?? "—")}
        {field("Cert. Expiry", firstAider.certificationExpiryLabel ?? "—")}
        {isFreshDraft ? null : field("Issues", firstAider.issueCount.toString(), { danger: firstAider.issueCount > 0 })}
      </div>

      <SubmissionSubmittedImages images={firstAider.images} />

      {firstAider.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{firstAider.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && firstAider.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`fa-issues-${firstAider.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {firstAider.issueCount} issue
          {firstAider.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`fa-issues-${firstAider.id}`}>
          <SubmissionBlockIssuesSection
            blockName={firstAider.name}
            issues={issues}
            focusOnMount={focusIssues}
            onViewIssue={onViewIssue}
          />
        </div>
      )}
    </div>
  )
}

function DetailPill({
  label,
  value,
  danger,
  className,
}: {
  label: string
  value: string
  danger?: boolean
  className?: string
}) {
  return (
    <div className={cn("rounded-lg border bg-muted/20 px-3 py-2", className)}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
