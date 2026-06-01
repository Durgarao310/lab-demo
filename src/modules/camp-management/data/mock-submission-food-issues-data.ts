import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_COOKING_ISSUES: Record<string, CampIssue[]> = {
  "cooking-001": [
    {
      id: "issue-cooking-001-1",
      issueId: "ISS-0301",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Food / Cooking CK-001 / Storage",
      description: "Dry storage shelves not fully enclosed as per standard.",
      raisedBy: "PMC",
      raisedAt: "2024-05-19T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "cooking-003": [
    {
      id: "issue-cooking-003-1",
      issueId: "ISS-0302",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Food / Cooking CK-003 / Exhaust",
      description: "Exhaust chimney incomplete — ventilation non-compliant.",
      raisedBy: "PMC",
      raisedAt: "2024-05-19T10:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-cooking-003-2",
      issueId: "ISS-0303",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Food / Cooking CK-003 / Stove",
      description: "Stove count insufficient for declared meal capacity.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-19T10:30:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
}

const SUB_0005_DINING_ISSUES: Record<string, CampIssue[]> = {
  "dining-001": [
    {
      id: "issue-dining-001-1",
      issueId: "ISS-0310",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Food / Dining DIN-001 / Table",
      description: "Table count below required ratio for declared capacity.",
      raisedBy: "PMC",
      raisedAt: "2024-05-19T14:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

export function getSubmissionCookingIssues(
  submissionNo: string,
  cookingId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_COOKING_ISSUES[cookingId] ?? [], submissionNo)
}

export function getSubmissionDiningIssues(
  submissionNo: string,
  diningAreaId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_DINING_ISSUES[diningAreaId] ?? [], submissionNo)
}
