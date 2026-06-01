import { useMemo, useState } from "react"
import { useNavigate } from "react-router"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { CampDetailsIssuesTab } from "@/modules/camp-management/components/issues/camp-details-issues-tab"
import { SubmissionsIssuesSummaryCard } from "@/modules/camp-management/components/submissions/submissions-issues-summary-card"
import { SubmissionsTable } from "@/modules/camp-management/components/submissions/submissions-table"
import {
  CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
  getMockCampSubmissionsData,
} from "@/modules/camp-management/data/mock-camp-submissions-data"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"
import { useCampRoutes } from "@/providers/camp-routes-provider"

const TAB_IDS = {
  submissions: "submissions",
  issues: "issues",
} as const

type ContractorCampTabId = (typeof TAB_IDS)[keyof typeof TAB_IDS]

export type ContractorCampDetailsTabsProps = {
  details: CampDetailsViewModel
}

export function ContractorCampDetailsTabs({
  details,
}: ContractorCampDetailsTabsProps) {
  const navigate = useNavigate()
  const { submissionDetailsPath } = useCampRoutes()
  const [activeTab, setActiveTab] = useState<ContractorCampTabId>(
    TAB_IDS.submissions,
  )

  const submissionsData = useMemo(
    () =>
      getMockCampSubmissionsData(
        details.camp.id,
        details.contractor.name,
        CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
      ),
    [details.camp.id, details.contractor.name],
  )

  const openSubmissionByNo = (submissionNo: string) => {
    const submission = submissionsData.submissions.find(
      (item) => item.submissionNo === submissionNo,
    )

    if (!submission) {
      return
    }

    navigate(submissionDetailsPath(details.camp.id, submission.id))
  }

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as ContractorCampTabId)}
      className="gap-4"
    >
      <TabsList variant="line" className="h-auto w-full justify-start gap-1 overflow-x-auto">
        <TabsTrigger value={TAB_IDS.submissions} className="px-3 py-2">
          Submissions ({details.summary.totalSubmissions})
        </TabsTrigger>
        <TabsTrigger value={TAB_IDS.issues} className="px-3 py-2">
          Issues ({details.summary.openIssues})
        </TabsTrigger>
      </TabsList>

      <TabsContent value={TAB_IDS.submissions}>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
          <section className="min-w-0 space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight">
                Requested submissions
              </h2>
              <p className="text-sm text-muted-foreground">
                Open a submission to complete compliance details and respond to
                issues.
              </p>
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

          <aside>
            <SubmissionsIssuesSummaryCard
              breakdown={submissionsData.issueBreakdown}
              onViewAllIssues={() => setActiveTab(TAB_IDS.issues)}
            />
          </aside>
        </div>
      </TabsContent>

      <TabsContent value={TAB_IDS.issues}>
        <CampDetailsIssuesTab
          details={details}
          onViewSubmission={openSubmissionByNo}
        />
      </TabsContent>
    </Tabs>
  )
}
