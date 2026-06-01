import { getMockCampIssuesData } from "@/modules/camp-management/data/mock-camp-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import { getAssignedContractorCamps } from "@/modules/contractor/data/mock-contractor-work-queue"

export type ContractorIssueRow = CampIssue & {
  campId: string
  campName: string
}

export function getContractorIssues(
  contractorId?: string,
): ContractorIssueRow[] {
  return getAssignedContractorCamps(contractorId).flatMap((camp) =>
    getMockCampIssuesData(camp.id).issues.map((issue) => ({
      ...issue,
      campId: camp.id,
      campName: camp.name,
    })),
  )
}

export function filterContractorIssues(
  issues: ContractorIssueRow[],
  search: string,
) {
  const query = search.trim().toLowerCase()

  if (!query) {
    return issues
  }

  return issues.filter(
    (issue) =>
      issue.issueId.toLowerCase().includes(query) ||
      issue.submissionNo.toLowerCase().includes(query) ||
      issue.fieldSection.toLowerCase().includes(query) ||
      issue.description.toLowerCase().includes(query) ||
      issue.campName.toLowerCase().includes(query),
  )
}

export function getContractorOpenIssueCount(contractorId?: string) {
  return getContractorIssues(contractorId).filter(
    (issue) =>
      issue.status !== "CLOSED" &&
      issue.status !== "closed",
  ).length
}
