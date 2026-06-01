import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_MEDICAL_ROOM_ISSUES: Record<string, CampIssue[]> = {
  "med-room-002": [
    {
      id: "issue-med-room-002-1",
      issueId: "ISS-0701",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Medical / Medical Room MR-002 / Cot",
      description: "Only one cot submitted for under-construction room.",
      raisedBy: "PMC",
      raisedAt: "2024-05-23T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

const SUB_0005_DOCTOR_ISSUES: Record<string, CampIssue[]> = {
  "doc-002": [
    {
      id: "issue-doc-002-1",
      issueId: "ISS-0702",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Medical / Doctor Dr. Priya Sharma",
      description: "On-call schedule not documented in camp medical plan.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-23T10:00:00.000Z",
      status: "open",
      priority: "low",
    },
  ],
}

const SUB_0005_FIRST_AIDER_ISSUES: Record<string, CampIssue[]> = {
  "fa-002": [
    {
      id: "issue-fa-002-1",
      issueId: "ISS-0703",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Medical / First Aider Ramesh Patel",
      description: "First aid certification expired — renewal required.",
      raisedBy: "PMC",
      raisedAt: "2024-05-23T11:00:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

const SUB_0005_AMBULANCE_ISSUES: Record<string, CampIssue[]> = {
  "amb-002": [
    {
      id: "issue-amb-002-1",
      issueId: "ISS-0704",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Medical / Ambulance AMB-002 / Oxygen",
      description: "Oxygen cylinder pressure not verified in submitted photos.",
      raisedBy: "PMC",
      raisedAt: "2024-05-23T12:00:00.000Z",
      status: "in_progress",
      priority: "high",
    },
  ],
}

export function getSubmissionMedicalRoomIssues(
  submissionNo: string,
  medicalRoomId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_MEDICAL_ROOM_ISSUES[medicalRoomId] ?? [], submissionNo)
}

export function getSubmissionDoctorIssues(
  submissionNo: string,
  doctorId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_DOCTOR_ISSUES[doctorId] ?? [], submissionNo)
}

export function getSubmissionNurseIssues(
  submissionNo: string,
  _nurseId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues([], submissionNo)
}

export function getSubmissionFirstAiderIssues(
  submissionNo: string,
  firstAiderId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_FIRST_AIDER_ISSUES[firstAiderId] ?? [], submissionNo)
}

export function getSubmissionAmbulanceIssues(
  submissionNo: string,
  ambulanceId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") {
    return mergeRecordReviewIssues([], submissionNo)
  }
  return mergeRecordReviewIssues(SUB_0005_AMBULANCE_ISSUES[ambulanceId] ?? [], submissionNo)
}
