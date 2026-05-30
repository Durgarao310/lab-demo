import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { getMockCampActivityData } from "@/modules/camp-management/data/mock-camp-activity-data"
import { ActivityTimeline } from "@/modules/camp-management/components/activity/activity-timeline"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"
import type { ActivityCategory } from "@/modules/camp-management/types/camp-activity"

const CATEGORY_OPTIONS: Array<{
  id: ActivityCategory
  label: string
}> = [
  { id: "all", label: "All Activities" },
  { id: "submissions", label: "Submissions" },
  { id: "issues", label: "Issues" },
  { id: "reviews_approvals", label: "Reviews & Approvals" },
  { id: "updates", label: "Updates" },
  { id: "system_events", label: "System Events" },
]

export type CampDetailsActivityTabProps = {
  details: CampDetailsViewModel
}

export function CampDetailsActivityTab({
  details,
}: CampDetailsActivityTabProps) {
  const [activeCategory, setActiveCategory] =
    useState<ActivityCategory>("all")

  const events = useMemo(
    () =>
      getMockCampActivityData(details.camp.id, details.contractor.name).events,
    [details.camp.id, details.contractor.name],
  )

  const filteredEvents = useMemo(() => {
    if (activeCategory === "all") {
      return events
    }

    return events.filter((event) => event.category === activeCategory)
  }, [activeCategory, events])

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">
          Activity Timeline
        </h2>
        <p className="text-sm text-muted-foreground">
          Track all important activities and updates for this camp.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav className="space-y-1 rounded-xl border bg-card p-2 shadow-sm">
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setActiveCategory(option.id)}
              className={cn(
                "flex w-full rounded-lg px-3 py-2 text-left text-sm transition-colors",
                activeCategory === option.id
                  ? "bg-primary/10 font-medium text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </nav>

        <ActivityTimeline events={filteredEvents} />
      </div>
    </section>
  )
}
