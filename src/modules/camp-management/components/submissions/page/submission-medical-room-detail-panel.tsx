import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionMedicalRoomComponents } from "@/modules/camp-management/data/mock-submission-medical-data"
import { getSubmissionMedicalRoomIssues } from "@/modules/camp-management/data/mock-submission-medical-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  SUBMISSION_MEDICAL_ROOM_COMPONENT_FIELDS,
  type SubmissionMedicalRoomRow,
} from "@/modules/camp-management/types/submission-medical"
import { cn } from "@/lib/utils"

export function SubmissionMedicalRoomDetailPanel({
  isFreshDraft = false,
  medicalRoom,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  medicalRoom: SubmissionMedicalRoomRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionMedicalRoomIssues(submissionNo, medicalRoom.id)
  const components = getSubmissionMedicalRoomComponents(
    submissionNo,
    medicalRoom.id,
  )

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Medical Room
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{medicalRoom.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{medicalRoom.code}</h3>
          <p className="text-sm text-muted-foreground">
            IMedicalRoom submitted details
          </p>
        </div>
        <Badge variant="outline">
          {FACILITY_STATUS_LABELS[medicalRoom.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Code" value={medicalRoom.code} />
        <DetailPill label="Area" value={medicalRoom.areaLabel} />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={medicalRoom.issueCount.toString()}
            danger={medicalRoom.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={medicalRoom.images} />

      {medicalRoom.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{medicalRoom.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Medical Room Components"
          fields={SUBMISSION_MEDICAL_ROOM_COMPONENT_FIELDS}
          components={{
            light: components.light,
            fan: components.fan,
            waterSupply: components.waterSupply,
            floor: components.floor,
            cot: components.cot,
            toilet: components.toilet,
          }}
        />
      ) : null}

      {!isFreshDraft && medicalRoom.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`med-room-issues-${medicalRoom.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {medicalRoom.issueCount} issue
          {medicalRoom.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`med-room-issues-${medicalRoom.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Medical Room ${medicalRoom.code}`}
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
