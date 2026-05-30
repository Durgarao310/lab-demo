export type IssueFieldDetail = {
  label: string
  value: string
}

export type IssueFieldComparison = {
  label: string
  submittedValue: string
  requiredValue: string
  isCompliant: boolean
}

export type IssueFieldInformationDetails = {
  sectionPath: string
  fieldName: string
  fieldType: string
  validationRule: string
  dataSource: string
  lastUpdatedAt: string
  comparisons: IssueFieldComparison[]
  relatedFields: IssueFieldDetail[]
}

export type IssueComment = {
  id: string
  authorName: string
  authorRole: string
  timestamp: string
  message: string
  type: "contractor" | "pmc" | "pgmc" | "authority" | "system"
}

export type IssueResolutionDetails = {
  resolutionStatus: string
  proposedAction: string
  targetCompletionDate: string
  contractorResponse: string
  pmcReviewComment: string
  pgmcComment: string
  comments: IssueComment[]
}

export type IssueAttachment = {
  id: string
  name: string
  category: "photo" | "document" | "report"
  fileType: string
  sizeLabel: string
  uploadedBy: string
  uploadedAt: string
}

export type IssueHistoryEntry = {
  id: string
  action: string
  actor: string
  actorRole: string
  timestamp: string
  details: string
}
