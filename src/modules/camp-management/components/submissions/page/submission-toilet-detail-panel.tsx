import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import {
  getSubmissionToiletComponents,
} from "@/modules/camp-management/data/mock-submission-sanitation-data"
import { getSubmissionToiletIssues } from "@/modules/camp-management/data/mock-submission-sanitation-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  SUBMISSION_TOILET_COMPONENT_FIELDS,
  TOILET_TYPE_LABELS,
  type SubmissionToiletRow,
} from "@/modules/camp-management/types/submission-sanitation"
import { cn } from "@/lib/utils"

const SANITATION_SECTION_GROUP = "Sanitation"

export function SubmissionToiletDetailPanel({
  toilet,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  toilet: SubmissionToiletRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionToiletIssues(submissionNo, toilet.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `Toilet ${toilet.code}`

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

  const components = getSubmissionToiletComponents(submissionNo, toilet.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Toilets
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{toilet.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{toilet.code}</h3>
          <p className="text-sm text-muted-foreground">IToilet submitted details</p>
        </div>
        <Badge variant="outline">{FACILITY_STATUS_LABELS[toilet.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", toilet.code)}
        {field("Type", TOILET_TYPE_LABELS[toilet.type])}
        {field("Area", toilet.areaLabel)}
        {!isFreshDraft ? field("Issues", toilet.issueCount.toString(), { danger: toilet.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={toilet.images} />

      {toilet.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{toilet.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Toilet Components"
          fields={SUBMISSION_TOILET_COMPONENT_FIELDS}
          components={{
            door: components.door,
            lock: components.lock,
            waterSupply: components.waterSupply,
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

      {!isFreshDraft && toilet.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`toilet-issues-${toilet.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {toilet.issueCount} issue{toilet.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`toilet-issues-${toilet.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Toilet ${toilet.code}`}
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
