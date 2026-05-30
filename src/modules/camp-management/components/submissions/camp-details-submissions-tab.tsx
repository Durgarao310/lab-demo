import { PlusIcon } from "lucide-react"
import { useMemo } from "react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { getMockCampSubmissionsData } from "@/modules/camp-management/data/mock-camp-submissions-data"
import { SubmissionsIssuesSummaryCard } from "@/modules/camp-management/components/submissions/submissions-issues-summary-card"
import { SubmissionsTable } from "@/modules/camp-management/components/submissions/submissions-table"
import { submissionDetailsPath } from "@/modules/camp-management/routes"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsSubmissionsTabProps = {
  details: CampDetailsViewModel
  onViewIssues?: () => void
}

export function CampDetailsSubmissionsTab({
  details,
  onViewIssues,
}: CampDetailsSubmissionsTabProps) {
  const navigate = useNavigate()

  const submissionsData = useMemo(
    () =>
      getMockCampSubmissionsData(details.camp.id, details.contractor.name),
    [details.camp.id, details.contractor.name],
  )

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0 space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight">
                Submissions
              </h2>
              <p className="text-sm text-muted-foreground">
                List of all submissions for this camp.
              </p>
            </div>

            <Button
              type="button"
              onClick={() =>
                console.info("Create submission for camp", details.camp.id)
              }
            >
              <PlusIcon />
              New Submission
            </Button>
          </div>

          <SubmissionsTable
            submissions={submissionsData.submissions}
            onViewSubmission={(submission) => {
              navigate(
                submissionDetailsPath(details.camp.id, submission.id),
              )
            }}
          />
        </section>

        <aside className="space-y-6">
          <SubmissionsIssuesSummaryCard
            breakdown={submissionsData.issueBreakdown}
            onViewAllIssues={onViewIssues}
          />
        </aside>
      </div>
    </div>
  )
}
