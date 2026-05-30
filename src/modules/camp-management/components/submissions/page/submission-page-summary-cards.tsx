import {
  AlertTriangleIcon,
  CalendarIcon,
  CheckCircle2Icon,
  FileTextIcon,
  GitBranchIcon,
  UserIcon,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { SubmissionPageViewModel } from "@/modules/camp-management/types/submission-page"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import {
  formatSubmissionStatus,
} from "@/modules/camp-management/utils/format-submission-status"
import { cn } from "@/lib/utils"

export type SubmissionPageSummaryCardsProps = {
  data: SubmissionPageViewModel
}

export function SubmissionPageSummaryCards({
  data,
}: SubmissionPageSummaryCardsProps) {
  const statusLabel =
    data.submission.status === "under_review"
      ? "In Progress"
      : formatSubmissionStatus(data.submission.status)

  const cards = [
    {
      id: "submitted-by",
      label: "Submitted By",
      value: data.submission.submittedByRole,
      subValue: data.contractorName,
      icon: UserIcon,
      iconClassName: "bg-blue-500/10 text-blue-600",
      valueClassName: undefined,
    },
    {
      id: "submitted-on",
      label: "Submitted On",
      value: formatDisplayDateTime(data.submission.submittedAt),
      icon: CalendarIcon,
      iconClassName: "bg-violet-500/10 text-violet-600",
      valueClassName: undefined,
    },
    {
      id: "version",
      label: "Version",
      value: data.submission.version.replace("V", ""),
      icon: FileTextIcon,
      iconClassName: "bg-slate-500/10 text-slate-600",
      valueClassName: undefined,
    },
    {
      id: "status",
      label: "Status",
      value: statusLabel,
      icon: CheckCircle2Icon,
      iconClassName: "bg-orange-500/10 text-orange-600",
      valueClassName: "text-orange-600",
    },
    {
      id: "issues",
      label: "Total Issues",
      value: data.submission.issueCount.toString(),
      icon: AlertTriangleIcon,
      iconClassName: "bg-red-500/10 text-red-600",
      valueClassName: "text-red-600",
    },
    {
      id: "approval",
      label: "Approval Flow",
      value: (
        <span className="inline-flex items-center gap-1.5">
          <GitBranchIcon className="size-3.5 text-emerald-600" />
          {data.approvalCompletedSteps} of {data.approvalTotalSteps} Completed
        </span>
      ),
      icon: GitBranchIcon,
      iconClassName: "bg-emerald-500/10 text-emerald-600",
      valueClassName: undefined,
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card) => {
        const Icon = card.icon

        return (
          <Card key={card.id} className="py-0 shadow-sm">
            <CardContent className="space-y-3 px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-muted-foreground">{card.label}</p>
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      card.valueClassName,
                    )}
                  >
                    {card.value}
                  </p>
                  {"subValue" in card && card.subValue ? (
                    <p className="truncate text-xs text-muted-foreground">
                      {card.subValue}
                    </p>
                  ) : null}
                </div>
                <div
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg",
                    card.iconClassName,
                  )}
                >
                  <Icon className="size-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </section>
  )
}
