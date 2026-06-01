import {
  CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
  getMockCampSubmissionsData,
} from "@/modules/camp-management/data/mock-camp-submissions-data"
import { formatSubmissionStatus } from "@/modules/camp-management/utils/format-submission-status"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import { mockCamps } from "@/modules/camp/data/mock-camps"
import { MOCK_CONTRACTOR_ORG_ID } from "@/modules/contractor/routes"

export type ContractorDueAction =
  | "submit"
  | "resubmit"
  | "resolve_issues"
  | "awaiting_review"

export type ContractorWorkQueueItem = {
  id: string
  campId: string
  campName: string
  campCode: string
  zone: string
  submission: CampSubmission
  submissionNo: string
  version: string
  statusLabel: string
  issueCount: number
  dueAction: ContractorDueAction
  dueActionLabel: string
}

const DUE_ACTION_BY_STATUS: Record<
  CampSubmission["status"],
  { dueAction: ContractorDueAction; dueActionLabel: string }
> = {
  draft: {
    dueAction: "submit",
    dueActionLabel: "Complete and submit",
  },
  rejected: {
    dueAction: "resubmit",
    dueActionLabel: "Resubmit corrections",
  },
  under_review: {
    dueAction: "resolve_issues",
    dueActionLabel: "Resolve open issues",
  },
  approved: {
    dueAction: "awaiting_review",
    dueActionLabel: "No action required",
  },
}

function buildWorkQueueItem(
  campId: string,
  campName: string,
  campCode: string,
  zone: string,
  submission: CampSubmission,
): ContractorWorkQueueItem {
  const action = DUE_ACTION_BY_STATUS[submission.status]

  return {
    id: `${campId}-${submission.id}`,
    campId,
    campName,
    campCode,
    zone,
    submission,
    submissionNo: submission.submissionNo,
    version: submission.version,
    statusLabel: formatSubmissionStatus(submission.status),
    issueCount: submission.issueCount,
    dueAction: action.dueAction,
    dueActionLabel: action.dueActionLabel,
  }
}

export function getAssignedContractorCamps(contractorId = MOCK_CONTRACTOR_ORG_ID) {
  return mockCamps.filter((camp) => camp.contractor === contractorId)
}

export function getContractorWorkQueue(
  contractorId = MOCK_CONTRACTOR_ORG_ID,
): ContractorWorkQueueItem[] {
  const assignedCamps = getAssignedContractorCamps(contractorId)

  return assignedCamps.flatMap((camp) => {
    const submissions = getMockCampSubmissionsData(
      camp.id,
      "L&T Construction",
      CONTRACTOR_CAMP_SUBMISSIONS_OPTIONS,
    ).submissions

    return submissions
      .filter((submission) => submission.status !== "approved")
      .map((submission) =>
        buildWorkQueueItem(
          camp.id,
          camp.name,
          camp.code ?? "—",
          camp.zone,
          submission,
        ),
      )
  })
}

export function getContractorWorkQueueSummary(items: ContractorWorkQueueItem[]) {
  return {
    pendingSubmit: items.filter((item) => item.dueAction === "submit").length,
    needsResubmit: items.filter((item) => item.dueAction === "resubmit").length,
    openIssues: items.filter((item) => item.dueAction === "resolve_issues").length,
    total: items.length,
  }
}

