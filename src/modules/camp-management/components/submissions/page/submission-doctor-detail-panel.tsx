import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionDoctorIssues } from "@/modules/camp-management/data/mock-submission-medical-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  VISIT_SCHEDULE_LABELS,
  type SubmissionDoctorRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

export function SubmissionDoctorDetailPanel({
  isFreshDraft = false,
  doctor,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  doctor: SubmissionDoctorRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionDoctorIssues(submissionNo, doctor.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Doctor
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{doctor.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{doctor.name}</h3>
          <p className="text-sm text-muted-foreground">IDoctor submitted details</p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[doctor.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Name" value={doctor.name} />
        <DetailPill label="Mobile" value={doctor.mobileNumber} />
        <DetailPill label="Qualification" value={doctor.qualification} />
        <DetailPill
          label="Specialization"
          value={doctor.specialization ?? "—"}
        />
        <DetailPill label="Registration No." value={doctor.registrationNumber} />
        <DetailPill
          label="Visit Schedule"
          value={VISIT_SCHEDULE_LABELS[doctor.visitSchedule]}
        />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={doctor.issueCount.toString()}
            danger={doctor.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={doctor.images} />

      {doctor.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{doctor.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && doctor.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`doc-issues-${doctor.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {doctor.issueCount} issue{doctor.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`doc-issues-${doctor.id}`}>
          <SubmissionBlockIssuesSection
            blockName={doctor.name}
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
