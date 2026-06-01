import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionBathroomComponents } from "@/modules/camp-management/data/mock-submission-sanitation-data"
import { getSubmissionBathroomIssues } from "@/modules/camp-management/data/mock-submission-sanitation-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  BATHROOM_TYPE_LABELS,
  FACILITY_STATUS_LABELS,
  SUBMISSION_BATHROOM_COMPONENT_FIELDS,
  type SubmissionBathroomRow,
} from "@/modules/camp-management/types/submission-sanitation"
import { cn } from "@/lib/utils"

const SANITATION_SECTION_GROUP = "Sanitation"

export function SubmissionBathroomDetailPanel({
  bathroom,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  bathroom: SubmissionBathroomRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionBathroomIssues(submissionNo, bathroom.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `Bathroom ${bathroom.code}`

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

  const components = getSubmissionBathroomComponents(submissionNo, bathroom.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Bathrooms
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{bathroom.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{bathroom.code}</h3>
          <p className="text-sm text-muted-foreground">IBathroom submitted details</p>
        </div>
        <Badge variant="outline">{FACILITY_STATUS_LABELS[bathroom.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", bathroom.code)}
        {field("Type", BATHROOM_TYPE_LABELS[bathroom.type])}
        {field("Area", bathroom.areaLabel)}
        {!isFreshDraft ? field("Issues", bathroom.issueCount.toString(), { danger: bathroom.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={bathroom.images} />

      {bathroom.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{bathroom.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Bathroom Components"
          fields={SUBMISSION_BATHROOM_COMPONENT_FIELDS}
          components={{
            door: components.door,
            lock: components.lock,
            waterSupply: components.waterSupply,
            light: components.light,
            floor: components.floor,
            ventilation: components.ventilation,
            drain: components.drain,
          }}
          sectionGroup={SANITATION_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
        />
      ) : null}

      {!isFreshDraft && bathroom.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`bathroom-issues-${bathroom.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {bathroom.issueCount} issue{bathroom.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`bathroom-issues-${bathroom.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Bathroom ${bathroom.code}`}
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
