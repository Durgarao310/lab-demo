import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionWashingComponents } from "@/modules/camp-management/data/mock-submission-sanitation-data"
import { getSubmissionWashingIssues } from "@/modules/camp-management/data/mock-submission-sanitation-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  SUBMISSION_WASHING_COMPONENT_FIELDS,
  WASHING_TYPE_LABELS,
  type SubmissionWashingAreaRow,
} from "@/modules/camp-management/types/submission-sanitation"
import { cn } from "@/lib/utils"

const SANITATION_SECTION_GROUP = "Sanitation"

export function SubmissionWashingAreaDetailPanel({
  washingArea,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  washingArea: SubmissionWashingAreaRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionWashingIssues(submissionNo, washingArea.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `Washing ${washingArea.code}`

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, SANITATION_SECTION_GROUP, recordName, label, reviewerHandlers)}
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

  const components = getSubmissionWashingComponents(submissionNo, washingArea.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Washing Areas
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{washingArea.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{washingArea.code}</h3>
          <p className="text-sm text-muted-foreground">IWashing submitted details</p>
        </div>
        <Badge variant="outline">{FACILITY_STATUS_LABELS[washingArea.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", washingArea.code)}
        {field("Type", WASHING_TYPE_LABELS[washingArea.type])}
        {field("Area", washingArea.areaLabel)}
        {!isFreshDraft ? field("Issues", washingArea.issueCount.toString(), { danger: washingArea.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={washingArea.images} />

      {washingArea.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{washingArea.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Washing Components"
          fields={SUBMISSION_WASHING_COMPONENT_FIELDS}
          components={{
            tap: components.tap,
            drain: components.drain,
            light: components.light,
            floor: components.floor,
            ventilation: components.ventilation,
          }}
          sectionGroup={SANITATION_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
        />
      ) : null}

      {!isFreshDraft && washingArea.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`washing-issues-${washingArea.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {washingArea.issueCount} issue
          {washingArea.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`washing-issues-${washingArea.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Washing ${washingArea.code}`}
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
