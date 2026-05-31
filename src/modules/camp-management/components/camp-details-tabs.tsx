import { useMemo, useState } from "react"
import { useNavigate } from "react-router"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  CAMP_DETAILS_TAB_IDS,
  type CampDetailsTabId,
} from "@/modules/camp-management/camp-details-tabs.config"
import { CampDetailsOverview } from "@/modules/camp-management/components/camp-details-overview"
import { CampDetailsActivityTab } from "@/modules/camp-management/components/activity/camp-details-activity-tab"
import { CampDetailsIssuesTab } from "@/modules/camp-management/components/issues/camp-details-issues-tab"
import { CampDetailsSubmissionsTab } from "@/modules/camp-management/components/submissions/camp-details-submissions-tab"
import { getMockCampSubmissionsData } from "@/modules/camp-management/data/mock-camp-submissions-data"
import { submissionDetailsPath } from "@/modules/camp-management/routes"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsTabsProps = {
  details: CampDetailsViewModel
}

export function CampDetailsTabs({ details }: CampDetailsTabsProps) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<CampDetailsTabId>(
    CAMP_DETAILS_TAB_IDS.overview,
  )

  const submissions = useMemo(
    () =>
      getMockCampSubmissionsData(details.camp.id, details.contractor.name)
        .submissions,
    [details.camp.id, details.contractor.name],
  )

  const openSubmissionByNo = (submissionNo: string) => {
    const submission = submissions.find(
      (item) => item.submissionNo === submissionNo,
    )

    if (!submission) {
      return
    }

    navigate(submissionDetailsPath(details.camp.id, submission.id))
  }

  const tabs = useMemo(
    () => [
      { id: CAMP_DETAILS_TAB_IDS.overview, label: "Overview" },
      {
        id: CAMP_DETAILS_TAB_IDS.submissions,
        label: `Submissions (${details.summary.totalSubmissions})`,
      },
      {
        id: CAMP_DETAILS_TAB_IDS.issues,
        label: `Issues (${details.summary.openIssues})`,
      },
      {
        id: CAMP_DETAILS_TAB_IDS.activity,
        label: "Activity Timeline",
      },
    ],
    [details.summary.openIssues, details.summary.totalSubmissions],
  )

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as CampDetailsTabId)}
      className="gap-4"
    >
      <TabsList variant="line" className="h-auto w-full justify-start gap-1 overflow-x-auto">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.id} value={tab.id} className="px-3 py-2">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.overview}>
        <CampDetailsOverview details={details} />
      </TabsContent>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.submissions}>
        <CampDetailsSubmissionsTab
          details={details}
          onViewIssues={() => setActiveTab(CAMP_DETAILS_TAB_IDS.issues)}
        />
      </TabsContent>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.issues}>
        <CampDetailsIssuesTab
          details={details}
          onViewSubmission={openSubmissionByNo}
        />
      </TabsContent>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.activity}>
        <CampDetailsActivityTab details={details} />
      </TabsContent>
    </Tabs>
  )
}
