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
): "default" | "secondary" | "outline" {
  if (status === "active") {
    return "default"
  }

  if (status === "under_construction") {
    return "secondary"
  }

  return "outline"
}
