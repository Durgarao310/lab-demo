import { memo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { DashboardStatItem } from "@/modules/dashboard/dashboard-overview-stats"

export type DashboardStatCardProps = {
  item: DashboardStatItem
  accentClassName?: string
  size?: "default" | "sm"
}

export const DashboardStatCard = memo(function DashboardStatCard({
  item,
  accentClassName,
  size = "default",
}: DashboardStatCardProps) {
  const isSmall = size === "sm"

  return (
    <Card className="min-w-0 py-0 shadow-none">
      <CardContent
        className={cn(isSmall ? "px-2 py-1.5" : "px-3 py-2.5")}
      >
        <p
          className={cn(
            "truncate text-muted-foreground",
            isSmall ? "text-[11px] leading-tight" : "text-xs",
          )}
        >
          {item.label}
        </p>
        <p
          className={cn(
            "font-semibold tracking-tight tabular-nums",
            isSmall ? "mt-0.5 text-base" : "mt-1 text-xl",
            accentClassName,
          )}
        >
          {item.value.toLocaleString()}
        </p>
      </CardContent>
    </Card>
  )
})

export type DashboardOverviewSectionProps = {
  title: string
  items: DashboardStatItem[]
  getAccentClassName?: (item: DashboardStatItem) => string | undefined
  gridClassName?: string
  size?: "default" | "sm"
}

export const DashboardOverviewSection = memo(function DashboardOverviewSection({
  title,
  items,
  getAccentClassName,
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
          <DashboardStatCard
            key={item.id}
            item={item}
            size={size}
            accentClassName={getAccentClassName?.(item)}
          />
        ))}
      </div>
    </section>
  )
})
