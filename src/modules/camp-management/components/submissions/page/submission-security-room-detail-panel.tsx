import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionSecurityRoomComponents } from "@/modules/camp-management/data/mock-submission-security-data"
import { getSubmissionSecurityRoomIssues } from "@/modules/camp-management/data/mock-submission-security-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  SUBMISSION_SECURITY_ROOM_COMPONENT_FIELDS,
  type SubmissionSecurityRoomRow,
} from "@/modules/camp-management/types/submission-security"
import { cn } from "@/lib/utils"

const SECURITY_SECTION_GROUP = "Security"

export function SubmissionSecurityRoomDetailPanel({
  isFreshDraft = false,
  securityRoom,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  isFreshDraft?: boolean
  securityRoom: SubmissionSecurityRoomRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionSecurityRoomIssues(submissionNo, securityRoom.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `Security Room ${securityRoom.code}`

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, SECURITY_SECTION_GROUP, recordName, label, reviewerHandlers)}
      />
    ) : (
      <DetailPill
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
      />
    )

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
        {field("Code", securityRoom.code)}
        {field("Area", securityRoom.areaLabel)}
        {isFreshDraft ? null : field("Issues", securityRoom.issueCount.toString(), { danger: securityRoom.issueCount > 0 })}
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
          sectionGroup={SECURITY_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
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
