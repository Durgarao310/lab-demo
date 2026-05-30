import { memo, useMemo } from "react"
import type { Camp } from "@/types/camp"
import { DashboardOverviewSection } from "@/modules/dashboard/dashboard-overview-section"
import {
  buildDashboardOverviewStats,
  toCampOverviewItems,
  toComplianceOverviewItems,
  toIssueOverviewItems,
} from "@/modules/dashboard/dashboard-overview-stats"

export type DashboardOverviewProps = {
  camps: Camp[]
}

export const DashboardOverview = memo(function DashboardOverview({
  camps,
}: DashboardOverviewProps) {
  const stats = useMemo(() => buildDashboardOverviewStats(camps), [camps])

  return (
    <div className="space-y-4">
      <DashboardOverviewSection
        title="Camp Overview"
        items={toCampOverviewItems(stats.campOverview)}
      />

      <DashboardOverviewSection
        title="Issue Overview"
        items={toIssueOverviewItems(stats.issueOverview)}
        getAccentClassName={(item) =>
          item.id === "critical-issues" ? "text-destructive" : undefined
        }
      />

      <DashboardOverviewSection
        title="Compliance Overview"
        items={toComplianceOverviewItems(stats.complianceOverview)}
      />
    </div>
  )
})
