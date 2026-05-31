import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionSTPComponents } from "@/modules/camp-management/data/mock-submission-utilities-data"
import { getSubmissionSTPIssues } from "@/modules/camp-management/data/mock-submission-utilities-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  SUBMISSION_STP_COMPONENT_FIELDS,
  UTILITY_STATUS_LABELS,
  type SubmissionSTPRow,
} from "@/modules/camp-management/types/submission-utilities"
import { cn } from "@/lib/utils"

export function SubmissionSTPDetailPanel({
  stp,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  stp: SubmissionSTPRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionSTPIssues(submissionNo, stp.id)
  const components = getSubmissionSTPComponents(submissionNo, stp.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          STP
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{stp.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{stp.code}</h3>
          <p className="text-sm text-muted-foreground">ISTP submitted details</p>
        </div>
        <Badge variant="outline">{UTILITY_STATUS_LABELS[stp.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <DetailPill label="Code" value={stp.code} />
        <DetailPill label="Area" value={stp.areaLabel} />
        <DetailPill label="Capacity (KL)" value={stp.capacityKL.toString()} />
        {!isFreshDraft ? (
          <DetailPill label="Issues" value={stp.issueCount.toString()} danger={stp.issueCount > 0} />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={stp.images} />

      {stp.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{stp.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="STP Components"
          fields={SUBMISSION_STP_COMPONENT_FIELDS}
          components={{
            inlet: components.inlet,
            outlet: components.outlet,
            pump: components.pump,
            power: components.power,
          }}
        />
      ) : null}

      {!isFreshDraft && stp.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`stp-issues-${stp.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {stp.issueCount} issue{stp.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`stp-issues-${stp.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`STP ${stp.code}`}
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
