import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionPestControlIssues } from "@/modules/camp-management/data/mock-submission-other-facilities-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  PEST_CONTROL_STATUS_LABELS,
  PEST_CONTROL_TYPE_LABELS,
  type SubmissionPestControlRow,
} from "@/modules/camp-management/types/submission-other-facilities"
import { cn } from "@/lib/utils"

export function SubmissionPestControlDetailPanel({
  isFreshDraft = false,
  pestControl,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  pestControl: SubmissionPestControlRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionPestControlIssues(submissionNo, pestControl.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Pest Control
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{pestControl.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{pestControl.code}</h3>
          <p className="text-sm text-muted-foreground">
            IPestControl submitted details
          </p>
        </div>
        <Badge variant="outline">
          {PEST_CONTROL_STATUS_LABELS[pestControl.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Code" value={pestControl.code} />
        <DetailPill label="Type" value={PEST_CONTROL_TYPE_LABELS[pestControl.type]} />
        <DetailPill
          label="Scheduled Date"
          value={pestControl.scheduledDateLabel}
        />
        <DetailPill
          label="Conducted Date"
          value={pestControl.conductedDateLabel ?? "—"}
        />
        <DetailPill label="Conducted By" value={pestControl.conductedBy} />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={pestControl.issueCount.toString()}
            danger={pestControl.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={pestControl.images} />

      {pestControl.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{pestControl.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && pestControl.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`pest-issues-${pestControl.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {pestControl.issueCount} issue
          {pestControl.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`pest-issues-${pestControl.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Pest Control ${pestControl.code}`}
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
}: {
  label: string
  value: string
  danger?: boolean
}) {
  return (
    <div className="rounded-lg border bg-muted/20 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>
        {value}
      </p>
    </div>
  )
}
