import { useState } from "react"
import { mockCamps } from "@/modules/camp/data/mock-camps"
import { DashboardOverview } from "@/modules/dashboard/dashboard-overview"
import type { Camp } from "@/types/camp"

export function DashboardPage() {
  const [camps] = useState<Camp[]>(mockCamps)

  return (
    <div className="min-w-0 space-y-8">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">Dashboard</h2>
        <p className="text-sm text-muted-foreground">
          Operational overview across camps, issues, and compliance.
        </p>
      </div>

      <DashboardOverview camps={camps} />
    </div>
  )
}
