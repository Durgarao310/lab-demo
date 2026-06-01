import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  FileTextIcon,
  SettingsIcon,
  XCircleIcon,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import type {
  ActivityEventType,
  CampActivityEvent,
} from "@/modules/camp-management/types/camp-activity"
import { cn } from "@/lib/utils"

export type ActivityTimelineProps = {
  events: CampActivityEvent[]
}

const EVENT_ICON_MAP: Record<
  ActivityEventType,
  { icon: LucideIcon; className: string }
> = {
  submission: {
    icon: FileTextIcon,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  issue: {
    icon: AlertTriangleIcon,
    className: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  approval: {
    icon: CheckCircle2Icon,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  rejection: {
    icon: XCircleIcon,
    className: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  update: {
    icon: SettingsIcon,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  system: {
    icon: SettingsIcon,
    className: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  },
}

export function ActivityTimeline({ events }: ActivityTimelineProps) {
  if (events.length === 0) {
    return (
      <Empty className="rounded-xl border border-dashed bg-muted/10 py-10">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileTextIcon />
          </EmptyMedia>
          <EmptyTitle>No Activity Recorded</EmptyTitle>
          <EmptyDescription>
            Timeline events will appear here as submissions, issues, and approvals occur.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm md:p-6">
      <ol className="space-y-0">
        {events.map((event, index) => {
          const config = EVENT_ICON_MAP[event.type]
          const Icon = config.icon
          const isLast = index === events.length - 1

          return (
            <li key={event.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full",
                    config.className,
                  )}
                >
                  <Icon className="size-4" />
                </span>
                {!isLast ? (
                  <span className="my-1 w-px flex-1 bg-border" />
                ) : null}
              </div>

              <div className={cn("min-w-0 pb-6", isLast && "pb-0")}>
                <p className="text-sm font-medium text-foreground">
                  {event.title}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <span>{event.actor}</span>
                  <span>{formatDisplayDateTime(event.timestamp)}</span>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
