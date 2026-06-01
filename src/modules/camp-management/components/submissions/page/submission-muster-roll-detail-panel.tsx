import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionMusterRollEntries } from "@/modules/camp-management/data/mock-submission-muster-roll-data"
import { getSubmissionMusterRollIssues } from "@/modules/camp-management/data/mock-submission-muster-roll-issues-data"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  MUSTER_SHIFT_LABELS,
  type SubmissionMusterRollRow,
} from "@/modules/camp-management/types/submission-muster-roll"
import { cn } from "@/lib/utils"

const MUSTER_ROLL_SECTION_GROUP = "Muster Roll"

export function SubmissionMusterRollDetailPanel({
  isFreshDraft = false,
  musterRoll,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  isFreshDraft?: boolean
  musterRoll: SubmissionMusterRollRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const issues = getSubmissionMusterRollIssues(submissionNo, musterRoll.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = musterRoll.code

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, MUSTER_ROLL_SECTION_GROUP, recordName, label, reviewerHandlers)}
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

  const entries = getSubmissionMusterRollEntries(submissionNo, musterRoll.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button type="button" className="hover:text-foreground" onClick={onBack}>
          Muster Roll
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">{musterRoll.code}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{musterRoll.code}</h3>
          <p className="text-sm text-muted-foreground">
            IMusterRoll submitted details
          </p>
        </div>
        <Badge variant="outline">{MUSTER_SHIFT_LABELS[musterRoll.shift]}</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Code", musterRoll.code)}
        {field("Date", musterRoll.dateLabel)}
        {field("Shift", MUSTER_SHIFT_LABELS[musterRoll.shift])}
        {field("Present", musterRoll.presentCount.toString())}
        {field("Absent", musterRoll.absentCount.toString())}
        {isFreshDraft ? null : field("Issues", musterRoll.issueCount.toString(), { danger: musterRoll.issueCount > 0 })}
      </div>

      <SubmissionSubmittedImages images={musterRoll.images} />

      {musterRoll.remark ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">Remark</p>
          <p className="mt-1 text-sm">{musterRoll.remark}</p>
        </div>
      ) : null}

      {isFreshDraft ? null : (
        <section className="space-y-2">
          <h4 className="text-sm font-semibold">Entries</h4>
          <div className="overflow-hidden rounded-xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member Name</TableHead>
                  <TableHead>Present</TableHead>
                  <TableHead>Remark</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {entries.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={3}
                      className="h-24 text-center text-muted-foreground"
                    >
                      No entries submitted.
                    </TableCell>
                  </TableRow>
                ) : (
                  entries.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">
                        {entry.memberName}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            entry.present
                              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border-red-200 bg-red-50 text-red-700"
                          }
                        >
                          {entry.present ? "Present" : "Absent"}
                        </Badge>
                      </TableCell>
                      <TableCell>{entry.remark ?? "—"}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </section>
      )}

      {!isFreshDraft && musterRoll.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`muster-issues-${musterRoll.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {musterRoll.issueCount} issue
          {musterRoll.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      {isFreshDraft ? null : (
        <div id={`muster-issues-${musterRoll.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Muster Roll ${musterRoll.code}`}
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
