import {
  Clock3Icon,
  FileTextIcon,
  type LucideIcon,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { CampDetailsSummary } from "@/modules/camp-management/types/camp-details"

export type CampDetailsSummaryCardsProps = {
  summary: CampDetailsSummary
  onNavigate?: (section: "submissions" | "reviews") => void
}

const SUMMARY_ITEMS: Array<{
  id: keyof CampDetailsSummary
  label: string
  linkLabel: string
  section: "submissions" | "reviews"
  icon: LucideIcon
  iconClassName: string
  valueClassName: string
}> = [
  {
    id: "totalSubmissions",
    label: "Total Submissions",
    linkLabel: "View all submissions",
    section: "submissions",
    icon: FileTextIcon,
    iconClassName: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    valueClassName: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "pendingReviews",
    label: "Pending Reviews",
    linkLabel: "View pending reviews",
    section: "reviews",
    icon: Clock3Icon,
    iconClassName: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    valueClassName: "text-violet-600 dark:text-violet-400",
  },
]

function formatMetricValue(value: number) {
  return value.toString().padStart(2, "0")
}

export function CampDetailsSummaryCards({
  summary,
  onNavigate,
}: CampDetailsSummaryCardsProps) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {SUMMARY_ITEMS.map((item) => {
        const Icon = item.icon

        return (
          <Card key={item.id} className="py-0 shadow-sm">
            <CardContent className="space-y-3 px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p
                    className={cn(
                      "text-3xl font-semibold tabular-nums",
                      item.valueClassName,
                    )}
                  >
                    {formatMetricValue(summary[item.id])}
                  </p>
                </div>
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl",
                    item.iconClassName,
                  )}
                >
                  <Icon className="size-5" />
                </div>
              </div>

              <button
                type="button"
                className="text-sm font-medium text-primary hover:underline"
                onClick={() => onNavigate?.(item.section)}
              >
                {item.linkLabel}
              </button>
            </CardContent>
          </Card>
        )
      })}
    </section>
  )
}
