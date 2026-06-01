import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_ROOM_ISSUES: Record<string, CampIssue[]> = {
  "room-a-002": [
    {
      id: "issue-blk-a-1",
      issueId: "ISS-0012",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Accommodation / Block A / Room A-002",
      description: "Room size is less than required standard of 80 Sq. Ft.",
      raisedBy: "PMC",
      raisedAt: "2024-05-15T11:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-room-a-002-2",
      issueId: "ISS-0013",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Accommodation / Block A / Room A-002",
      description: "Submitted photos do not clearly show room dimensions.",
      raisedBy: "PMC",
      raisedAt: "2024-05-15T11:05:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
  "room-a-004": [
    {
      id: "issue-room-a-004-1",
      issueId: "ISS-0014",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Accommodation / Block A / Room A-004",
      description: "Window count below minimum for room occupancy level.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-14T09:30:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "room-b-002": [
    {
      id: "issue-blk-b-1",
      issueId: "ISS-0015",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Accommodation / Block B / Room B-012",
      description: "Cot count does not match declared room capacity.",
      raisedBy: "PMC",
      raisedAt: "2024-05-14T14:00:00.000Z",
      status: "in_progress",
      priority: "high",
    },
  ],
}

export function getSubmissionRoomIssues(
  submissionNo: string,
  roomId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }

  return mergeRecordReviewIssues(SUB_0005_ROOM_ISSUES[roomId] ?? [], submissionNo)
}
