import { useMemo } from "react"
import {
  buildContractorDashboardOverviewStats,
  toContractorDashboardStatRows,
} from "@/modules/contractor/data/contractor-dashboard-stats"
import type { DashboardStatItem } from "@/modules/dashboard/dashboard-overview-stats"
import { DashboardStatCard } from "@/modules/dashboard/dashboard-overview-section"

function getAccentClassName(item: DashboardStatItem) {
  return item.id === "critical-issues" ? "text-destructive" : undefined
}

export function ContractorDashboardStatsGrid() {
  const [primaryRow, secondaryRow] = useMemo(() => {
    const stats = buildContractorDashboardOverviewStats()
    return toContractorDashboardStatRows(stats)
  }, [])

  return (
    <div className="space-y-2">
      <StatRow
        items={primaryRow}
        className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7"
      />
      <StatRow
        items={secondaryRow}
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6"
      />
    </div>
  )
}

function StatRow({
  items,
  className,
}: {
  items: DashboardStatItem[]
  className: string
}) {
  return (
    <div className={className}>
      {items.map((item) => (
        <DashboardStatCard
          key={item.id}
          item={item}
          accentClassName={getAccentClassName(item)}
        />
      ))}
    </div>
  )
}
