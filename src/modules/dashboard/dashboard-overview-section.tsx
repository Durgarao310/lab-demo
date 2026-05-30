import { memo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { DashboardStatItem } from "@/modules/dashboard/dashboard-overview-stats"

export type DashboardStatCardProps = {
  item: DashboardStatItem
  accentClassName?: string
}

export const DashboardStatCard = memo(function DashboardStatCard({
  item,
  accentClassName,
}: DashboardStatCardProps) {
  return (
    <Card className="min-w-0 py-0 shadow-none">
      <CardContent className="px-3 py-2.5">
        <p className="truncate text-xs text-muted-foreground">{item.label}</p>
        <p
          className={cn(
            "mt-1 text-xl font-semibold tracking-tight tabular-nums",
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
}

export const DashboardOverviewSection = memo(function DashboardOverviewSection({
  title,
  items,
  getAccentClassName,
}: DashboardOverviewSectionProps) {
  return (
    <section className="space-y-2">
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </h3>
      <div className="grid grid-cols-4 gap-2">
        {items.map((item) => (
          <DashboardStatCard
            key={item.id}
            item={item}
            accentClassName={getAccentClassName?.(item)}
          />
        ))}
      </div>
    </section>
  )
})
