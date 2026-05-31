import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionOWCComponents } from "@/modules/camp-management/data/mock-submission-utilities-data"
import { getSubmissionOWCIssues } from "@/modules/camp-management/data/mock-submission-utilities-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  SUBMISSION_OWC_COMPONENT_FIELDS,
  UTILITY_STATUS_LABELS,
  type SubmissionOWCRow,
} from "@/modules/camp-management/types/submission-utilities"
import { cn } from "@/lib/utils"

export function SubmissionOWCDetailPanel({
  owc,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  owc: SubmissionOWCRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionOWCIssues(submissionNo, owc.id)
  const components = getSubmissionOWCComponents(submissionNo, owc.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          OWC
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{owc.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{owc.code}</h3>
          <p className="text-sm text-muted-foreground">IOWC submitted details</p>
        </div>
        <Badge variant="outline">{UTILITY_STATUS_LABELS[owc.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Code" value={owc.code} />
        <DetailPill label="Capacity (KG)" value={owc.capacityKG.toString()} />
        {!isFreshDraft ? (
          <DetailPill label="Issues" value={owc.issueCount.toString()} danger={owc.issueCount > 0} />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={owc.images} />

      {owc.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{owc.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="OWC Components"
          fields={SUBMISSION_OWC_COMPONENT_FIELDS}
          components={{
            bin: components.bin,
            shredder: components.shredder,
            power: components.power,
          }}
        />
      ) : null}

      {!isFreshDraft && owc.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`owc-issues-${owc.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {owc.issueCount} issue{owc.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`owc-issues-${owc.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`OWC ${owc.code}`}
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
}: {
  label: string
  value: string
  danger?: boolean
}) {
  return (
    <div className="rounded-lg border bg-muted/20 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
