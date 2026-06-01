import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_BOARD_ISSUES: Record<string, CampIssue[]> = {
  "board-002": [
    {
      id: "issue-board-002-1",
      issueId: "ISS-0601",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Boards / Safety Instructions Display",
      description: "Display content outdated — missing updated emergency numbers.",
      raisedBy: "PMC",
      raisedAt: "2024-05-22T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "board-003": [
    {
      id: "issue-board-003-1",
      issueId: "ISS-0602",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Boards / Labour Welfare Notice Board",
      description: "Board marked inactive but still mounted at block entrance.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-22T10:00:00.000Z",
      status: "open",
      priority: "low",
    },
  ],
}

export function getSubmissionBoardIssues(
  submissionNo: string,
  boardId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_BOARD_ISSUES[boardId] ?? [], submissionNo)
}
