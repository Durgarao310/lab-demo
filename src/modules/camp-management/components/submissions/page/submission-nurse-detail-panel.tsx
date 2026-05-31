import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionNurseIssues } from "@/modules/camp-management/data/mock-submission-medical-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  VISIT_SCHEDULE_LABELS,
  type SubmissionNurseRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

export function SubmissionNurseDetailPanel({
  isFreshDraft = false,
  nurse,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  nurse: SubmissionNurseRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionNurseIssues(submissionNo, nurse.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Nurse
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{nurse.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{nurse.name}</h3>
          <p className="text-sm text-muted-foreground">INurse submitted details</p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[nurse.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Name" value={nurse.name} />
        <DetailPill label="Mobile" value={nurse.mobileNumber} />
        <DetailPill label="Qualification" value={nurse.qualification} />
        <DetailPill label="Registration No." value={nurse.registrationNumber} />
        <DetailPill
          label="Visit Schedule"
          value={VISIT_SCHEDULE_LABELS[nurse.visitSchedule]}
        />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={nurse.issueCount.toString()}
            danger={nurse.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={nurse.images} />

      {nurse.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{nurse.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && nurse.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`nurse-issues-${nurse.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {nurse.issueCount} issue{nurse.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`nurse-issues-${nurse.id}`}>
          <SubmissionBlockIssuesSection
            blockName={nurse.name}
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
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
