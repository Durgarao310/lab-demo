import type { UserRole } from "@/types/auth"
import {
  buildFieldSection,
  type FieldIssueContext,
} from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue, IssueRaisedBy } from "@/modules/camp-management/types/camp-issues"

export type ReviewerFieldHandlers = {
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}

export function canViewFieldIssues(role?: UserRole) {
  return (
    role === "CONTRACTOR" ||
    role === "PMC" ||
    role === "PGMC" ||
    role === "AUTHORITY" ||
    role === "SUPER_ADMIN"
  )
}

export function canRaiseFieldIssues(role?: UserRole) {
  return (
    role === "PMC" ||
    role === "PGMC" ||
    role === "AUTHORITY" ||
    role === "SUPER_ADMIN"
  )
}

export function userRoleToIssueRaisedBy(role?: UserRole): IssueRaisedBy | undefined {
  switch (role) {
    case "PMC":
      return "PMC"
    case "PGMC":
      return "PGMC"
    case "AUTHORITY":
    case "SUPER_ADMIN":
      return "Authority"
    default:
      return undefined
  }
}

export function filterIssuesForField(
  recordIssues: CampIssue[],
  fieldSection: string,
) {
  return recordIssues.filter((issue) => issue.fieldSection === fieldSection)
}

/** Record/section summary fields — show counts only, no raise/view actions. */
export function isSummaryOnlyFieldLabel(fieldLabel: string) {
  return fieldLabel === "Issues"
}

export function reviewerFieldRowProps(
  recordIssues: CampIssue[],
  sectionGroup: string,
  recordName: string,
  fieldLabel: string,
  handlers: ReviewerFieldHandlers,
) {
  const fieldSection = buildFieldSection(sectionGroup, recordName, fieldLabel)
  const fieldIssues = filterIssuesForField(recordIssues, fieldSection)
  const canView = canViewFieldIssues(handlers.userRole)
  const canRaise = canRaiseFieldIssues(handlers.userRole)
  const issueActionsEnabled = !isSummaryOnlyFieldLabel(fieldLabel)

  return {
    userRole: handlers.userRole,
    fieldIssues,
    canViewIssues: issueActionsEnabled && canView,
    canRaiseIssue: issueActionsEnabled && canRaise,
    onRaiseIssue:
      issueActionsEnabled && canRaise && handlers.onRaiseIssue
      ? () =>
          handlers.onRaiseIssue!({
            fieldLabel,
            fieldSection,
            sectionGroup,
            recordName,
          })
      : undefined,
    onViewFieldIssues:
      issueActionsEnabled && canView && handlers.onViewFieldIssues
        ? () => handlers.onViewFieldIssues!(fieldSection, fieldLabel, fieldIssues)
        : undefined,
  }
}
