import {
  Building2Icon,
  ClipboardListIcon,
  DropletsIcon,
  FileCheckIcon,
  HeartPulseIcon,
  HomeIcon,
  ShieldIcon,
  UsersIcon,
  UtensilsCrossedIcon,
  WavesIcon,
} from "lucide-react"
import { getMockCampIssuesData } from "@/modules/camp-management/data/mock-camp-issues-data"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type {
  SubmissionComplianceField,
  SubmissionPageViewModel,
  SubmissionSectionContent,
  SubmissionSectionNavItem,
} from "@/modules/camp-management/types/submission-page"

type BuildOptions = {
  campId: string
  campName: string
  campCode: string
  projectName: string
  contractorName: string
  submission: CampSubmission
}

const SECTION_NAV: SubmissionSectionNavItem[] = [
  {
    id: "camp-details",
    number: 1,
    title: "Camp Details",
    status: "completed",
    icon: ClipboardListIcon,
  },
  {
    id: "amenities",
    number: 2,
    title: "Amenities",
    status: "in_progress",
    icon: HomeIcon,
  },
  {
    id: "blocks",
    number: 3,
    title: "Blocks",
    status: "completed",
    icon: Building2Icon,
  },
  {
    id: "sanitation",
    number: 4,
    title: "Sanitation",
    status: "completed",
    icon: DropletsIcon,
  },
  {
    id: "safety",
    number: 5,
    title: "Safety & Fire",
    status: "completed",
    icon: ShieldIcon,
  },
  {
    id: "water",
    number: 6,
    title: "Water Supply",
    status: "completed",
    icon: WavesIcon,
  },
  {
    id: "kitchen",
    number: 7,
    title: "Kitchen & Dining",
    status: "completed",
    icon: UtensilsCrossedIcon,
  },
  {
    id: "medical",
    number: 8,
    title: "Medical",
    status: "completed",
    icon: HeartPulseIcon,
  },
  {
    id: "staff",
    number: 9,
    title: "Staff & Labour",
    status: "pending",
    icon: UsersIcon,
  },
  {
    id: "declaration",
    number: 10,
    title: "Declaration",
    status: "pending",
    icon: FileCheckIcon,
  },
]

const FIELD_ISSUE_IDS: Record<string, string> = {
  "room-size": "issue-c1-12",
}

function pickLinkedIssue(issueId: string, issues: CampIssue[]) {
  const issue = issues.find((item) => item.id === issueId)

  if (!issue) {
    return undefined
  }

  return {
    id: issue.id,
    issueId: issue.issueId,
    status: issue.status,
  }
}

function enrichSectionContent(
  content: SubmissionSectionContent,
  relatedIssues: CampIssue[],
): SubmissionSectionContent {
  return {
    ...content,
    fields: content.fields.map((field) => ({
      ...field,
      showImage: field.showImage ?? content.id === "amenities",
      linkedIssue:
        field.linkedIssue ??
        (FIELD_ISSUE_IDS[field.id]
          ? pickLinkedIssue(FIELD_ISSUE_IDS[field.id], relatedIssues)
          : undefined),
    })),
  }
}

const AMENITIES_FIELDS: SubmissionComplianceField[] = [
  {
    id: "room-size",
    label: "Accommodation - Room Size",
    submittedValue: "8 ft x 8 ft (48 Sq. Ft.)",
    requiredStandard: "8 ft x 10 ft (80 Sq. Ft.)",
    compliance: "non_compliant",
    imageTone: "room",
  },
  {
    id: "room-capacity",
    label: "Accommodation - Capacity",
    submittedValue: "4 Workers",
    requiredStandard: "4 Workers",
    compliance: "compliant",
    imageTone: "room",
  },
  {
    id: "dining-hall",
    label: "Common Amenities - Dining Hall",
    submittedValue: "Yes",
    requiredStandard: "Yes",
    compliance: "compliant",
    imageTone: "facility",
  },
  {
    id: "drinking-water",
    label: "Drinking Water",
    submittedValue: "Yes",
    requiredStandard: "Yes",
    compliance: "compliant",
    imageTone: "water",
  },
  {
    id: "toilets",
    label: "Common Amenities - Toilets",
    submittedValue: "15",
    requiredStandard: "12",
    compliance: "compliant",
    imageTone: "facility",
  },
  {
    id: "first-aid",
    label: "First Aid Room",
    submittedValue: "Yes",
    requiredStandard: "Yes",
    compliance: "compliant",
    imageTone: "medical",
  },
]

const AMENITIES_CONTENT: SubmissionSectionContent = {
  id: "amenities",
  title: "2. Amenities",
  description:
    "Accommodation capacity, common facilities, and supporting amenities submitted by the contractor.",
  fields: AMENITIES_FIELDS,
}

function buildDefaultSectionFields(
  section: SubmissionSectionNavItem,
  options: BuildOptions,
): SubmissionComplianceField[] {
  return [
    {
      id: `${section.id}-summary`,
      label: `${section.title} - Summary`,
      submittedValue: "Submitted",
      requiredStandard: "Required",
      compliance: section.status === "completed" ? "compliant" : "na",
      showImage: false,
    },
    {
      id: `${section.id}-camp`,
      label: "Camp Reference",
      submittedValue: options.campName,
      requiredStandard: options.campCode,
      compliance: "compliant",
      showImage: false,
    },
    {
      id: `${section.id}-version`,
      label: "Submission Version",
      submittedValue: options.submission.version,
      requiredStandard: options.submission.submissionNo,
      compliance: "compliant",
      showImage: false,
    },
  ]
}

function buildSectionContentMap(
  options: BuildOptions,
): Record<string, SubmissionSectionContent> {
  const map: Record<string, SubmissionSectionContent> = {
    amenities: AMENITIES_CONTENT,
    "camp-details": {
      id: "camp-details",
      title: "1. Camp Details",
      description: "Basic camp identity, location, and organizational mapping.",
      fields: [
        {
          id: "camp-name",
          label: "Camp Name",
          submittedValue: options.campName,
          requiredStandard: "As per registration",
          compliance: "compliant",
          imageTone: "general",
        },
        {
          id: "camp-code",
          label: "Camp Code",
          submittedValue: options.campCode,
          requiredStandard: "Unique camp identifier",
          compliance: "compliant",
          imageTone: "general",
        },
        {
          id: "project",
          label: "Project",
          submittedValue: options.projectName,
          requiredStandard: "Mapped project",
          compliance: "compliant",
          imageTone: "general",
        },
        {
          id: "contractor",
          label: "Contractor",
          submittedValue: options.contractorName,
          requiredStandard: "Registered contractor",
          compliance: "compliant",
          imageTone: "general",
        },
        {
          id: "zone",
          label: "Zone",
          submittedValue: "Zone A",
          requiredStandard: "Zone A",
          compliance: "compliant",
          imageTone: "general",
        },
        {
          id: "village",
          label: "Village",
          submittedValue: "Thulluru",
          requiredStandard: "As per site location",
          compliance: "compliant",
          imageTone: "general",
        },
      ],
    },
  }

  for (const section of SECTION_NAV) {
    if (!map[section.id]) {
      map[section.id] = {
        id: section.id,
        title: `${section.number}. ${section.title}`,
        description: `${section.title} information submitted as part of ${options.submission.submissionNo}.`,
        fields: buildDefaultSectionFields(section, options),
      }
    }
  }

  return map
}

const DOCUMENTS = [
  {
    id: "doc-1",
    name: "Submission_Form_V5.pdf",
    category: "document" as const,
    fileType: "PDF",
    sizeLabel: "2.1 MB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:45:00.000Z",
  },
  {
    id: "doc-2",
    name: "Camp_Layout_Plan.pdf",
    category: "document" as const,
    fileType: "PDF",
    sizeLabel: "1.8 MB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:46:00.000Z",
  },
  {
    id: "doc-3",
    name: "Room_Photos_Block_A.zip",
    category: "photo" as const,
    fileType: "ZIP",
    sizeLabel: "4.5 MB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:48:00.000Z",
  },
  {
    id: "doc-4",
    name: "Compliance_Checklist.xlsx",
    category: "report" as const,
    fileType: "XLSX",
    sizeLabel: "620 KB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:50:00.000Z",
  },
  {
    id: "doc-5",
    name: "Contractor_Declaration.pdf",
    category: "document" as const,
    fileType: "PDF",
    sizeLabel: "480 KB",
    uploadedBy: "L&T Construction",
    uploadedAt: "2024-05-15T10:52:00.000Z",
  },
]

export function getMockSubmissionPageData(
  options: BuildOptions,
): SubmissionPageViewModel {
  const relatedIssues =
    options.submission.submissionNo === "SUB-0005"
      ? getMockCampIssuesData(options.campId).issues.filter(
          (issue) => issue.submissionNo === "SUB-0005",
        )
      : []

  const completedSections = SECTION_NAV.filter(
    (section) => section.status === "completed",
  ).length

  const sectionContentById = Object.fromEntries(
    Object.entries(buildSectionContentMap(options)).map(([id, content]) => [
      id,
      enrichSectionContent(content, relatedIssues),
    ]),
  )

  return {
    submission: options.submission,
    campId: options.campId,
    campName: options.campName,
    campCode: options.campCode,
    projectName: options.projectName,
    contractorName: options.contractorName,
    lastUpdatedBy: options.submission.submittedByRole,
    lastUpdatedAt: options.submission.submittedAt,
    completedSections,
    totalSections: SECTION_NAV.length,
    approvalCompletedSteps: 2,
    approvalTotalSteps: 4,
    sectionNav: SECTION_NAV,
    sectionContentById,
    relatedIssues,
    documents: DOCUMENTS,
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
  }
}
