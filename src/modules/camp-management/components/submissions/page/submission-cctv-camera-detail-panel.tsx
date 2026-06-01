import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionCctvCameraComponents } from "@/modules/camp-management/data/mock-submission-security-data"
import { getSubmissionCctvCameraIssues } from "@/modules/camp-management/data/mock-submission-security-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  CCTV_TYPE_LABELS,
  SUBMISSION_CCTV_COMPONENT_FIELDS,
  type SubmissionCctvCameraRow,
} from "@/modules/camp-management/types/submission-security"
import { cn } from "@/lib/utils"

const SECURITY_SECTION_GROUP = "Security"

export function SubmissionCctvCameraDetailPanel({
  isFreshDraft = false,
  cctvCamera,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  isFreshDraft?: boolean
  cctvCamera: SubmissionCctvCameraRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionCctvCameraIssues(submissionNo, cctvCamera.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = `CCTV ${cctvCamera.code}`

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

  const components = getSubmissionCctvCameraComponents(
    submissionNo,
    cctvCamera.id,
  )

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          CCTV Cameras
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{cctvCamera.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{cctvCamera.code}</h3>
          <p className="text-sm text-muted-foreground">
            ICCCamera submitted details
          </p>
        </div>
        <Badge variant="outline">
          {ACTIVE_STATUS_LABELS[cctvCamera.status]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", cctvCamera.code)}
        {field("Location", cctvCamera.location)}
        {field("Type", CCTV_TYPE_LABELS[cctvCamera.type])}
        {isFreshDraft ? null : field("Issues", cctvCamera.issueCount.toString(), { danger: cctvCamera.issueCount > 0 })}
      </div>

      <SubmissionSubmittedImages images={cctvCamera.images} />

      {cctvCamera.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{cctvCamera.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="CCTV Components"
          fields={SUBMISSION_CCTV_COMPONENT_FIELDS}
          components={{
            device: components.device,
            monitor: components.monitor,
            dvr: components.dvr,
            power: components.power,
          }}
          sectionGroup={SECURITY_SECTION_GROUP}
          recordName={recordName}
          recordIssues={issues}
          reviewerHandlers={reviewerHandlers}
        />
      ) : null}

      {!isFreshDraft && cctvCamera.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`cctv-issues-${cctvCamera.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {cctvCamera.issueCount} issue
          {cctvCamera.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`cctv-issues-${cctvCamera.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`CCTV ${cctvCamera.code}`}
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
