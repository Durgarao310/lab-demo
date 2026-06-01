import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_MUSTER_ROLL_ISSUES: Record<string, CampIssue[]> = {
  "muster-002": [
    {
      id: "issue-muster-002-1",
      issueId: "ISS-1101",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Muster Roll / MR-002",
      description: "Absent count mismatch between roll sheet and summary.",
      raisedBy: "PMC",
      raisedAt: "2024-05-26T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "muster-003": [
    {
      id: "issue-muster-003-1",
      issueId: "ISS-1102",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Muster Roll / MR-003",
      description: "Night shift muster roll photo illegible — resubmit required.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-26T09:30:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

export function getSubmissionMusterRollIssues(
  submissionNo: string,
  musterRollId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_MUSTER_ROLL_ISSUES[musterRollId] ?? [], submissionNo)
}
