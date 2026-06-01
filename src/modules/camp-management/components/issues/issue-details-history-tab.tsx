import { Badge } from "@/components/ui/badge"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import { IssueDetailsSection } from "@/modules/camp-management/components/issues/issue-details-sections"
import type { IssueDetailsViewModel } from "@/modules/camp-management/types/issue-details"
import { getIssueHistoryEventIcon } from "@/modules/camp-management/utils/issue-history-icons"
import { cn } from "@/lib/utils"

export type IssueDetailsHistoryTabProps = {
  details: IssueDetailsViewModel
}

export function IssueDetailsHistoryTab({ details }: IssueDetailsHistoryTabProps) {
  if (details.history.length === 0) {
    return (
      <IssueDetailsSection title="Issue History">
        <p className="text-sm text-muted-foreground">
          No audit trail events recorded for this issue yet.
        </p>
      </IssueDetailsSection>
    )
  }

  return (
    <IssueDetailsSection title="Issue History">
      <ol className="space-y-0">
        {details.history.map((entry, index) => {
          const isLast = index === details.history.length - 1
          const eventVisual = getIssueHistoryEventIcon(entry.action)
          const EventIcon = eventVisual.icon

          return (
            <li key={entry.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full",
                    eventVisual.className,
                  )}
                >
                  <EventIcon className="size-4" />
                </span>
                {!isLast ? (
                  <span className="my-1 w-px flex-1 bg-border" />
                ) : null}
              </div>

              <div className={`min-w-0 pb-6 ${isLast ? "pb-0" : ""}`}>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold">{entry.action}</p>
                  <Badge variant="outline">{entry.actorRole}</Badge>
                </div>
                <p className="mt-1 text-sm text-foreground">{entry.details}</p>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span>{entry.actor}</span>
                  <span>{formatDisplayDateTime(entry.timestamp)}</span>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </IssueDetailsSection>
  )
}
