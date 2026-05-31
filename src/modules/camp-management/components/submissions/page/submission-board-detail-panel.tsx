import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionBoardIssues } from "@/modules/camp-management/data/mock-submission-boards-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  ACTIVE_STATUS_LABELS,
  BOARD_TYPE_LABELS,
  type SubmissionBoardRow,
} from "@/modules/camp-management/types/submission-boards"
import { cn } from "@/lib/utils"

export function SubmissionBoardDetailPanel({
  board,
  isFreshDraft = false,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  board: SubmissionBoardRow
  isFreshDraft?: boolean
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionBoardIssues(submissionNo, board.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Boards
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{board.name}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{board.name}</h3>
          <p className="text-sm text-muted-foreground">IBoard submitted details</p>
        </div>
        <Badge variant="outline">{ACTIVE_STATUS_LABELS[board.status]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <DetailPill label="Name" value={board.name} />
        <DetailPill label="Type" value={BOARD_TYPE_LABELS[board.type]} />
        {!isFreshDraft ? (
          <DetailPill
            label="Issues"
            value={board.issueCount.toString()}
            danger={board.issueCount > 0}
          />
        ) : null}
      </div>

      <SubmissionSubmittedImages images={board.images} />

      {board.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{board.remark}</p>
        </div>
      ) : null}

      {!isFreshDraft && board.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`board-issues-${board.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {board.issueCount} issue{board.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {!isFreshDraft ? (
        <div id={`board-issues-${board.id}`}>
          <SubmissionBlockIssuesSection
            blockName={board.name}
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
