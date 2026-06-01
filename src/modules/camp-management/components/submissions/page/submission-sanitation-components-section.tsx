import { SubmissionAvailabilityComponentCard } from "@/modules/camp-management/components/submissions/page/submission-availability-component-card"
import {
  reviewerFieldRowProps,
  type ReviewerFieldHandlers,
} from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
} from "@/modules/camp-management/types/submission-availability-component"

export function SubmissionSanitationComponentsSection({
  title,
  fields,
  components,
  extraFieldsByKey,
  sectionGroup,
  recordName,
  recordIssues = [],
  reviewerHandlers,
}: {
  title: string
  fields: readonly { key: string; label: string; schemaEntity: string }[]
  components: Record<
    string,
    SubmissionAvailabilityComponent | SubmissionAvailabilityComponentWithCount
  >
  extraFieldsByKey?: Record<string, { label: string; value: string }[]>
  sectionGroup?: string
  recordName?: string
  recordIssues?: CampIssue[]
  reviewerHandlers?: ReviewerFieldHandlers
}) {
  return (
    <section className="space-y-2">
      <h4 className="text-sm font-semibold">{title}</h4>
      <div className="grid gap-2 lg:grid-cols-2">
        {fields.map(({ key, label }) => {
          const reviewProps =
            sectionGroup && recordName && reviewerHandlers?.userRole
              ? reviewerFieldRowProps(
                  recordIssues,
                  sectionGroup,
                  recordName,
                  label,
                  reviewerHandlers,
                )
              : null

          return (
            <SubmissionAvailabilityComponentCard
              key={key}
              title={label}
              component={components[key]}
              extraFields={extraFieldsByKey?.[key]}
              fieldIssues={reviewProps?.fieldIssues}
              canViewIssues={reviewProps?.canViewIssues}
              canRaiseIssue={reviewProps?.canRaiseIssue}
              onRaiseIssue={reviewProps?.onRaiseIssue}
              onViewFieldIssues={reviewProps?.onViewFieldIssues}
            />
          )
        })}
      </div>
    </section>
  )
}
