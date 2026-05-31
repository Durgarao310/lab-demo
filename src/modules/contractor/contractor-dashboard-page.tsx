import { ContractorDashboardOverview } from "@/modules/contractor/components/contractor-dashboard-overview"

export function ContractorDashboardPage() {
  return (
    <div className="min-w-0 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold tracking-tight">Dashboard</h2>
        <p className="text-sm text-muted-foreground">
          Dashboard overview of your account.
        </p>
      </div>

      <ContractorDashboardOverview />
    </div>
  )
}
