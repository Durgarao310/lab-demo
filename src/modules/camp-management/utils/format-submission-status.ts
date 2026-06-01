import type { SubmissionStatus } from "@/modules/camp-management/types/camp-submissions"

const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
  under_review: "Under Review",
  approved: "Approved",
  rejected: "Rejected",
  draft: "Draft",
}

export function formatSubmissionStatus(status: SubmissionStatus): string {
  return SUBMISSION_STATUS_LABELS[status]
}

export function getSubmissionStatusBadgeVariant(
  status: SubmissionStatus,
): "default" | "secondary" | "destructive" | "outline" {
  if (status === "approved") {
    return "default"
  }

  if (status === "under_review") {
    return "secondary"
  }

  if (status === "rejected") {
    return "destructive"
  }

  return "outline"
}

export function getSubmissionStatusBadgeClassName(
  status: SubmissionStatus,
): string | undefined {
  switch (status) {
    case "under_review":
      return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
    case "approved":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
    case "rejected":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
    case "draft":
      return "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400"
    default:
      return undefined
  }
}
