import type { Camp, CampStatus } from "@/types/camp"

export type DashboardStatItem = {
  id: string
  label: string
  value: number
}

export type CampOverviewStats = {
  totalCamps: number
  activeCamps: number
  inactiveCamps: number
  underConstructionCamps: number
}

export type IssueOverviewStats = {
  openIssues: number
  inProgressIssues: number
  resolvedIssues: number
  criticalIssues: number
}

export type ComplianceOverviewStats = {
  pendingSubmissions: number
  pendingReviews: number
  rejectedSubmissions: number
  approvedCamps: number
}

export type DashboardOverviewStats = {
  campOverview: CampOverviewStats
  issueOverview: IssueOverviewStats
  complianceOverview: ComplianceOverviewStats
}

export function computeCampOverviewStats(camps: Camp[]): CampOverviewStats {
  const countByStatus = camps.reduce<Record<CampStatus, number>>(
    (counts, camp) => {
      const status = camp.status ?? "inactive"
      counts[status] += 1
      return counts
    },
    {
      active: 0,
      inactive: 0,
      under_construction: 0,
    },
  )

  return {
    totalCamps: camps.length,
    activeCamps: countByStatus.active,
    inactiveCamps: countByStatus.inactive,
    underConstructionCamps: countByStatus.under_construction,
  }
}

/** Mock operational stats until issue/compliance APIs are wired. */
export function getMockIssueOverviewStats(): IssueOverviewStats {
  return {
    openIssues: 24,
    inProgressIssues: 11,
    resolvedIssues: 86,
    criticalIssues: 5,
  }
}

/** Mock compliance stats; approved camps derived from authorised camps when possible. */
export function getComplianceOverviewStats(camps: Camp[]): ComplianceOverviewStats {
  return {
    pendingSubmissions: 18,
    pendingReviews: 9,
    rejectedSubmissions: 4,
    approvedCamps: camps.filter((camp) => camp.isAuthorised).length,
  }
}

export function buildDashboardOverviewStats(camps: Camp[]): DashboardOverviewStats {
  return {
    campOverview: computeCampOverviewStats(camps),
    issueOverview: getMockIssueOverviewStats(),
    complianceOverview: getComplianceOverviewStats(camps),
  }
}

export function toCampOverviewItems(stats: CampOverviewStats): DashboardStatItem[] {
  return [
    { id: "total-camps", label: "Total Camps", value: stats.totalCamps },
    { id: "active-camps", label: "Active Camps", value: stats.activeCamps },
    { id: "inactive-camps", label: "Inactive Camps", value: stats.inactiveCamps },
    {
      id: "under-construction-camps",
      label: "Under Construction Camps",
      value: stats.underConstructionCamps,
    },
  ]
}

export function toIssueOverviewItems(stats: IssueOverviewStats): DashboardStatItem[] {
  return [
    { id: "open-issues", label: "Open Issues", value: stats.openIssues },
    {
      id: "in-progress-issues",
      label: "In Progress Issues",
      value: stats.inProgressIssues,
    },
    { id: "resolved-issues", label: "Resolved Issues", value: stats.resolvedIssues },
    { id: "critical-issues", label: "Critical Issues", value: stats.criticalIssues },
  ]
}

export function toComplianceOverviewItems(
  stats: ComplianceOverviewStats,
): DashboardStatItem[] {
  return [
    {
      id: "pending-submissions",
      label: "Pending Submissions",
      value: stats.pendingSubmissions,
    },
    {
      id: "pending-reviews",
      label: "Pending Reviews",
      value: stats.pendingReviews,
    },
    {
      id: "rejected-submissions",
      label: "Rejected Submissions",
      value: stats.rejectedSubmissions,
    },
    { id: "approved-camps", label: "Approved Camps", value: stats.approvedCamps },
  ]
}
