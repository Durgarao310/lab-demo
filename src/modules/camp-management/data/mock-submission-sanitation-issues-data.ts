import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_TOILET_ISSUES: Record<string, CampIssue[]> = {
  "toilet-001": [
    {
      id: "issue-toilet-001-1",
      issueId: "ISS-0201",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Toilet T-001 / Water Supply",
      description: "Water supply pressure below minimum during peak hours.",
      raisedBy: "PMC",
      raisedAt: "2024-05-16T09:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-toilet-001-2",
      issueId: "ISS-0202",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Toilet T-001 / Floor",
      description: "Floor type photo mismatch with submitted value.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-16T10:00:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
  "toilet-003": [
    {
      id: "issue-toilet-003-1",
      issueId: "ISS-0203",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Toilet T-003 / Ventilation",
      description: "Ventilation opening blocked — compliance review pending.",
      raisedBy: "PMC",
      raisedAt: "2024-05-17T08:30:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
  "toilet-005": [
    {
      id: "issue-toilet-005-1",
      issueId: "ISS-0204",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Toilet T-005",
      description: "Facility marked active but still under construction.",
      raisedBy: "PMC",
      raisedAt: "2024-05-17T11:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-toilet-005-2",
      issueId: "ISS-0205",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Toilet T-005 / Lock",
      description: "Lock not yet installed on submitted photos.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-17T11:15:00.000Z",
      status: "open",
      priority: "medium",
    },
    {
      id: "issue-toilet-005-3",
      issueId: "ISS-0206",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Toilet T-005 / Light",
      description: "Electrical fitting incomplete.",
      raisedBy: "PMC",
      raisedAt: "2024-05-17T11:30:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
}

const SUB_0005_BATHROOM_ISSUES: Record<string, CampIssue[]> = {
  "bathroom-001": [
    {
      id: "issue-bathroom-001-1",
      issueId: "ISS-0210",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Bathroom BTH-001 / Drain",
      description: "Slow drainage reported during inspection.",
      raisedBy: "PMC",
      raisedAt: "2024-05-16T14:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "bathroom-003": [
    {
      id: "issue-bathroom-003-1",
      issueId: "ISS-0211",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Bathroom BTH-003 / Drain",
      description: "Drain partially blocked — maintenance required.",
      raisedBy: "PMC",
      raisedAt: "2024-05-16T15:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-bathroom-003-2",
      issueId: "ISS-0212",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Bathroom BTH-003 / Ventilation",
      description: "Ventilation opening size below standard.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-16T15:30:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
}

const SUB_0005_WASHING_ISSUES: Record<string, CampIssue[]> = {
  "washing-002": [
    {
      id: "issue-washing-002-1",
      issueId: "ISS-0220",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Sanitation / Washing WSH-002 / Tap",
      description: "Two taps non-functional at time of inspection.",
      raisedBy: "PMC",
      raisedAt: "2024-05-18T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

export function getSubmissionToiletIssues(
  submissionNo: string,
  toiletId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_TOILET_ISSUES[toiletId] ?? [], submissionNo)
}

export function getSubmissionBathroomIssues(
  submissionNo: string,
  bathroomId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_BATHROOM_ISSUES[bathroomId] ?? [], submissionNo)
}

export function getSubmissionWashingIssues(
  submissionNo: string,
  washingId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_WASHING_ISSUES[washingId] ?? [], submissionNo)
}
