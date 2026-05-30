import { getMockCampIssuesData } from "@/modules/camp-management/data/mock-camp-issues-data"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { SubmissionDetailsViewModel } from "@/modules/camp-management/types/submission-details"

type BuildSubmissionDetailsOptions = {
  submission: CampSubmission
  campName: string
  campCode: string
  projectName: string
  contractorName: string
}

const SUB_0005_SECTIONS: SubmissionDetailsViewModel["sections"] = [
  {
    id: "basic",
    title: "Basic Information",
    fields: [
      { label: "Camp Name", value: "Krishna Labour Camp" },
      { label: "Camp Code", value: "CAMP-00123" },
      { label: "Zone", value: "Zone A" },
      { label: "Village", value: "Thulluru" },
      { label: "Project", value: "Amaravati Capital City" },
      { label: "Contractor", value: "L&T Construction" },
    ],
  },
  {
    id: "accommodation",
    title: "Accommodation",
    fields: [
      { label: "Total Rooms", value: "48" },
      { label: "Occupied Rooms", value: "42" },
      { label: "Room No. 12 Size", value: "6ft x 8ft (48 Sq. Ft.)", compliance: "non_compliant" },
      { label: "Minimum Required Size", value: "8ft x 10ft (80 Sq. Ft.)" },
      { label: "Ventilation", value: "Available", compliance: "compliant" },
      { label: "Lighting", value: "Available", compliance: "compliant" },
    ],
  },
  {
    id: "sanitation",
    title: "Sanitation",
    fields: [
      { label: "Toilet Blocks", value: "8" },
      { label: "Required Toilet Blocks", value: "10", compliance: "non_compliant" },
      { label: "Bathing Facilities", value: "6" },
      { label: "Water Supply", value: "24x7", compliance: "compliant" },
      { label: "Drainage System", value: "Connected", compliance: "compliant" },
    ],
  },
  {
    id: "safety",
    title: "Safety & Compliance",
    fields: [
      { label: "Fire Extinguishers", value: "12" },
      { label: "First Aid Kit", value: "Available", compliance: "compliant" },
      { label: "Emergency Exit Routes", value: "Marked", compliance: "compliant" },
      { label: "Safety Training Records", value: "Submitted", compliance: "compliant" },
    ],
  },
]

const SUB_0005_ATTACHMENTS: SubmissionDetailsViewModel["attachments"] = [
  {
    id: "satt-1",
    name: "Submission_Form_V5.pdf",
    category: "document",
    fileType: "PDF",
    sizeLabel: "2.1 MB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:45:00.000Z",
  },
  {
    id: "satt-2",
    name: "Camp_Layout_Plan_V5.pdf",
    category: "document",
    fileType: "PDF",
    sizeLabel: "1.8 MB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:46:00.000Z",
  },
  {
    id: "satt-3",
    name: "Room_Photos_Block_A.zip",
    category: "photo",
    fileType: "ZIP",
    sizeLabel: "4.5 MB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:48:00.000Z",
  },
  {
    id: "satt-4",
    name: "Compliance_Checklist_V5.xlsx",
    category: "report",
    fileType: "XLSX",
    sizeLabel: "620 KB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:50:00.000Z",
  },
]

const SUB_0005_HISTORY: SubmissionDetailsViewModel["history"] = [
  {
    id: "sh-1",
    action: "Submission Created",
    actor: "L&T Construction",
    actorRole: "Contractor",
    timestamp: "2024-05-15T10:45:00.000Z",
    details: "Submission SUB-0005 (Version 5) submitted for review.",
  },
  {
    id: "sh-2",
    action: "Assigned for Review",
    actor: "APCRDA PMC",
    actorRole: "PMC",
    timestamp: "2024-05-15T10:50:00.000Z",
    details: "Submission assigned to PMC review team.",
  },
  {
    id: "sh-3",
    action: "Issues Raised",
    actor: "PMC Review Team",
    actorRole: "PMC",
    timestamp: "2024-05-15T11:00:00.000Z",
    details: "4 issues identified during initial review.",
  },
  {
    id: "sh-4",
    action: "Status Updated",
    actor: "System",
    actorRole: "System",
    timestamp: "2024-05-15T11:01:00.000Z",
    details: "Submission status changed to Under Review.",
  },
]

function buildSub0005Details(
  options: BuildSubmissionDetailsOptions,
): SubmissionDetailsViewModel {
  const allIssues = getMockCampIssuesData("camp-1").issues
  const relatedIssues = allIssues.filter((issue) =>
    issue.submissionNo === "SUB-0005",
  )

  return {
    submission: options.submission,
    campName: options.campName,
    campCode: options.campCode,
    projectName: options.projectName,
    contractorName: options.contractorName,
    reviewNotes:
      "Submission is under PMC review. Accommodation and sanitation sections require corrective action before PGMC verification.",
    complianceScore: 72,
    sections: SUB_0005_SECTIONS,
    relatedIssues,
    approvalFlow: [
      {
        id: "step-1",
        title: "Submitted by Contractor",
        timestampLabel: "15 May 2024, 04:15 PM",
        status: "completed",
      },
      {
        id: "step-2",
        title: "Under Review by PMC",
        timestampLabel: "15 May 2024, 04:30 PM",
        status: "current",
      },
      {
        id: "step-3",
        title: "Verification by PGMC",
        timestampLabel: "Pending",
        status: "pending",
      },
      {
        id: "step-4",
        title: "Approval by Authority",
        timestampLabel: "Pending",
        status: "pending",
      },
    ],
    attachments: SUB_0005_ATTACHMENTS,
    history: SUB_0005_HISTORY,
  }
}

function buildDefaultDetails(
  options: BuildSubmissionDetailsOptions,
): SubmissionDetailsViewModel {
  const issueCount = options.submission.issueCount

  return {
    submission: options.submission,
    campName: options.campName,
    campCode: options.campCode,
    projectName: options.projectName,
    contractorName: options.contractorName,
    reviewNotes: "Submission data available for review.",
    complianceScore: Math.max(100 - issueCount * 8, 40),
    sections: [
      {
        id: "summary",
        title: "Submission Summary",
        fields: [
          { label: "Camp", value: options.campName },
          { label: "Camp Code", value: options.campCode },
          { label: "Project", value: options.projectName },
          { label: "Contractor", value: options.contractorName },
          { label: "Submission No.", value: options.submission.submissionNo },
          { label: "Version", value: options.submission.version },
        ],
      },
    ],
    relatedIssues: [],
    approvalFlow: [
      {
        id: "step-1",
        title: "Submitted by Contractor",
        timestampLabel: "Completed",
        status: "completed",
      },
      {
        id: "step-2",
        title: "Under Review by PMC",
        timestampLabel:
          options.submission.status === "under_review" ? "In progress" : "Completed",
        status:
          options.submission.status === "under_review" ? "current" : "completed",
      },
      {
        id: "step-3",
        title: "Verification by PGMC",
        timestampLabel: "Pending",
        status: "pending",
      },
      {
        id: "step-4",
        title: "Approval by Authority",
        timestampLabel: "Pending",
        status: "pending",
      },
    ],
    attachments: [
      {
        id: `satt-${options.submission.id}`,
        name: `${options.submission.submissionNo}_${options.submission.version}.pdf`,
        category: "document",
        fileType: "PDF",
        sizeLabel: "1.2 MB",
        uploadedBy: options.submission.submittedByName,
        uploadedAt: options.submission.submittedAt,
      },
    ],
    history: [
      {
        id: `sh-${options.submission.id}`,
        action: "Submission Created",
        actor: options.submission.submittedByName,
        actorRole: options.submission.submittedByRole,
        timestamp: options.submission.submittedAt,
        details: `${options.submission.submissionNo} (${options.submission.version}) submitted.`,
      },
    ],
  }
}

export function getMockSubmissionDetails(
  options: BuildSubmissionDetailsOptions,
): SubmissionDetailsViewModel {
  if (options.submission.submissionNo === "SUB-0005") {
    return buildSub0005Details(options)
  }

  return buildDefaultDetails(options)
}
