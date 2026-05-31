import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionDiningComponents } from "@/modules/camp-management/data/mock-submission-food-data"
import { getSubmissionDiningIssues } from "@/modules/camp-management/data/mock-submission-food-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  FOOD_FACILITY_TYPE_LABELS,
  SUBMISSION_DINING_COMPONENT_FIELDS,
  type SubmissionDiningAreaRow,
} from "@/modules/camp-management/types/submission-food"
import { cn } from "@/lib/utils"

export function SubmissionDiningDetailPanel({
  diningArea,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  diningArea: SubmissionDiningAreaRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionDiningIssues(submissionNo, diningArea.id)
  const components = getSubmissionDiningComponents(submissionNo, diningArea.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Dining
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{diningArea.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{diningArea.code}</h3>
          <p className="text-sm text-muted-foreground">
            IDiningArea submitted details
          </p>
        </div>
        <Badge variant="outline">{FACILITY_STATUS_LABELS[diningArea.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <DetailPill label="Code" value={diningArea.code} />
        <DetailPill label="Type" value={FOOD_FACILITY_TYPE_LABELS[diningArea.type]} />
        <DetailPill label="Area" value={diningArea.areaLabel} />
        <DetailPill label="Capacity" value={diningArea.capacity.toString()} />
        {!isFreshDraft ? (
          <DetailPill
            label="Issues"
            value={diningArea.issueCount.toString()}
            danger={diningArea.issueCount > 0}
            className="col-span-2 sm:col-span-1"
          />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={diningArea.images} />

      {diningArea.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{diningArea.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Dining Components"
          fields={SUBMISSION_DINING_COMPONENT_FIELDS}
          components={{
            table: components.table,
            bench: components.bench,
            light: components.light,
            fan: components.fan,
            waterSupply: components.waterSupply,
            floor: components.floor,
          }}
        />
      ) : null}

      {!isFreshDraft && diningArea.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`dining-issues-${diningArea.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {diningArea.issueCount} issue
          {diningArea.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`dining-issues-${diningArea.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Dining ${diningArea.code}`}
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
