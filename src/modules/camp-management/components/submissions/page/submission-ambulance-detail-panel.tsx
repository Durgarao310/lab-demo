import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionAmbulanceComponents } from "@/modules/camp-management/data/mock-submission-medical-data"
import { getSubmissionAmbulanceIssues } from "@/modules/camp-management/data/mock-submission-medical-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  AMBULANCE_STATUS_LABELS,
  SUBMISSION_AMBULANCE_COMPONENT_FIELDS,
  type SubmissionAmbulanceRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

export function SubmissionAmbulanceDetailPanel({
  isFreshDraft = false,
  ambulance,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  ambulance: SubmissionAmbulanceRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionAmbulanceIssues(submissionNo, ambulance.id)
  const components = getSubmissionAmbulanceComponents(
    submissionNo,
    ambulance.id,
  )

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Ambulance
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{ambulance.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{ambulance.code}</h3>
          <p className="text-sm text-muted-foreground">
            IAmbulance submitted details
          </p>
        </div>
        <Badge variant="outline">
          {AMBULANCE_STATUS_LABELS[ambulance.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Code" value={ambulance.code} />
        <DetailPill label="Vehicle No." value={ambulance.vehicleNumber} />
        <DetailPill label="Driver" value={ambulance.driverName} />
        <DetailPill label="Driver Mobile" value={ambulance.driverMobile} />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={ambulance.issueCount.toString()}
            danger={ambulance.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={ambulance.images} />

      {ambulance.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{ambulance.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Ambulance Components"
          fields={SUBMISSION_AMBULANCE_COMPONENT_FIELDS}
          components={{
            firstAidKit: components.firstAidKit,
            stretcher: components.stretcher,
            oxygen: components.oxygen,
          }}
        />
      ) : null}

      {!isFreshDraft && ambulance.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`amb-issues-${ambulance.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {ambulance.issueCount} issue
          {ambulance.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`amb-issues-${ambulance.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Ambulance ${ambulance.code}`}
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
