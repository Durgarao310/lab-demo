import type {
  CampIssue,
  IssuePriority,
  IssueRaisedBy,
  IssueStatus,
} from "@/modules/camp-management/types/camp-issues"

export type IssueStatusStepStatus = "completed" | "current" | "pending"

export type IssueStatusStep = {
  id: string
  title: string
  description: string
  status: IssueStatusStepStatus
  tone?: "danger" | "warning" | "info" | "neutral"
}

export type IssueSubmittedDataRow = {
  label: string
  value: string
}

import type {
  IssueAttachment,
  IssueFieldInformationDetails,
  IssueHistoryEntry,
  IssueResolutionDetails,
} from "@/modules/camp-management/types/issue-details-tabs"

export type IssueDetailsViewModel = {
  issue: CampIssue
  category: string
  issueType: string
  severity: IssuePriority
  locationBlock: string
  roomItem: string
  expectedStandard: string
  actualObserved: string
  referenceClause: string
  statusSteps: IssueStatusStep[]
  fieldInfo: {
    section: string
    field: string
    submittedValue: string
    requiredStandard: string
    complianceLabel: string
    isCompliant: boolean
  }
  fieldInformationDetails: IssueFieldInformationDetails
  resolutionDetails: IssueResolutionDetails
  attachments: IssueAttachment[]
  history: IssueHistoryEntry[]
  submittedDataPreview: IssueSubmittedDataRow[]
  summaryAlert: string
  imageUrl?: string
  raisedByLabel: IssueRaisedBy
  status: IssueStatus
  priority: IssuePriority
}

export const ISSUE_DETAILS_TAB_IDS = {
  information: "information",
  fieldInformation: "field_information",
  resolution: "resolution",
  attachments: "attachments",
  history: "history",
} as const

export type IssueDetailsTabId =
  (typeof ISSUE_DETAILS_TAB_IDS)[keyof typeof ISSUE_DETAILS_TAB_IDS]

export const ISSUE_DETAILS_TABS: Array<{
  id: IssueDetailsTabId
  label: string
}> = [
  { id: ISSUE_DETAILS_TAB_IDS.information, label: "Issue Information" },
  { id: ISSUE_DETAILS_TAB_IDS.fieldInformation, label: "Field Information" },
  {
    id: ISSUE_DETAILS_TAB_IDS.resolution,
    label: "Resolution & Comments",
  },
  { id: ISSUE_DETAILS_TAB_IDS.attachments, label: "Attachments" },
  { id: ISSUE_DETAILS_TAB_IDS.history, label: "History" },
]
