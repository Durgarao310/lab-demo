import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_CAMP_DETAILS_ISSUES: CampIssue[] = [
  {
    id: "issue-camp-details-1",
    issueId: "ISS-0801",
    submissionNo: "SUB-0005",
    submissionVersion: "V5",
    fieldSection: "Camp Details / Borders / South",
    description:
      "South boundary barbed wire fencing has a reported gap near Block E.",
    raisedBy: "PMC",
    raisedAt: "2024-05-24T09:00:00.000Z",
    status: "open",
    priority: "high",
  },
]

export function getSubmissionCampDetailsIssues(
  submissionNo: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_CAMP_DETAILS_ISSUES, submissionNo)
}
