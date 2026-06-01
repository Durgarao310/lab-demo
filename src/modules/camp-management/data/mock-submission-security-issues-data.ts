import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_CCTV_ISSUES: Record<string, CampIssue[]> = {
  "cctv-002": [
    {
      id: "issue-cctv-002-1",
      issueId: "ISS-0810",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Security / CCTV CCTV-002 / DVR",
      description: "DVR recording gap reported for previous 48 hours.",
      raisedBy: "PMC",
      raisedAt: "2024-05-24T10:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "cctv-003": [
    {
      id: "issue-cctv-003-1",
      issueId: "ISS-0811",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Security / CCTV CCTV-003 / Power",
      description: "Camera marked inactive but power supply still connected.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-24T10:30:00.000Z",
      status: "open",
      priority: "low",
    },
  ],
}

const SUB_0005_SECURITY_ROOM_ISSUES: Record<string, CampIssue[]> = {
  "sec-room-002": [
    {
      id: "issue-sec-room-002-1",
      issueId: "ISS-0812",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Security / Security Room SR-002 / CCTV Monitor",
      description: "Monitor not installed in under-construction security room.",
      raisedBy: "PMC",
      raisedAt: "2024-05-24T11:00:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

export function getSubmissionCctvCameraIssues(
  submissionNo: string,
  cameraId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_CCTV_ISSUES[cameraId] ?? [], submissionNo)
}

export function getSubmissionSecurityRoomIssues(
  submissionNo: string,
  securityRoomId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_SECURITY_ROOM_ISSUES[securityRoomId] ?? [], submissionNo)
}
