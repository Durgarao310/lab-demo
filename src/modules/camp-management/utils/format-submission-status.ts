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
  if (status === "under_review") {
    return "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300"
  }

  if (status === "approved") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
  }

  return undefined
}
