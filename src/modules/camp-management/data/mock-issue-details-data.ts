import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { IssueDetailsViewModel } from "@/modules/camp-management/types/issue-details"
import type {
  IssueAttachment,
  IssueFieldInformationDetails,
  IssueHistoryEntry,
  IssueResolutionDetails,
} from "@/modules/camp-management/types/issue-details-tabs"

const ISSUE_0012_FIELD_DETAILS: IssueFieldInformationDetails = {
  sectionPath: "Amenities > Accommodation > Room Details",
  fieldName: "Accommodation - Room Size",
  fieldType: "Measurement (Length x Width)",
  validationRule: "Minimum room size must be 8ft x 10ft (80 Sq. Ft.)",
  dataSource: "Submission SUB-0005 (Version 5)",
  lastUpdatedAt: "2024-05-15T10:45:00.000Z",
  comparisons: [
    {
      label: "Room Size",
      submittedValue: "6ft x 8ft (48 Sq. Ft.)",
      requiredValue: "8ft x 10ft (80 Sq. Ft.)",
      isCompliant: false,
    },
    {
      label: "Room Area",
      submittedValue: "48 Sq. Ft.",
      requiredValue: "80 Sq. Ft.",
      isCompliant: false,
    },
    {
      label: "Capacity",
      submittedValue: "4 Workers",
      requiredValue: "Max 3 Workers",
      isCompliant: false,
    },
    {
      label: "Ventilation",
      submittedValue: "Available",
      requiredValue: "Available",
      isCompliant: true,
    },
    {
      label: "Lighting",
      submittedValue: "Available",
      requiredValue: "Available",
      isCompliant: true,
    },
  ],
  relatedFields: [
    { label: "Block", value: "Block A" },
    { label: "Room Number", value: "Room No. 12" },
    { label: "Floor Level", value: "Ground Floor" },
    { label: "Occupancy Type", value: "Shared Accommodation" },
    { label: "Measurement Method", value: "Manual Site Measurement" },
  ],
}

const ISSUE_0012_RESOLUTION: IssueResolutionDetails = {
  resolutionStatus: "Awaiting PGMC Verification",
  proposedAction:
    "Contractor proposes to reallocate workers and submit revised room layout with compliant dimensions within 7 working days.",
  targetCompletionDate: "2024-05-22",
  contractorResponse:
    "We acknowledge the room size non-compliance. Revised layout and corrective action plan will be submitted after internal review.",
  pmcReviewComment:
    "Issue is valid. Contractor must provide revised room allocation and evidence of compliance before next verification.",
  pgmcComment: "Pending on-site verification after contractor resubmission.",
  comments: [
    {
      id: "comment-1",
      authorName: "PMC Review Team",
      authorRole: "PMC",
      timestamp: "2024-05-15T05:20:00.000Z",
      message:
        "Room size observed during inspection is below the minimum standard. Issue raised for contractor correction.",
      type: "pmc",
    },
    {
      id: "comment-2",
      authorName: "L&T Construction",
      authorRole: "Contractor",
      timestamp: "2024-05-15T06:00:00.000Z",
      message:
        "Issue acknowledged. Corrective action plan and revised room layout will be shared shortly.",
      type: "contractor",
    },
    {
      id: "comment-3",
      authorName: "Alpha PGMC",
      authorRole: "PGMC",
      timestamp: "2024-05-16T04:15:00.000Z",
      message:
        "Awaiting contractor resubmission before scheduling verification visit.",
      type: "pgmc",
    },
  ],
}

const ISSUE_0012_ATTACHMENTS: IssueAttachment[] = [
  {
    id: "att-1",
    name: "Room_12_Photo_Front.jpg",
    category: "photo",
    fileType: "JPG",
    sizeLabel: "1.2 MB",
    uploadedBy: "PMC Inspector",
    uploadedAt: "2024-05-15T05:10:00.000Z",
  },
  {
    id: "att-2",
    name: "Room_12_Measurement_Sketch.pdf",
    category: "document",
    fileType: "PDF",
    sizeLabel: "840 KB",
    uploadedBy: "PMC Inspector",
    uploadedAt: "2024-05-15T05:12:00.000Z",
  },
  {
    id: "att-3",
    name: "Labor_Welfare_Guidelines_Section_5.2.1.pdf",
    category: "report",
    fileType: "PDF",
    sizeLabel: "2.4 MB",
    uploadedBy: "System",
    uploadedAt: "2024-05-15T05:00:00.000Z",
  },
  {
    id: "att-4",
    name: "Contractor_Acknowledgement_Letter.pdf",
    category: "document",
    fileType: "PDF",
    sizeLabel: "520 KB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T06:05:00.000Z",
  },
]

const ISSUE_0012_HISTORY: IssueHistoryEntry[] = [
  {
    id: "hist-1",
    action: "Issue Created",
    actor: "PMC Review Team",
    actorRole: "PMC",
    timestamp: "2024-05-15T05:00:00.000Z",
    details: "Issue ISS-0012 raised for non-compliant room size in Block A, Room 12.",
  },
  {
    id: "hist-2",
    action: "Status Updated",
    actor: "System",
    actorRole: "System",
    timestamp: "2024-05-15T05:01:00.000Z",
    details: "Issue status set to Open with High priority.",
  },
  {
    id: "hist-3",
    action: "Attachment Added",
    actor: "PMC Inspector",
    actorRole: "PMC",
    timestamp: "2024-05-15T05:10:00.000Z",
    details: "Uploaded Room_12_Photo_Front.jpg as supporting evidence.",
  },
  {
    id: "hist-4",
    action: "Comment Added",
    actor: "L&T Construction",
    actorRole: "Contractor",
    timestamp: "2024-05-15T06:00:00.000Z",
    details: "Contractor acknowledged the issue and proposed corrective action.",
  },
  {
    id: "hist-5",
    action: "Review Assigned",
    actor: "Alpha PGMC",
    actorRole: "PGMC",
    timestamp: "2024-05-16T04:15:00.000Z",
    details: "Issue assigned for PGMC verification after contractor resubmission.",
  },
]

function buildDefaultFieldDetails(
  issue: CampIssue,
): IssueFieldInformationDetails {
  return {
    sectionPath: issue.fieldSection,
    fieldName: issue.fieldSection,
    fieldType: "Text / Compliance Check",
    validationRule: "Must meet applicable labor welfare standards.",
    dataSource: `${issue.submissionNo} (${issue.submissionVersion})`,
    lastUpdatedAt: issue.raisedAt,
    comparisons: [
      {
        label: issue.fieldSection,
        submittedValue: "As submitted",
        requiredValue: "As per guidelines",
        isCompliant:
          issue.status === "resolved" ||
          issue.status === "closed" ||
          issue.status === "CLOSED",
      },
    ],
    relatedFields: [
      { label: "Submission", value: `${issue.submissionNo} (${issue.submissionVersion})` },
      { label: "Raised By", value: issue.raisedBy },
      { label: "Issue Description", value: issue.description },
    ],
  }
}

function buildDefaultResolution(issue: CampIssue): IssueResolutionDetails {
  return {
    resolutionStatus:
      issue.status === "resolved"
        ? "Resolved"
        : issue.status === "closed" || issue.status === "CLOSED"
          ? "Closed"
          : "Under Review",
    proposedAction: "Contractor to review and respond with corrective measures.",
    targetCompletionDate: "—",
    contractorResponse: "Pending contractor response.",
    pmcReviewComment: `Issue logged by ${issue.raisedBy} for review.`,
    pgmcComment: "Verification pending.",
    comments: [
      {
        id: `comment-${issue.id}-1`,
        authorName: issue.raisedBy,
        authorRole: issue.raisedBy,
        timestamp: issue.raisedAt,
        message: issue.description,
        type: issue.raisedBy === "Contractor" ? "contractor" : "pmc",
      },
    ],
  }
}

function buildDefaultAttachments(issue: CampIssue): IssueAttachment[] {
  return [
    {
      id: `att-${issue.id}-1`,
      name: `${issue.issueId}_Reference.pdf`,
      category: "document",
      fileType: "PDF",
      sizeLabel: "640 KB",
      uploadedBy: issue.raisedBy,
      uploadedAt: issue.raisedAt,
    },
  ]
}

function buildDefaultHistory(issue: CampIssue): IssueHistoryEntry[] {
  return [
    {
      id: `hist-${issue.id}-1`,
      action: "Issue Created",
      actor: issue.raisedBy,
      actorRole: issue.raisedBy,
      timestamp: issue.raisedAt,
      details: `${issue.issueId} created for ${issue.fieldSection}.`,
    },
    {
      id: `hist-${issue.id}-2`,
      action: "Status Updated",
      actor: "System",
      actorRole: "System",
      timestamp: issue.raisedAt,
      details: `Status set to ${issue.status.replace("_", " ")}.`,
    },
  ]
}

const ISSUE_0012_DETAILS: Omit<IssueDetailsViewModel, "issue"> = {
  category: "Accommodation / Rooms",
  issueType: "Non Compliance",
  severity: "high",
  locationBlock: "Block A",
  roomItem: "Room No. 12",
  expectedStandard: "Minimum room size should be 8ft x 10ft (80 Sq. Ft.)",
  actualObserved: "Room size is 6ft x 8ft (48 Sq. Ft.)",
  referenceClause: "As per Labor Welfare Guidelines - Section 5.2.1",
  raisedByLabel: "PMC",
  status: "open",
  priority: "high",
  statusSteps: [
    {
      id: "raised",
      title: "Issue Raised",
      description: "Raised by PMC on 15 May 2024, 10:20 AM",
      status: "completed",
      tone: "danger",
    },
    {
      id: "acknowledged",
      title: "Contractor Acknowledged",
      description: "Acknowledged by Contractor on 15 May 2024, 11:30 AM",
      status: "completed",
      tone: "warning",
    },
    {
      id: "verification",
      title: "Under Verification",
      description: "Verification by PGMC pending",
      status: "current",
      tone: "info",
    },
    {
      id: "pgmc",
      title: "PGMC Verification",
      description: "Pending",
      status: "pending",
      tone: "neutral",
    },
    {
      id: "authority",
      title: "Authority Approval",
      description: "Pending",
      status: "pending",
      tone: "neutral",
    },
  ],
  fieldInfo: {
    section: "Amenities",
    field: "Accommodation - Room Size",
    submittedValue: "6ft x 8ft (48 Sq. Ft.)",
    requiredStandard: "8ft x 10ft (80 Sq. Ft.)",
    complianceLabel: "Non Compliant",
    isCompliant: false,
  },
  fieldInformationDetails: ISSUE_0012_FIELD_DETAILS,
  resolutionDetails: ISSUE_0012_RESOLUTION,
  attachments: ISSUE_0012_ATTACHMENTS,
  history: ISSUE_0012_HISTORY,
  submittedDataPreview: [
    { label: "Block", value: "A" },
    { label: "Room No.", value: "12" },
    { label: "Room Size", value: "6ft x 8ft" },
    { label: "Area", value: "48 Sq. Ft." },
    { label: "Capacity", value: "4 Workers" },
    { label: "Ventilation", value: "Available" },
    { label: "Lighting", value: "Available" },
  ],
  summaryAlert:
    "The submitted room size (48 Sq. Ft.) does not meet the minimum required standard (80 Sq. Ft.) as per the labor welfare guidelines. This may lead to overcrowding and non compliance.",
  imageUrl:
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
}

const PRESET_BY_ISSUE_ID: Record<string, Omit<IssueDetailsViewModel, "issue">> = {
  "ISS-0012": ISSUE_0012_DETAILS,
}

function buildDefaultDetails(issue: CampIssue): Omit<IssueDetailsViewModel, "issue"> {
  return {
    category: issue.fieldSection,
    issueType: "Non Compliance",
    severity: issue.priority,
    locationBlock: "Not specified",
    roomItem: "Not specified",
    expectedStandard: "Refer to applicable labor welfare guidelines.",
    actualObserved: issue.description,
    referenceClause: "Labor Welfare Guidelines",
    raisedByLabel: issue.raisedBy,
    status: issue.status,
    priority: issue.priority,
    statusSteps: [
      {
        id: "raised",
        title: "Issue Raised",
        description: `Raised by ${issue.raisedBy}`,
        status: "completed",
        tone: "danger",
      },
      {
        id: "review",
        title: "Under Review",
        description: "Pending verification",
        status: "current",
        tone: "info",
      },
      {
        id: "resolution",
        title: "Resolution",
        description: "Pending",
        status: "pending",
        tone: "neutral",
      },
    ],
    fieldInfo: {
      section: issue.fieldSection,
      field: issue.fieldSection,
      submittedValue: "Not available",
      requiredStandard: "As per guidelines",
      complianceLabel:
        issue.status === "resolved" || issue.status === "CLOSED"
          ? "Compliant"
          : "Non Compliant",
      isCompliant:
        issue.status === "resolved" ||
        issue.status === "closed" ||
        issue.status === "CLOSED",
    },
    fieldInformationDetails: buildDefaultFieldDetails(issue),
    resolutionDetails: buildDefaultResolution(issue),
    attachments: buildDefaultAttachments(issue),
    history: buildDefaultHistory(issue),
    submittedDataPreview: [
      { label: "Submission", value: `${issue.submissionNo} (${issue.submissionVersion})` },
      { label: "Field / Section", value: issue.fieldSection },
      { label: "Raised By", value: issue.raisedBy },
    ],
    summaryAlert: issue.description,
  }
}

export function getMockIssueDetails(issue: CampIssue): IssueDetailsViewModel {
  const base = PRESET_BY_ISSUE_ID[issue.issueId] ?? buildDefaultDetails(issue)

  const preset: Omit<IssueDetailsViewModel, "issue"> = (() => {
    // If the issue already carries workflow artifacts (session-backed), prefer them
    // for the tabs so the UI becomes functional.
    const hasWorkflow =
      Boolean(issue.comments?.length) ||
      Boolean(issue.attachments?.length) ||
      Boolean(issue.history?.length) ||
      Boolean(issue.contractorResponses?.length) ||
      Boolean(issue.verifications)

    if (!hasWorkflow) {
      return base
    }

    const attachments =
      issue.attachments?.map((att) => ({
        id: att.id,
        name: att.name,
        category: (att.type === "image" ? "photo" : "document") as
          | "photo"
          | "document"
          | "report",
        fileType: att.type === "image" ? "Image" : "Document",
        sizeLabel: "—",
        uploadedBy: String(att.uploadedByRole),
        uploadedAt: att.uploadedAt,
      })) ?? base.attachments

    const comments = [
      ...(issue.contractorResponses ?? []).map((r) => ({
        id: r.id,
        authorName: "Contractor",
        authorRole: "Contractor",
        timestamp: r.createdAt,
        message: r.message,
        type: "contractor" as const,
      })),
      ...(issue.comments ?? []).map((c) => ({
        id: c.id,
        authorName: c.createdByRole,
        authorRole: c.createdByRole,
        timestamp: c.createdAt,
        message: c.message,
        type:
          c.createdByRole === "CONTRACTOR"
            ? ("contractor" as const)
            : c.createdByRole === "PMC"
              ? ("pmc" as const)
              : c.createdByRole === "PGMC"
                ? ("pgmc" as const)
                : c.createdByRole === "AUTHORITY"
                  ? ("authority" as const)
                  : ("system" as const),
      })),
    ]

    const latestResponse = issue.contractorResponses?.at(-1)
    const resolutionDetails = {
      ...base.resolutionDetails,
      contractorResponse: latestResponse?.message ?? base.resolutionDetails.contractorResponse,
      pmcReviewComment: issue.verifications?.pmc.comment ?? base.resolutionDetails.pmcReviewComment,
      pgmcComment: issue.verifications?.pgmc.comment ?? base.resolutionDetails.pgmcComment,
      comments,
    }

    const history =
      issue.history?.map((h) => ({
        id: h.id,
        action:
          h.type === "ISSUE_RAISED"
            ? "Issue Raised"
            : h.type === "CONTRACTOR_RESPONDED"
              ? "Contractor Responded"
              : h.type === "MARKED_READY_FOR_VERIFICATION"
                ? "Marked ready for verification"
                : h.type === "VERIFICATION_APPROVED"
                  ? `${h.stage} Approved`
                  : h.type === "VERIFICATION_REJECTED"
                    ? `${h.stage} Rejected`
                    : h.type === "ATTACHMENT_ADDED"
                      ? "Attachment Added"
                      : h.type === "COMMENT_ADDED"
                        ? "Comment Added"
                        : "Status Updated",
        actor: h.createdByRole,
        actorRole: h.createdByRole,
        timestamp: h.createdAt,
        details:
          h.comment ??
          (h.toStatus ? `Status → ${h.toStatus}` : `Updated by ${h.createdByRole}`),
      })) ?? base.history

    return {
      ...base,
      attachments,
      resolutionDetails,
      history,
    }
  })()

  return {
    issue,
    ...preset,
  }
}
