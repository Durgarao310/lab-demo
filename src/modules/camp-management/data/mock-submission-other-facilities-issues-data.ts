import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_CRECHE_ISSUES: Record<string, CampIssue[]> = {
  "creche-002": [
    {
      id: "issue-creche-002-1",
      issueId: "ISS-0901",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Other Facilities / Creche CR-002 / Cot",
      description: "Cot count insufficient for declared creche capacity.",
      raisedBy: "PMC",
      raisedAt: "2024-05-25T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

const SUB_0005_PEST_CONTROL_ISSUES: Record<string, CampIssue[]> = {
  "pest-002": [
    {
      id: "issue-pest-002-1",
      issueId: "ISS-0902",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Other Facilities / Pest Control PC-002",
      description: "Spraying certificate not attached to submission.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-25T10:00:00.000Z",
      status: "open",
      priority: "low",
    },
  ],
}

export function getSubmissionCrecheIssues(
  submissionNo: string,
  crecheId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_CRECHE_ISSUES[crecheId] ?? [], submissionNo)
}

export function getSubmissionPestControlIssues(
  submissionNo: string,
  pestControlId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_PEST_CONTROL_ISSUES[pestControlId] ?? [], submissionNo)
}
