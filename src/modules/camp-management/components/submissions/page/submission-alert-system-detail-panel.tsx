import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionAlertSystemComponents } from "@/modules/camp-management/data/mock-submission-safety-data"
import { getSubmissionAlertSystemIssues } from "@/modules/camp-management/data/mock-submission-safety-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  ALERT_SYSTEM_TYPE_LABELS,
  SUBMISSION_ALERT_SYSTEM_COMPONENT_FIELDS,
  type SubmissionAlertSystemRow,
} from "@/modules/camp-management/types/submission-safety"
import { cn } from "@/lib/utils"

const SAFETY_SECTION_GROUP = "Safety"

export function SubmissionAlertSystemDetailPanel({
  alertSystem,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  alertSystem: SubmissionAlertSystemRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionAlertSystemIssues(submissionNo, alertSystem.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `Alert ${alertSystem.code}`

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, SAFETY_SECTION_GROUP, recordName, label, reviewerHandlers)}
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

  const components = getSubmissionAlertSystemComponents(submissionNo, alertSystem.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Alert System
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{alertSystem.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{alertSystem.code}</h3>
          <p className="text-sm text-muted-foreground">IAlertSystem submitted details</p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[alertSystem.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", alertSystem.code)}
        {field("Type", ALERT_SYSTEM_TYPE_LABELS[alertSystem.type])}
        {!isFreshDraft ? field("Issues", alertSystem.issueCount.toString(), { danger: alertSystem.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={alertSystem.images} />

      {alertSystem.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{alertSystem.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Alert System Components"
          fields={SUBMISSION_ALERT_SYSTEM_COMPONENT_FIELDS}
          components={{
            siren: components.siren,
            speaker: components.speaker,
            light: components.light,
            power: components.power,
          }}
          sectionGroup={SAFETY_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
        />
      ) : null}

      {!isFreshDraft && alertSystem.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`alert-issues-${alertSystem.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {alertSystem.issueCount} issue
          {alertSystem.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`alert-issues-${alertSystem.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Alert ${alertSystem.code}`}
            issues={issues}
            focusOnMount={focusIssues}
            onViewIssue={onViewIssue}
          />
        </div>
      ) : null}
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
