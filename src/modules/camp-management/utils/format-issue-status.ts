import type {
  IssuePriority,
  IssueStatus,
} from "@/modules/camp-management/types/camp-issues"

const ISSUE_STATUS_LABELS: Record<IssueStatus, string> = {
  open: "Open",
  in_progress: "In Progress",
  resolved: "Resolved",
  closed: "Closed",
}

const ISSUE_PRIORITY_LABELS: Record<IssuePriority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
}

export function formatIssueStatus(status: IssueStatus): string {
  return ISSUE_STATUS_LABELS[status]
}

export function formatIssuePriority(priority: IssuePriority): string {
  return ISSUE_PRIORITY_LABELS[priority]
}

export function getIssueStatusBadgeClassName(
  status: IssueStatus,
): string | undefined {
  switch (status) {
    case "open":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
    case "in_progress":
      return "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300"
    case "resolved":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
    case "closed":
      return "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-300"
  }
}

export function getIssuePriorityClassName(
  priority: IssuePriority,
): string | undefined {
  switch (priority) {
    case "high":
      return "text-red-600 dark:text-red-400"
    case "medium":
      return "text-orange-600 dark:text-orange-400"
    case "low":
      return "text-muted-foreground"
  }
}
