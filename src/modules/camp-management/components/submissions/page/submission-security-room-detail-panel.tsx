import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionSecurityRoomComponents } from "@/modules/camp-management/data/mock-submission-security-data"
import { getSubmissionSecurityRoomIssues } from "@/modules/camp-management/data/mock-submission-security-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  SUBMISSION_SECURITY_ROOM_COMPONENT_FIELDS,
  type SubmissionSecurityRoomRow,
} from "@/modules/camp-management/types/submission-security"
import { cn } from "@/lib/utils"

export function SubmissionSecurityRoomDetailPanel({
  isFreshDraft = false,
  securityRoom,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  isFreshDraft?: boolean
  securityRoom: SubmissionSecurityRoomRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionSecurityRoomIssues(submissionNo, securityRoom.id)
  const components = getSubmissionSecurityRoomComponents(
    submissionNo,
    securityRoom.id,
  )

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Security Rooms
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{securityRoom.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{securityRoom.code}</h3>
          <p className="text-sm text-muted-foreground">
            ISecurityRoom submitted details
          </p>
        </div>
        <Badge variant="outline">
          {FACILITY_STATUS_LABELS[securityRoom.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Code" value={securityRoom.code} />
        <DetailPill label="Area" value={securityRoom.areaLabel} />
        {isFreshDraft ? null : (
          <DetailPill
            label="Issues"
            value={securityRoom.issueCount.toString()}
            danger={securityRoom.issueCount > 0}
          />
        )}
      </div>

      <SubmissionSubmittedImages images={securityRoom.images} />

      {securityRoom.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{securityRoom.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Security Room Components"
          fields={SUBMISSION_SECURITY_ROOM_COMPONENT_FIELDS}
          components={{
            light: components.light,
            fan: components.fan,
            cctvMonitor: components.cctvMonitor,
            communicationDevice: components.communicationDevice,
            floor: components.floor,
            toilet: components.toilet,
          }}
        />
      ) : null}

      {!isFreshDraft && securityRoom.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`sec-room-issues-${securityRoom.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {securityRoom.issueCount} issue
          {securityRoom.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`sec-room-issues-${securityRoom.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Security Room ${securityRoom.code}`}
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
