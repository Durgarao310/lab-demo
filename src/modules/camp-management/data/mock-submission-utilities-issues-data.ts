import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_RO_ISSUES: Record<string, CampIssue[]> = {
  "ro-002": [
    {
      id: "issue-ro-002-1",
      issueId: "ISS-0501",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Utilities / RO Plant RO-002 / Filter",
      description: "RO plant under maintenance — filter replacement overdue.",
      raisedBy: "PMC",
      raisedAt: "2024-05-22T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

const SUB_0005_STP_ISSUES: Record<string, CampIssue[]> = {
  "stp-001": [
    {
      id: "issue-stp-001-1",
      issueId: "ISS-0510",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Utilities / STP STP-001 / Outlet",
      description: "Treated water quality test pending for outlet discharge.",
      raisedBy: "PMC",
      raisedAt: "2024-05-22T10:00:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

const SUB_0005_OWC_ISSUES: Record<string, CampIssue[]> = {
  "owc-002": [
    {
      id: "issue-owc-002-1",
      issueId: "ISS-0520",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Utilities / OWC OWC-002 / Bin",
      description: "Bin count below required capacity for camp size.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-22T11:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

const SUB_0005_GENERATOR_ISSUES: Record<string, CampIssue[]> = {
  "gen-002": [
    {
      id: "issue-gen-002-1",
      issueId: "ISS-0530",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Utilities / Generator GEN-002 / Generator",
      description: "Primary generator non-operational — repair in progress.",
      raisedBy: "PMC",
      raisedAt: "2024-05-22T14:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-gen-002-2",
      issueId: "ISS-0531",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Utilities / Generator GEN-002 / Fuel Tank",
      description: "Fuel tank level below minimum reserve requirement.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-22T14:30:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
}

export function getSubmissionROPlantIssues(
  submissionNo: string,
  roPlantId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_RO_ISSUES[roPlantId] ?? [], submissionNo)
}

export function getSubmissionSTPIssues(
  submissionNo: string,
  stpId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_STP_ISSUES[stpId] ?? [], submissionNo)
}

export function getSubmissionOWCIssues(
  submissionNo: string,
  owcId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_OWC_ISSUES[owcId] ?? [], submissionNo)
}

export function getSubmissionGeneratorRoomIssues(
  submissionNo: string,
  generatorRoomId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_GENERATOR_ISSUES[generatorRoomId] ?? [], submissionNo)
}
