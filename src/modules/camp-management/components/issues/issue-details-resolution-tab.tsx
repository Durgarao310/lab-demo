import { Badge } from "@/components/ui/badge"
import { formatDisplayDate, formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import {
  IssueDetailsInfoGrid,
  IssueDetailsSection,
} from "@/modules/camp-management/components/issues/issue-details-sections"
import type { IssueDetailsViewModel } from "@/modules/camp-management/types/issue-details"
import type { IssueComment } from "@/modules/camp-management/types/issue-details-tabs"
import { cn } from "@/lib/utils"

export type IssueDetailsResolutionTabProps = {
  details: IssueDetailsViewModel
}

const COMMENT_ROLE_STYLES: Record<IssueComment["type"], string> = {
  contractor:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300",
  pmc: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300",
  pgmc: "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300",
  authority:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
  system:
    "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-300",
}

export function IssueDetailsResolutionTab({
  details,
}: IssueDetailsResolutionTabProps) {
  const resolution = details.resolutionDetails

  return (
    <div className="space-y-6">
      <IssueDetailsSection title="Resolution Summary">
        <IssueDetailsInfoGrid
          fullWidthLabels={[
            "Proposed Action",
            "Contractor Response",
            "PMC Review Comment",
            "PGMC Comment",
          ]}
          items={[
            {
              label: "Resolution Status",
              value: (
                <Badge variant="secondary">{resolution.resolutionStatus}</Badge>
              ),
            },
            {
              label: "Target Completion Date",
              value:
                resolution.targetCompletionDate === "—"
                  ? "—"
                  : formatDisplayDate(resolution.targetCompletionDate),
            },
            { label: "Proposed Action", value: resolution.proposedAction },
            {
              label: "Contractor Response",
              value: resolution.contractorResponse,
            },
            {
              label: "PMC Review Comment",
              value: resolution.pmcReviewComment,
            },
            { label: "PGMC Comment", value: resolution.pgmcComment },
          ]}
        />
      </IssueDetailsSection>

      <IssueDetailsSection title="Comments & Discussion">
        <div className="space-y-4">
          {resolution.comments.map((comment) => (
            <article
              key={comment.id}
              className="rounded-xl border bg-muted/10 p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold">{comment.authorName}</p>
                <Badge
                  variant="outline"
                  className={cn(COMMENT_ROLE_STYLES[comment.type])}
                >
                  {comment.authorRole}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {formatDisplayDateTime(comment.timestamp)}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground">
                {comment.message}
              </p>
            </article>
          ))}
        </div>
      </IssueDetailsSection>
    </div>
  )
}
