import { useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { CONTRACTOR_NAME_BY_ID } from "@/modules/camp/data/organizations"
import { getMockCampSubmissionsData, CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS } from "@/modules/camp-management/data/mock-camp-submissions-data"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ContractorCampCard } from "@/modules/contractor/components/contractor-camp-card"
import { ContractorDashboardStatsGrid } from "@/modules/contractor/components/contractor-dashboard-stats-grid"
import { ContractorIssuesView } from "@/modules/contractor/components/contractor-issues-view"
import { ContractorWorkQueueView } from "@/modules/contractor/components/contractor-work-queue-view"
import { createFreshContractorSubmission } from "@/modules/contractor/data/fresh-contractor-submissions"
import {
  getAssignedContractorCamps,
  getContractorWorkQueue,
  getContractorWorkQueueSummary,
} from "@/modules/contractor/data/mock-contractor-work-queue"
import { contractorSubmissionDetailsPath } from "@/modules/contractor/routes"

export function ContractorDashboardOverview() {
  const navigate = useNavigate()
  const summary = getContractorWorkQueueSummary(getContractorWorkQueue())
  const assignedCamps = getAssignedContractorCamps()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedCampId, setSelectedCampId] = useState("")

  const selectedCamp = useMemo(
    () => assignedCamps.find((camp) => camp.id === selectedCampId),
    [assignedCamps, selectedCampId],
  )

  function handleOpenNewSubmissionDialog() {
    setSelectedCampId("")
    setDialogOpen(true)
  }

  function handleCreateSubmission() {
    if (!selectedCamp) {
      return
    }

    const contractorName =
      CONTRACTOR_NAME_BY_ID[selectedCamp.contractor] ?? selectedCamp.contractor
    const visibleSubmissions = assignedCamps.flatMap((camp) => {
      const campContractorName =
        CONTRACTOR_NAME_BY_ID[camp.contractor] ?? camp.contractor

      return getMockCampSubmissionsData(
        camp.id,
        campContractorName,
        CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
      ).submissions
    })

    const submission = createFreshContractorSubmission({
      campId: selectedCamp.id,
      contractorName,
      visibleSubmissions,
    })

    setDialogOpen(false)
    navigate(contractorSubmissionDetailsPath(selectedCamp.id, submission.id), {
      state: {
        fromCreate: true,
        submissionNo: submission.submissionNo,
        isNewDraft: true,
      },
    })
  }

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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-0.5">
            <h3 className="text-base font-semibold tracking-tight">
              Active submissions
            </h3>
            <p className="text-sm text-muted-foreground">
              {summary.pendingSubmit} to submit, {summary.needsResubmit} to
              resubmit, {summary.openIssues} with issues to resolve.
            </p>
          </div>

          <Button
            type="button"
            size="sm"
            className="sm:self-center"
            disabled={assignedCamps.length === 0}
            onClick={handleOpenNewSubmissionDialog}
          >
            New submission
          </Button>
        </div>

        <ContractorWorkQueueView />
      </section>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select camp</DialogTitle>
          </DialogHeader>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              Choose the camp for this new submission draft.
            </p>
            <Select value={selectedCampId} onValueChange={setSelectedCampId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose a camp" />
              </SelectTrigger>
              <SelectContent>
                {assignedCamps.map((camp) => (
                  <SelectItem key={camp.id} value={camp.id}>
                    {camp.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter showCloseButton>
            <Button
              type="button"
              onClick={handleCreateSubmission}
              disabled={!selectedCampId}
            >
              Create draft
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
