import { mergeRecordReviewIssues } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"

const SUB_0005_FIRE_ISSUES: Record<string, CampIssue[]> = {
  "fire-001": [
    {
      id: "issue-fire-001-1",
      issueId: "ISS-0401",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fire Point FP-001 / Sand Bucket",
      description: "Sand bucket count below minimum for point location.",
      raisedBy: "PMC",
      raisedAt: "2024-05-20T09:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "fire-003": [
    {
      id: "issue-fire-003-1",
      issueId: "ISS-0402",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fire Point FP-003 / Fire Extinguisher",
      description: "Two extinguishers expired — replacement required.",
      raisedBy: "PMC",
      raisedAt: "2024-05-20T10:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-fire-003-2",
      issueId: "ISS-0403",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fire Point FP-003 / Fire Hose",
      description: "Hose reel mounting loose on submitted photos.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-20T10:30:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
  "fire-004": [
    {
      id: "issue-fire-004-1",
      issueId: "ISS-0404",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fire Point FP-004",
      description: "Fire point marked inactive but equipment still listed.",
      raisedBy: "PMC",
      raisedAt: "2024-05-20T11:00:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

const SUB_0005_ASSEMBLY_ISSUES: Record<string, CampIssue[]> = {
  "assembly-002": [
    {
      id: "issue-assembly-002-1",
      issueId: "ISS-0410",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Assembly AP-002 / Signage",
      description: "Assembly signage not visible from all approach paths.",
      raisedBy: "PMC",
      raisedAt: "2024-05-20T14:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
}

const SUB_0005_ALERT_ISSUES: Record<string, CampIssue[]> = {
  "alert-002": [
    {
      id: "issue-alert-002-1",
      issueId: "ISS-0420",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Alert ALR-002 / Speaker",
      description: "Two PA speakers non-functional during test.",
      raisedBy: "PMC",
      raisedAt: "2024-05-21T09:00:00.000Z",
      status: "open",
      priority: "high",
    },
  ],
}

const SUB_0005_FENCING_ISSUES: Record<string, CampIssue[]> = {
  "fencing-002": [
    {
      id: "issue-fencing-002-1",
      issueId: "ISS-0430",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fencing FNC-002 / Gate",
      description: "Gate lock mechanism damaged on west entry.",
      raisedBy: "PMC",
      raisedAt: "2024-05-21T10:00:00.000Z",
      status: "open",
      priority: "medium",
    },
  ],
  "fencing-003": [
    {
      id: "issue-fencing-003-1",
      issueId: "ISS-0431",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fencing FNC-003",
      description: "Wall section incomplete — perimeter gap reported.",
      raisedBy: "PMC",
      raisedAt: "2024-05-21T11:00:00.000Z",
      status: "open",
      priority: "high",
    },
    {
      id: "issue-fencing-003-2",
      issueId: "ISS-0432",
      submissionNo: "SUB-0005",
      submissionVersion: "V5",
      fieldSection: "Safety / Fencing FNC-003 / Light",
      description: "Perimeter lighting not installed at new gate.",
      raisedBy: "PGMC",
      raisedAt: "2024-05-21T11:30:00.000Z",
      status: "in_progress",
      priority: "medium",
    },
  ],
}

export function getSubmissionFirePointIssues(
  submissionNo: string,
  firePointId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_FIRE_ISSUES[firePointId] ?? [], submissionNo)
}

export function getSubmissionAssemblyPointIssues(
  submissionNo: string,
  assemblyPointId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_ASSEMBLY_ISSUES[assemblyPointId] ?? [], submissionNo)
}

export function getSubmissionAlertSystemIssues(
  submissionNo: string,
  alertSystemId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_ALERT_ISSUES[alertSystemId] ?? [], submissionNo)
}

export function getSubmissionFencingIssues(
  submissionNo: string,
  fencingId: string,
): CampIssue[] {
  if (submissionNo !== "SUB-0005") return mergeRecordReviewIssues([], submissionNo)
  return mergeRecordReviewIssues(SUB_0005_FENCING_ISSUES[fencingId] ?? [], submissionNo)
}
