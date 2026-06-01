import { useMemo } from "react"
import { useNavigate } from "react-router"
import { getMockCampSubmissionsData } from "@/modules/camp-management/data/mock-camp-submissions-data"
import { SubmissionsTable } from "@/modules/camp-management/components/submissions/submissions-table"
import { submissionDetailsPath } from "@/modules/camp-management/routes"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsSubmissionsTabProps = {
  details: CampDetailsViewModel
}

export function CampDetailsSubmissionsTab({
  details,
}: CampDetailsSubmissionsTabProps) {
  const navigate = useNavigate()

  const submissionsData = useMemo(
    () =>
      getMockCampSubmissionsData(details.camp.id, details.contractor.name),
    [details.camp.id, details.contractor.name],
  )

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">Submissions</h2>
        <p className="text-sm text-muted-foreground">
          List of submitted versions for this camp. Draft submissions are visible
          to contractors only.
        </p>
      </div>

      <SubmissionsTable
        submissions={submissionsData.submissions}
        onViewSubmission={(submission) => {
          navigate(submissionDetailsPath(details.camp.id, submission.id))
        }}
      />
    </section>
  )
}
