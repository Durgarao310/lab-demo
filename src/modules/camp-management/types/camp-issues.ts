// Workflow statuses (enterprise audit workflow)
export const ISSUE_STATUSES = [
  "OPEN",
  "CONTRACTOR_ACTION_REQUIRED",
  "PMC_VERIFICATION_PENDING",
  "PGMC_VERIFICATION_PENDING",
  "AUTHORITY_VERIFICATION_PENDING",
  "CLOSED",
  // Legacy statuses (kept temporarily for existing mock data)
  "open",
  "in_progress",
  "resolved",
  "closed",
] as const

export type IssueStatus = (typeof ISSUE_STATUSES)[number]

export const ISSUE_PRIORITIES = ["high", "medium", "low"] as const

export type IssuePriority = (typeof ISSUE_PRIORITIES)[number]

export const ISSUE_RAISED_BY = ["PMC", "PGMC", "Contractor", "Authority"] as const

export type IssueRaisedBy = (typeof ISSUE_RAISED_BY)[number]

export type IssueActorRole =
  | "CONTRACTOR"
  | "PMC"
  | "PGMC"
  | "AUTHORITY"
  | "SUPER_ADMIN"

export type IssueVerificationStage = "PMC" | "PGMC" | "AUTHORITY"

export type IssueVerificationDecision = "APPROVED" | "REJECTED"

export type IssueHistoryEventType =
  | "ISSUE_RAISED"
  | "CONTRACTOR_RESPONDED"
  | "MARKED_READY_FOR_VERIFICATION"
  | "VERIFICATION_APPROVED"
  | "VERIFICATION_REJECTED"
  | "COMMENT_ADDED"
  | "ATTACHMENT_ADDED"
  | "STATUS_CHANGED"

export type IssueAttachmentType = "image" | "document" | "file"

export type IssueAttachment = {
  id: string
  type: IssueAttachmentType
  name: string
  /** URL or object-storage key (mocked in FE). */
  url: string
  uploadedAt: string
  uploadedByRole: IssueActorRole
}

export type IssueComment = {
  id: string
  message: string
  createdAt: string
  createdByRole: IssueActorRole
}

export type IssueHistoryEntry = {
  id: string
  type: IssueHistoryEventType
  createdAt: string
  createdByRole: IssueActorRole
  comment?: string
  stage?: IssueVerificationStage
  decision?: IssueVerificationDecision
  fromStatus?: IssueStatus
  toStatus?: IssueStatus
}

export type IssueVerificationState = {
  stage: IssueVerificationStage
  status: "WAITING" | "PENDING" | "APPROVED" | "REJECTED"
  decidedAt?: string
  decidedByRole?: IssueActorRole
  comment?: string
}

export type CampIssue = {
  id: string
  issueId: string
  campId?: string
  campName?: string
  submissionNo: string
  submissionVersion: string
  /** Human-readable section name (e.g. "Accommodation"). */
  section?: string
  /** Human-readable field label (e.g. "Workers per room"). */
  field?: string
  fieldSection: string
  description: string
  raisedBy: IssueRaisedBy
  raisedAt: string
  status: IssueStatus
  priority: IssuePriority

  // Workflow data
  verifications?: {
    pmc: IssueVerificationState
    pgmc: IssueVerificationState
    authority: IssueVerificationState
  }
  contractorRemarks?: string
  contractorResponses?: Array<{
    id: string
    message: string
    createdAt: string
    attachments?: IssueAttachment[]
    markedReady: boolean
  }>
  comments?: IssueComment[]
  attachments?: IssueAttachment[]
  history?: IssueHistoryEntry[]
}

export type CampIssuesFilters = {
  status: IssueStatus | "all"
  raisedBy: IssueRaisedBy | "all"
  priority: IssuePriority | "all"
  search: string
}

export type CampIssuesData = {
  issues: CampIssue[]
}
