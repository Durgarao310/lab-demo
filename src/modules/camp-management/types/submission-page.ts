import type { ApprovalFlowStep, CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { CampIssue, IssueStatus } from "@/modules/camp-management/types/camp-issues"
import type { LucideIcon } from "lucide-react"

export type SubmissionSectionStatus = "completed" | "in_progress" | "pending"

export type SubmissionSectionNavItem = {
  id: string
  number: number
  title: string
  status: SubmissionSectionStatus
  icon?: LucideIcon
}

export type SubmissionComplianceStatus = "compliant" | "non_compliant" | "na"

export type SubmissionFieldLinkedIssue = {
  id: string
  issueId: string
  status: IssueStatus
}

export type SubmissionComplianceField = {
  id: string
  label: string
  submittedValue: string
  requiredStandard: string
  compliance: SubmissionComplianceStatus
  imageTone?: "room" | "facility" | "water" | "medical" | "general"
  showImage?: boolean
  linkedIssue?: SubmissionFieldLinkedIssue
}

export type SubmissionSectionContent = {
  id: string
  title: string
  description: string
  fields: SubmissionComplianceField[]
}

export type SubmissionAttachment = {
  id: string
  name: string
  category: "document" | "photo" | "report"
  fileType: string
  sizeLabel: string
  uploadedBy: string
  uploadedAt: string
}

export type SubmissionPageViewModel = {
  submission: CampSubmission
  campId: string
  campName: string
  campCode: string
  projectName: string
  contractorName: string
  lastUpdatedBy: string
  lastUpdatedAt: string
  completedSections: number
  totalSections: number
  approvalCompletedSteps: number
  approvalTotalSteps: number
  sectionNav: SubmissionSectionNavItem[]
  sectionContentById: Record<string, SubmissionSectionContent>
  relatedIssues: CampIssue[]
  approvalFlow: ApprovalFlowStep[]
  documents: SubmissionAttachment[]
}
