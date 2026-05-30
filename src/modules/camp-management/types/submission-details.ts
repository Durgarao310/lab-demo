import type { ApprovalFlowStep, CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

export type SubmissionFormField = {
  label: string
  value: string
  compliance?: "compliant" | "non_compliant" | "na"
}

export type SubmissionFormSection = {
  id: string
  title: string
  fields: SubmissionFormField[]
}

export type SubmissionAttachment = {
  id: string
  name: string
  category: "document" | "photo" | "report"
  fileType: string
  sizeLabel: string
  uploadedBy: string
  uploadedAt: string
}

export type SubmissionHistoryEntry = {
  id: string
  action: string
  actor: string
  actorRole: string
  timestamp: string
  details: string
}

export type SubmissionDetailsViewModel = {
  submission: CampSubmission
  campName: string
  campCode: string
  projectName: string
  contractorName: string
  reviewNotes: string
  complianceScore: number
  sections: SubmissionFormSection[]
  relatedIssues: CampIssue[]
  approvalFlow: ApprovalFlowStep[]
  attachments: SubmissionAttachment[]
  history: SubmissionHistoryEntry[]
}

export const SUBMISSION_DETAILS_TAB_IDS = {
  overview: "overview",
  formData: "form_data",
  issues: "issues",
  approval: "approval",
  attachments: "attachments",
  history: "history",
} as const

export type SubmissionDetailsTabId =
  (typeof SUBMISSION_DETAILS_TAB_IDS)[keyof typeof SUBMISSION_DETAILS_TAB_IDS]

export const SUBMISSION_DETAILS_TABS: Array<{
  id: SubmissionDetailsTabId
  label: string
}> = [
  { id: SUBMISSION_DETAILS_TAB_IDS.overview, label: "Overview" },
  { id: SUBMISSION_DETAILS_TAB_IDS.formData, label: "Form Data" },
  { id: SUBMISSION_DETAILS_TAB_IDS.issues, label: "Issues" },
  { id: SUBMISSION_DETAILS_TAB_IDS.approval, label: "Approval Flow" },
  { id: SUBMISSION_DETAILS_TAB_IDS.attachments, label: "Attachments" },
  { id: SUBMISSION_DETAILS_TAB_IDS.history, label: "History" },
]
