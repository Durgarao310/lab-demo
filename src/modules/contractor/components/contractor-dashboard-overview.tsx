import {
  getContractorWorkQueueSummary,
  getContractorWorkQueue,
  getAssignedContractorCamps,
} from "@/modules/contractor/data/mock-contractor-work-queue"
import { ContractorDashboardStatsGrid } from "@/modules/contractor/components/contractor-dashboard-stats-grid"
import { ContractorWorkQueueView } from "@/modules/contractor/components/contractor-work-queue-view"
import { ContractorIssuesView } from "@/modules/contractor/components/contractor-issues-view"
import { ContractorCampCard } from "@/modules/contractor/components/contractor-camp-card"

export function ContractorDashboardOverview() {
  const summary = getContractorWorkQueueSummary(getContractorWorkQueue())
  const assignedCamps = getAssignedContractorCamps()

  return (
    <div className="space-y-6">
      <ContractorDashboardStatsGrid />

      <section className="space-y-3">
        <div className="space-y-0.5">
          <h3 className="text-base font-semibold tracking-tight">My camps</h3>
          <p className="text-sm text-muted-foreground">
            Open a camp to review submissions and respond to issues.
          </p>
        </div>

        {assignedCamps.length === 0 ? (
          <p className="rounded-xl border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
            No camps assigned yet.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {assignedCamps.map((camp) => (
              <ContractorCampCard key={camp.id} camp={camp} />
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="space-y-0.5">
          <h3 className="text-base font-semibold tracking-tight">
            Active submissions
          </h3>
          <p className="text-sm text-muted-foreground">
            {summary.pendingSubmit} to submit, {summary.needsResubmit} to
            resubmit, {summary.openIssues} with issues to resolve.
          </p>
        </div>

        <ContractorWorkQueueView />
      </section>

      <section className="space-y-3">
        <div className="space-y-0.5">
          <h3 className="text-base font-semibold tracking-tight">Issues</h3>
          <p className="text-sm text-muted-foreground">
            Across your assigned camps and active submissions.
          </p>
        </div>

        <ContractorIssuesView />
      </section>
    </div>
  )
}
