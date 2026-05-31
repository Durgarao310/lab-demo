import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSanitationComponentsSection } from "@/modules/camp-management/components/submissions/page/submission-sanitation-components-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionAssemblyPointComponents } from "@/modules/camp-management/data/mock-submission-safety-data"
import { getSubmissionAssemblyPointIssues } from "@/modules/camp-management/data/mock-submission-safety-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  SUBMISSION_ASSEMBLY_POINT_COMPONENT_FIELDS,
  type SubmissionAssemblyPointRow,
} from "@/modules/camp-management/types/submission-safety"
import { cn } from "@/lib/utils"

export function SubmissionAssemblyPointDetailPanel({
  assemblyPoint,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  assemblyPoint: SubmissionAssemblyPointRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionAssemblyPointIssues(submissionNo, assemblyPoint.id)
  const components = getSubmissionAssemblyPointComponents(
    submissionNo,
    assemblyPoint.id,
  )

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Assembly Points
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{assemblyPoint.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{assemblyPoint.code}</h3>
          <p className="text-sm text-muted-foreground">
            IAssemblyPoint submitted details
          </p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[assemblyPoint.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <DetailPill label="Code" value={assemblyPoint.code} />
        <DetailPill label="Location" value={assemblyPoint.locationLabel} />
        <DetailPill label="Capacity" value={assemblyPoint.capacity.toString()} />
        {!isFreshDraft ? (
          <DetailPill label="Issues" value={assemblyPoint.issueCount.toString()} danger={assemblyPoint.issueCount > 0} />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={assemblyPoint.images} />

      {assemblyPoint.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{assemblyPoint.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && components ? (
        <SubmissionSanitationComponentsSection
          title="Assembly Point Components"
          fields={SUBMISSION_ASSEMBLY_POINT_COMPONENT_FIELDS}
          components={{
            signage: components.signage,
            light: components.light,
          }}
        />
      ) : null}

      {!isFreshDraft && assemblyPoint.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`assembly-issues-${assemblyPoint.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {assemblyPoint.issueCount} issue
          {assemblyPoint.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`assembly-issues-${assemblyPoint.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Assembly ${assemblyPoint.code}`}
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
