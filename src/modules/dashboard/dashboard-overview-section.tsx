import { memo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { DashboardStatItem } from "@/modules/dashboard/dashboard-overview-stats"
import { getStatVisualConfig } from "@/modules/shared/ui/stat-visual-config"

export type DashboardStatCardProps = {
  item: DashboardStatItem
  size?: "default" | "sm"
}

export const DashboardStatCard = memo(function DashboardStatCard({
  item,
  size = "default",
}: DashboardStatCardProps) {
  const isSmall = size === "sm"
  const visual = getStatVisualConfig(item.id)
  const Icon = visual.icon

  return (
    <Card className="min-w-0 py-0 shadow-sm">
      <CardContent className={cn(isSmall ? "px-2.5 py-2" : "px-3 py-3")}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p
              className={cn(
                "truncate font-medium text-muted-foreground",
                isSmall ? "text-[11px] leading-tight" : "text-xs",
              )}
            >
              {item.label}
            </p>
            <p
              className={cn(
                "font-semibold tracking-tight tabular-nums",
                isSmall ? "mt-0.5 text-base" : "mt-1 text-2xl",
                visual.valueClassName,
              )}
            >
              {item.value.toLocaleString()}
            </p>
          </div>
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-lg",
              isSmall ? "size-7" : "size-9",
              visual.iconClassName,
            )}
          >
            <Icon className={cn(isSmall ? "size-3.5" : "size-4")} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
})

export type DashboardOverviewSectionProps = {
  title: string
  items: DashboardStatItem[]
  gridClassName?: string
  size?: "default" | "sm"
}

export const DashboardOverviewSection = memo(function DashboardOverviewSection({
  title,
  items,
  gridClassName,
  size = "default",
}: DashboardOverviewSectionProps) {
  const isSmall = size === "sm"
  const resolvedGridClassName =
    gridClassName ??
    (isSmall
      ? "grid grid-cols-2 gap-1.5 sm:grid-cols-4"
      : "grid grid-cols-2 gap-2 sm:grid-cols-4")

  return (
    <section className={cn(isSmall ? "space-y-1.5" : "space-y-2")}>
      <h3
        className={cn(
          "font-semibold tracking-wide text-muted-foreground uppercase",
          isSmall ? "text-[10px]" : "text-xs",
        )}
      >
        {title}
      </h3>
      <div className={resolvedGridClassName}>
        {items.map((item) => (
          <DashboardStatCard key={item.id} item={item} size={size} />
        ))}
      </div>
    </section>
  )
})
