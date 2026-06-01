import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionROPlantComponents } from "@/modules/camp-management/data/mock-submission-utilities-data"
import { getSubmissionROPlantIssues } from "@/modules/camp-management/data/mock-submission-utilities-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  SUBMISSION_RO_PLANT_COMPONENT_FIELDS,
  UTILITY_STATUS_LABELS,
  type SubmissionROPlantRow,
} from "@/modules/camp-management/types/submission-utilities"
import { cn } from "@/lib/utils"

const UTILITIES_SECTION_GROUP = "Utilities"

export function SubmissionROPlantDetailPanel({
  roPlant,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  roPlant: SubmissionROPlantRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack?: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionROPlantIssues(submissionNo, roPlant.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `RO Plant ${roPlant.code}`

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, UTILITIES_SECTION_GROUP, recordName, label, reviewerHandlers)}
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

  const components = getSubmissionROPlantComponents(submissionNo, roPlant.id)

  return (
    <div className="space-y-4">
      {onBack ? (
        <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <button type="button" className="hover:text-foreground" onClick={onBack}>
            RO Plant
          </button>
          <ChevronRightIcon className="size-3.5" />
          <span className="font-medium text-foreground">{roPlant.code}</span>
        </nav>
      ) : null}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{roPlant.code}</h3>
          <p className="text-sm text-muted-foreground">IROPlant submitted details</p>
        </div>
        <Badge variant="outline">{UTILITY_STATUS_LABELS[roPlant.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", roPlant.code)}
        {field("Area", roPlant.areaLabel)}
        {field("Capacity (KL)", roPlant.capacityKL.toString())}
        {field("Reject Water (KL)", roPlant.rejectWaterKL.toString())}
        {!isFreshDraft ? field("Issues", roPlant.issueCount.toString(), { danger: roPlant.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={roPlant.images} />

      {roPlant.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{roPlant.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="RO Plant Components"
          fields={SUBMISSION_RO_PLANT_COMPONENT_FIELDS}
          components={{
            filter: components.filter,
            tank: components.tank,
            pump: components.pump,
            power: components.power,
          }}
          sectionGroup={UTILITIES_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
        />
      ) : null}

      {!isFreshDraft && roPlant.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`ro-issues-${roPlant.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {roPlant.issueCount} issue{roPlant.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`ro-issues-${roPlant.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`RO Plant ${roPlant.code}`}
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
