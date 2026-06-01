import {
  CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
  getMockCampSubmissionsData,
} from "@/modules/camp-management/data/mock-camp-submissions-data"
import { getSubmissionMusterRolls } from "@/modules/camp-management/data/mock-submission-muster-roll-data"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import { computeCampOverviewStats } from "@/modules/dashboard/dashboard-overview-stats"
import type { DashboardStatItem } from "@/modules/dashboard/dashboard-overview-stats"
import { getAssignedContractorCamps } from "@/modules/contractor/data/mock-contractor-work-queue"
import { MOCK_CONTRACTOR_ORG_ID } from "@/modules/contractor/routes"
import { getContractorIssues } from "@/modules/contractor/data/mock-contractor-issues"

export type ContractorCampsStats = {
  totalCamps: number
  activeCamps: number
  underConstructionCamps: number
}

export type ContractorSubmissionsStats = {
  activeSubmissions: number
  draftSubmissions: number
  pendingReviews: number
  rejectedSubmissions: number
}

export type ContractorIssuesStats = {
  openIssues: number
  resolvedIssues: number
  criticalIssues: number
  awaitingContractorResponse: number
}

export type ContractorWorkforceStats = {
  totalWorkers: number
  activeWorkers: number
}

export type ContractorDashboardOverviewStats = {
  camps: ContractorCampsStats
  submissions: ContractorSubmissionsStats
  issues: ContractorIssuesStats
  workforce: ContractorWorkforceStats
}

const CONTRACTOR_NAME = "L&T Construction"

function getContractorSubmissions(
  contractorId = MOCK_CONTRACTOR_ORG_ID,
): CampSubmission[] {
  return getAssignedContractorCamps(contractorId).flatMap((camp) =>
    getMockCampSubmissionsData(
      camp.id,
      CONTRACTOR_NAME,
      CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
    ).submissions,
  )
}

function computeSubmissionsStats(
  submissions: CampSubmission[],
): ContractorSubmissionsStats {
  const draftSubmissions = submissions.filter((s) => s.status === "draft").length
  const pendingReviews = submissions.filter(
    (s) => s.status === "under_review",
  ).length
  const rejectedSubmissions = submissions.filter(
    (s) => s.status === "rejected",
  ).length

  return {
    activeSubmissions: submissions.filter((s) => s.status !== "approved").length,
    draftSubmissions,
    pendingReviews,
    rejectedSubmissions,
  }
}

function computeIssuesStats(
  contractorId = MOCK_CONTRACTOR_ORG_ID,
): ContractorIssuesStats {
  const issues = getContractorIssues(contractorId)

  const openIssues = issues.filter(
    (issue) => issue.status !== "CLOSED" && issue.status !== "closed",
  ).length

  const resolvedIssues = issues.filter(
    (issue) => issue.status === "CLOSED" || issue.status === "closed",
  ).length

  const criticalIssues = issues.filter(
    (issue) => issue.priority === "high",
  ).length

  const awaitingContractorResponse = issues.filter(
    (issue) =>
      (issue.status === "CONTRACTOR_ACTION_REQUIRED" ||
        issue.status === "in_progress" ||
        issue.status === "open") &&
      issue.raisedBy !== "Contractor",
  ).length

  return {
    openIssues,
    resolvedIssues,
    criticalIssues,
    awaitingContractorResponse,
  }
}

function latestMusterRollHeadcount(submissionNo: string) {
  const rolls = getSubmissionMusterRolls(submissionNo)
  const latest = rolls.at(-1)

  if (!latest) {
    return null
  }

  return {
    total: latest.presentCount + latest.absentCount,
    active: latest.presentCount,
  }
}

function computeWorkforceStats(
  contractorId = MOCK_CONTRACTOR_ORG_ID,
): ContractorWorkforceStats {
  let totalWorkers = 0
  let activeWorkers = 0

  for (const camp of getAssignedContractorCamps(contractorId)) {
    const submissions = getMockCampSubmissionsData(
      camp.id,
      CONTRACTOR_NAME,
      CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
    ).submissions
    const preferred =
      submissions.find((s) => s.status === "under_review") ??
      submissions.find((s) => s.status !== "approved") ??
      submissions[0]

    const headcount = preferred
      ? latestMusterRollHeadcount(preferred.submissionNo)
      : null

    if (headcount) {
      totalWorkers += headcount.total
      activeWorkers += headcount.active
      continue
    }

    // Mock fallback when muster roll data is not seeded for a camp submission.
    totalWorkers += 120
    activeWorkers += 108
  }

  return { totalWorkers, activeWorkers }
}

export function buildContractorDashboardOverviewStats(
  contractorId = MOCK_CONTRACTOR_ORG_ID,
): ContractorDashboardOverviewStats {
  const camps = getAssignedContractorCamps(contractorId)
  const campOverview = computeCampOverviewStats(camps)
  const submissions = getContractorSubmissions(contractorId)

  return {
    camps: {
      totalCamps: campOverview.totalCamps,
      activeCamps: campOverview.activeCamps,
      underConstructionCamps: campOverview.underConstructionCamps,
    },
    submissions: computeSubmissionsStats(submissions),
    issues: computeIssuesStats(contractorId),
    workforce: computeWorkforceStats(contractorId),
  }
}

export function toContractorCampsItems(
  stats: ContractorCampsStats,
): DashboardStatItem[] {
  return [
    { id: "total-camps", label: "Total Camps", value: stats.totalCamps },
    { id: "active-camps", label: "Active Camps", value: stats.activeCamps },
    {
      id: "under-construction-camps",
      label: "Under Construction Camps",
      value: stats.underConstructionCamps,
    },
  ]
}

export function toContractorSubmissionsItems(
  stats: ContractorSubmissionsStats,
): DashboardStatItem[] {
  return [
    {
      id: "active-submissions",
      label: "Active Submissions",
      value: stats.activeSubmissions,
    },
    {
      id: "draft-submissions",
      label: "Draft Submissions",
      value: stats.draftSubmissions,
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
  ]
}

export function toContractorIssuesItems(
  stats: ContractorIssuesStats,
): DashboardStatItem[] {
  return [
    { id: "open-issues", label: "Open Issues", value: stats.openIssues },
    {
      id: "resolved-issues",
      label: "Resolved Issues",
      value: stats.resolvedIssues,
    },
    {
      id: "critical-issues",
      label: "Critical Issues",
      value: stats.criticalIssues,
    },
    {
      id: "awaiting-contractor-response",
      label: "Issues Awaiting Contractor Response",
      value: stats.awaitingContractorResponse,
    },
  ]
}

export function toContractorWorkforceItems(
  stats: ContractorWorkforceStats,
): DashboardStatItem[] {
  return [
    {
      id: "total-workers",
      label: "Total Workers",
      value: stats.totalWorkers,
    },
    {
      id: "active-workers",
      label: "Active Workers",
      value: stats.activeWorkers,
    },
  ]
}

/** Two compact rows for the contractor dashboard (camps + submissions, then issues + workforce). */
export function toContractorDashboardStatRows(
  stats: ContractorDashboardOverviewStats,
): [DashboardStatItem[], DashboardStatItem[]] {
  return [
    [
      ...toContractorCampsItems(stats.camps).map((item) =>
        item.id === "under-construction-camps"
          ? { ...item, label: "Under Construction" }
          : item,
      ),
      ...toContractorSubmissionsItems(stats.submissions),
    ],
    [
      ...toContractorIssuesItems(stats.issues).map((item) =>
        item.id === "awaiting-contractor-response"
          ? { ...item, label: "Awaiting Response" }
          : item,
      ),
      ...toContractorWorkforceItems(stats.workforce),
    ],
  ]
}
