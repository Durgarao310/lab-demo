import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionBlockIssues } from "@/modules/camp-management/data/mock-submission-block-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import { cn } from "@/lib/utils"

const BLOCK_STATUS_LABELS: Record<SubmissionBlockRow["status"], string> = {
  active: "Active",
  inactive: "Inactive",
  under_construction: "Under Construction",
}

const BLOCK_SECTION_GROUP = "Accommodation"

export function SubmissionBlockDetailPanel({
  block,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  onViewRooms,
  showIssues = true,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  block: SubmissionBlockRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  onViewRooms?: (blockId: string) => void
  showIssues?: boolean
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionBlockIssues(submissionNo, block.id, block.name)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    showIssues && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, BLOCK_SECTION_GROUP, block.name, label, reviewerHandlers)}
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

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button
          type="button"
          className="hover:text-foreground"
          onClick={onBack}
        >
          Blocks
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{block.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{block.name}</h3>
          <p className="text-sm text-muted-foreground">
            Block details submitted by contractor
          </p>
        </div>
        <Badge variant="outline">{BLOCK_STATUS_LABELS[block.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", block.code)}
        {field("Rooms", block.roomCount.toString())}
        {field("Capacity", block.capacity.toString())}
        {field("Occupancy", block.occupancy.toString())}
        {field("Occupancy %", `${block.occupancyPercent}%`)}
        {showIssues
          ? field("Issues", block.issueCount.toString(), {
              danger: block.issueCount > 0,
            })
          : null}
        {field("Area", block.areaLabel, { className: "col-span-2" })}
      </div>

      <SubmissionSubmittedImages images={block.images} />

      {block.remarks ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Contractor Remarks
          </p>
          <p className="mt-1 text-sm">{block.remarks}</p>
        </div>
      ) : null}

      {showIssues && block.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`block-issues-${block.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {block.issueCount} issue{block.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {onViewRooms ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => onViewRooms(block.id)}
        >
          View rooms in {block.name}
        </Button>
      ) : null}

      {showIssues ? (
        <div id={`block-issues-${block.id}`}>
          <SubmissionBlockIssuesSection
            blockName={block.name}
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
