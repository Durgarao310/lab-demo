import type { CampStatus } from "@/types/camp"

const CAMP_STATUS_LABELS: Record<CampStatus, string> = {
  active: "Active",
  inactive: "Inactive",
  under_construction: "Under Construction",
}

export function formatCampStatus(status?: CampStatus): string {
  if (!status) {
    return "Unknown"
  }

  return CAMP_STATUS_LABELS[status]
}

export function getCampStatusBadgeVariant(
  status?: CampStatus,
): "default" | "secondary" | "destructive" | "outline" {
  if (status === "active") {
    return "default"
  }

  if (status === "under_construction") {
    return "secondary"
  }

  return "outline"
}

export function getCampStatusBadgeClassName(
  status?: CampStatus,
): string | undefined {
  switch (status) {
    case "active":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
    case "inactive":
      return "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400"
    case "under_construction":
      return "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-300"
    default:
      return undefined
  }
}
