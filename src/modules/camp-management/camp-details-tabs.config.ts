export const CAMP_DETAILS_TAB_IDS = {
  overview: "overview",
  submissions: "submissions",
  issues: "issues",
  activity: "activity",
} as const

export type CampDetailsTabId =
  (typeof CAMP_DETAILS_TAB_IDS)[keyof typeof CAMP_DETAILS_TAB_IDS]

export const CAMP_DETAILS_TABS: Array<{
  id: CampDetailsTabId
  label: string
}> = [
  { id: CAMP_DETAILS_TAB_IDS.overview, label: "Overview" },
  { id: CAMP_DETAILS_TAB_IDS.submissions, label: "Submissions" },
  { id: CAMP_DETAILS_TAB_IDS.issues, label: "Issues" },
  { id: CAMP_DETAILS_TAB_IDS.activity, label: "Activity Timeline" },
]
