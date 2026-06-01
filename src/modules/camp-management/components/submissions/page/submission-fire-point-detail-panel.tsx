import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionFirePointComponents } from "@/modules/camp-management/data/mock-submission-safety-data"
import { getSubmissionFirePointIssues } from "@/modules/camp-management/data/mock-submission-safety-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  SUBMISSION_FIRE_POINT_COMPONENT_FIELDS,
  type SubmissionFirePointRow,
} from "@/modules/camp-management/types/submission-safety"
import { cn } from "@/lib/utils"

const SAFETY_SECTION_GROUP = "Safety"

export function SubmissionFirePointDetailPanel({
  firePoint,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  firePoint: SubmissionFirePointRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionFirePointIssues(submissionNo, firePoint.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `Fire Point ${firePoint.code}`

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

  const components = getSubmissionFirePointComponents(submissionNo, firePoint.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Fire Points
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{firePoint.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{firePoint.code}</h3>
          <p className="text-sm text-muted-foreground">IFirePoint submitted details</p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[firePoint.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {field("Code", firePoint.code)}
        {!isFreshDraft ? field("Issues", firePoint.issueCount.toString(), { danger: firePoint.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={firePoint.images} />

      {firePoint.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{firePoint.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Fire Point Components"
          fields={SUBMISSION_FIRE_POINT_COMPONENT_FIELDS}
          components={{
            fireExtinguisher: components.fireExtinguisher,
            fireBucket: components.fireBucket,
            sandBucket: components.sandBucket,
            fireHose: components.fireHose,
          }}
          sectionGroup={SAFETY_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
        />
      ) : null}

      {!isFreshDraft && firePoint.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`fire-issues-${firePoint.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {firePoint.issueCount} issue{firePoint.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`fire-issues-${firePoint.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Fire Point ${firePoint.code}`}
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
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>
        {value}
      </p>
    </div>
  )
}
