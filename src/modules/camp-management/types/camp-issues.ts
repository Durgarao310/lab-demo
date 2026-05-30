export const ISSUE_STATUSES = [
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

export type CampIssue = {
  id: string
  issueId: string
  submissionNo: string
  submissionVersion: string
  fieldSection: string
  description: string
  raisedBy: IssueRaisedBy
  raisedAt: string
  status: IssueStatus
  priority: IssuePriority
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
