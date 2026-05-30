export const SUBMISSION_STATUSES = [
  "under_review",
  "approved",
  "rejected",
  "draft",
] as const

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number]

export type CampSubmission = {
  id: string
  submissionNo: string
  version: string
  submittedByName: string
  submittedByRole: string
  submittedAt: string
  status: SubmissionStatus
  issueCount: number
}

export type SubmissionIssueBreakdown = {
  open: number
  inProgress: number
  resolved: number
  closed: number
  total: number
}

export type ApprovalFlowStepStatus = "completed" | "current" | "pending"

export type ApprovalFlowStep = {
  id: string
  title: string
  timestampLabel?: string
  status: ApprovalFlowStepStatus
}

export type CampSubmissionsData = {
  submissions: CampSubmission[]
  issueBreakdown: SubmissionIssueBreakdown
  approvalFlow: ApprovalFlowStep[]
}
