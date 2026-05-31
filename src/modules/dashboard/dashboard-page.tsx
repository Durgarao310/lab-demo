import { useMemo, useState } from "react"
import { mockCamps } from "@/modules/camp/data/mock-camps"
import { DashboardOverview } from "@/modules/dashboard/dashboard-overview"
import { useAuth } from "@/hooks/use-auth"
import { formatUserRole } from "@/types/auth"
import type { Camp } from "@/types/camp"

const DASHBOARD_COPY = {
  SUPER_ADMIN: {
    description: "Operational overview across camps, issues, and compliance.",
  },
  AUTHORITY: {
    description:
      "Monitor camp core records, submission history, and pending final approvals.",
  },
  PMC: {
    description:
      "Review submitted camp compliance versions awaiting first-level verification.",
  },
  PGMC: {
    description:
      "Review PMC-verified submissions awaiting second-level verification.",
  },
} as const

export function DashboardPage() {
  const { user } = useAuth()
  const [camps] = useState<Camp[]>(mockCamps)

  const copy = useMemo(() => {
    if (!user || user.role === "CONTRACTOR") {
      return DASHBOARD_COPY.SUPER_ADMIN
    }

    return DASHBOARD_COPY[user.role]
  }, [user])

  return (
    <div className="min-w-0 space-y-8">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">
          {user ? `${formatUserRole(user.role)} dashboard` : "Dashboard"}
        </h2>
        <p className="text-sm text-muted-foreground">{copy.description}</p>
      </div>

      <DashboardOverview camps={camps} />
    </div>
  )
}
