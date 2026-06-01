import type { CampSubmissionsData } from "@/modules/camp-management/types/camp-submissions"
import { getFreshContractorSubmissions } from "@/modules/contractor/data/fresh-contractor-submissions"

function buildCampOneSubmissions(contractorName: string): CampSubmissionsData {
  return {
    submissions: [
      {
        id: "sub-c1-5",
        submissionNo: "SUB-0005",
        version: "V5",
        submittedByName: contractorName,
        submittedByRole: "Contractor",
        submittedAt: "2024-05-15T10:45:00.000Z",
        status: "under_review",
        issueCount: 4,
      },
      {
        id: "sub-c1-4",
        submissionNo: "SUB-0004",
        version: "V4",
        submittedByName: contractorName,
        submittedByRole: "Contractor",
        submittedAt: "2024-04-02T09:20:00.000Z",
        status: "approved",
        issueCount: 1,
      },
      {
        id: "sub-c1-3",
        submissionNo: "SUB-0003",
        version: "V3",
        submittedByName: contractorName,
        submittedByRole: "Contractor",
        submittedAt: "2024-02-18T11:10:00.000Z",
        status: "rejected",
        issueCount: 6,
      },
      {
        id: "sub-c1-2",
        submissionNo: "SUB-0002",
        version: "V2",
        submittedByName: contractorName,
        submittedByRole: "Contractor",
        submittedAt: "2024-01-25T08:30:00.000Z",
        status: "approved",
        issueCount: 0,
      },
      {
        id: "sub-c1-1",
        submissionNo: "SUB-0001",
        version: "V1",
        submittedByName: contractorName,
        submittedByRole: "Contractor",
        submittedAt: "2024-01-10T05:00:00.000Z",
        status: "approved",
        issueCount: 2,
      },
    ],
    issueBreakdown: {
      open: 6,
      inProgress: 3,
      resolved: 2,
      closed: 1,
      total: 12,
    },
    approvalFlow: [
      {
        id: "step-1",
        title: "Submitted by Contractor",
        timestampLabel: "15 May 2024, 04:15 PM",
        status: "completed",
      },
      {
        id: "step-2",
        title: "Under Review by PMC",
        timestampLabel: "15 May 2024, 04:30 PM",
        status: "current",
      },
      {
        id: "step-3",
        title: "Verification by PGMC",
        timestampLabel: "Pending",
        status: "pending",
      },
      {
        id: "step-4",
        title: "Approval by Authority",
        timestampLabel: "Pending",
        status: "pending",
      },
    ],
  }
}

function buildGenericSubmissions(
  campId: string,
  contractorName: string,
  count: number,
): CampSubmissionsData {
  const statuses = ["under_review", "approved", "rejected", "approved"] as const

  const submissions = Array.from({ length: count }, (_, index) => {
    const version = count - index
    const status = statuses[index % statuses.length]

    return {
      id: `sub-${campId}-${version}`,
      submissionNo: `SUB-${String(version).padStart(4, "0")}`,
      version: `V${version}`,
      submittedByName: contractorName,
      submittedByRole: "Contractor",
      submittedAt: new Date(2024, index, 10 + index, 9, 30).toISOString(),
      status,
      issueCount: index % 4,
    }
  })

  const totalIssues = submissions.reduce(
    (sum, submission) => sum + submission.issueCount,
    0,
  )

  return {
    submissions,
    issueBreakdown: {
      open: Math.ceil(totalIssues * 0.5),
      inProgress: Math.ceil(totalIssues * 0.25),
      resolved: Math.floor(totalIssues * 0.15),
      closed: Math.max(totalIssues - Math.ceil(totalIssues * 0.9), 0),
      total: totalIssues || 4,
    },
    approvalFlow: [
      {
        id: "step-1",
        title: "Submitted by Contractor",
        timestampLabel: "Completed",
        status: "completed",
      },
      {
        id: "step-2",
        title: "Under Review by PMC",
        timestampLabel: "In progress",
        status: "current",
      },
      {
        id: "step-3",
        title: "Verification by PGMC",
        timestampLabel: "Pending",
        status: "pending",
      },
      {
        id: "step-4",
        title: "Approval by Authority",
        timestampLabel: "Pending",
        status: "pending",
      },
    ],
  }
}

const SUBMISSION_COUNT_BY_CAMP: Record<string, number> = {
  "camp-1": 5,
  "camp-2": 3,
  "camp-3": 9,
  "camp-4": 11,
  "camp-5": 2,
  "camp-6": 6,
}

export type CampSubmissionsDataOptions = {
  /** Draft submissions are visible to contractors only. */
  includeDraftSubmissions?: boolean
}

/** Pass when loading submissions for contractor-facing views. */
export const CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS: CampSubmissionsDataOptions = {
  includeDraftSubmissions: true,
}

export function getMockCampSubmissionsData(
  campId: string,
  contractorName: string,
  options: CampSubmissionsDataOptions = {},
): CampSubmissionsData {
  const { includeDraftSubmissions = false } = options
  const baseData =
    campId === "camp-1"
      ? buildCampOneSubmissions(contractorName)
      : buildGenericSubmissions(
          campId,
          contractorName,
          SUBMISSION_COUNT_BY_CAMP[campId] ?? 3,
        )

  const draftSubmissions = includeDraftSubmissions
    ? getFreshContractorSubmissions(campId)
    : []

  return {
    ...baseData,
    submissions: [...draftSubmissions, ...baseData.submissions],
  }
}
