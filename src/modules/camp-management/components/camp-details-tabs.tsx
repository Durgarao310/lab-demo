import { useMemo, useState } from "react"
import {
  ActivityIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  type LucideIcon,
} from "lucide-react"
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
import { CampDetailsSubmissionsTab } from "@/modules/camp-management/components/submissions/camp-details-submissions-tab"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsTabsProps = {
  details: CampDetailsViewModel
}

const TAB_ICONS: Record<CampDetailsTabId, LucideIcon> = {
  overview: LayoutDashboardIcon,
  submissions: FileTextIcon,
  issues: ActivityIcon,
  activity: ActivityIcon,
}

export function CampDetailsTabs({ details }: CampDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<CampDetailsTabId>(
    CAMP_DETAILS_TAB_IDS.overview,
  )

  const tabs = useMemo(
    () => [
      { id: CAMP_DETAILS_TAB_IDS.overview, label: "Overview" },
      {
        id: CAMP_DETAILS_TAB_IDS.submissions,
        label: `Submissions (${details.summary.totalSubmissions})`,
      },
      {
        id: CAMP_DETAILS_TAB_IDS.activity,
        label: "Activity Timeline",
      },
    ],
    [details.summary.totalSubmissions],
  )

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as CampDetailsTabId)}
      className="gap-4"
    >
      <TabsList variant="line" className="h-auto w-full justify-start gap-1 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id]

          return (
            <TabsTrigger key={tab.id} value={tab.id} className="gap-1.5 px-3 py-2">
              <Icon className="size-4 shrink-0" />
              {tab.label}
            </TabsTrigger>
          )
        })}
      </TabsList>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.overview}>
        <CampDetailsOverview details={details} />
      </TabsContent>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.submissions}>
        <CampDetailsSubmissionsTab details={details} />
      </TabsContent>

      <TabsContent value={CAMP_DETAILS_TAB_IDS.activity}>
        <CampDetailsActivityTab details={details} />
      </TabsContent>
    </Tabs>
  )
}
