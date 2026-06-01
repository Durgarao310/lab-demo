import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_WASTE_ISSUES: Record<string, CampIssue[]> = {
  "waste-blk-b": [
    {
      id: "issue-waste-blk-b-1",
      issueId: "ISS-1001",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Waste / Block B / Green Bin",
      description: "Green bin count below required ratio for block occupancy.",
      raisedBy: "PMC",
      raisedAt: "2024-05-25T11:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "waste-blk-c": [
    {
      id: "issue-waste-blk-c-1",
      issueId: "ISS-1002",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Waste / Block C / Blue Bin",
      description: "Blue bin photos do not show labelling as per standard.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-25T11:30:00.000Z",
      status: "open",
      priority: "low",
    },
  ],
  "waste-blk-e": [
    {
      id: "issue-waste-blk-e-1",
      issueId: "ISS-1003",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Waste / Block E / Yellow Bin",
      description: "Only one yellow bin submitted for entire block.",
      raisedBy: "PMC",
      raisedAt: "2024-05-25T12:00:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

export function getSubmissionWasteIssues(
  submissionNo: string,
  wasteId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_WASTE_ISSUES[wasteId] ?? [], submissionNo)
}
