import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionFirstAiderIssues } from "@/modules/camp-management/data/mock-submission-medical-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  type SubmissionFirstAiderRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

export function SubmissionFirstAiderDetailPanel({
  isFreshDraft = false,
  firstAider,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  firstAider: SubmissionFirstAiderRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionFirstAiderIssues(submissionNo, firstAider.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          First Aider
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{firstAider.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{firstAider.name}</h3>
          <p className="text-sm text-muted-foreground">
            IFirstAider submitted details
          </p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[firstAider.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Name" value={firstAider.name} />
        <DetailPill label="Mobile" value={firstAider.mobileNumber} />
        <DetailPill label="Qualification" value={firstAider.qualification} />
        <DetailPill
          label="Certification No."
          value={firstAider.certificationNumber ?? "—"}
        />
        <DetailPill
          label="Cert. Expiry"
          value={firstAider.certificationExpiryLabel ?? "—"}
        />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={firstAider.issueCount.toString()}
            danger={firstAider.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={firstAider.images} />

      {firstAider.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{firstAider.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && firstAider.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`fa-issues-${firstAider.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {firstAider.issueCount} issue
          {firstAider.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`fa-issues-${firstAider.id}`}>
          <SubmissionBlockIssuesSection
            blockName={firstAider.name}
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
