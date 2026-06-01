import type {
  IssuePriority,
  IssueStatus,
} from "@/modules/camp-management/types/camp-issues"

const ISSUE_STATUS_LABELS: Record<IssueStatus, string> = {
  OPEN: "Open",
  CONTRACTOR_ACTION_REQUIRED: "Contractor action required",
  PMC_VERIFICATION_PENDING: "PMC verification pending",
  PGMC_VERIFICATION_PENDING: "PGMC verification pending",
  AUTHORITY_VERIFICATION_PENDING: "Authority verification pending",
  CLOSED: "Closed",
  // Legacy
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
    case "OPEN":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
    case "CONTRACTOR_ACTION_REQUIRED":
      return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
    case "PMC_VERIFICATION_PENDING":
      return "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300"
    case "PGMC_VERIFICATION_PENDING":
      return "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-300"
    case "AUTHORITY_VERIFICATION_PENDING":
      return "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
    case "CLOSED":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
    // Legacy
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
      return "text-amber-600 dark:text-amber-400"
    case "low":
      return "text-emerald-600 dark:text-emerald-400"
  }
}

export function getIssuePriorityBadgeClassName(
  priority: IssuePriority,
): string {
  switch (priority) {
    case "high":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
    case "medium":
      return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
    case "low":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
  }
}
