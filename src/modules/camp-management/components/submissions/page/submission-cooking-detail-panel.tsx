import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionCookingComponents } from "@/modules/camp-management/data/mock-submission-food-data"
import { getSubmissionCookingIssues } from "@/modules/camp-management/data/mock-submission-food-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  FOOD_FACILITY_TYPE_LABELS,
  SUBMISSION_COOKING_COMPONENT_FIELDS,
  type SubmissionCookingRow,
} from "@/modules/camp-management/types/submission-food"
import { cn } from "@/lib/utils"

export function SubmissionCookingDetailPanel({
  cookingArea,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  cookingArea: SubmissionCookingRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionCookingIssues(submissionNo, cookingArea.id)
  const components = getSubmissionCookingComponents(submissionNo, cookingArea.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Cooking
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{cookingArea.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{cookingArea.code}</h3>
          <p className="text-sm text-muted-foreground">ICooking submitted details</p>
        </div>
        <Badge variant="outline">{FACILITY_STATUS_LABELS[cookingArea.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <DetailPill label="Code" value={cookingArea.code} />
        <DetailPill label="Type" value={FOOD_FACILITY_TYPE_LABELS[cookingArea.type]} />
        <DetailPill label="Area" value={cookingArea.areaLabel} />
        {!isFreshDraft ? (
          <DetailPill label="Issues" value={cookingArea.issueCount.toString()} danger={cookingArea.issueCount > 0} />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={cookingArea.images} />

      {cookingArea.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{cookingArea.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Cooking Components"
          fields={SUBMISSION_COOKING_COMPONENT_FIELDS}
          components={{
            stove: components.stove,
            waterSupply: components.waterSupply,
            exhaust: components.exhaust,
            light: components.light,
            floor: components.floor,
            roof: components.roof,
            storage: components.storage,
          }}
        />
      ) : null}

      {!isFreshDraft && cookingArea.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`cooking-issues-${cookingArea.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {cookingArea.issueCount} issue
          {cookingArea.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`cooking-issues-${cookingArea.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Cooking ${cookingArea.code}`}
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
