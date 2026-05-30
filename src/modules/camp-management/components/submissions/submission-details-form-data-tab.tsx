import { Badge } from "@/components/ui/badge"
import {
  IssueDetailsInfoGrid,
  IssueDetailsSection,
} from "@/modules/camp-management/components/issues/issue-details-sections"
import type { SubmissionDetailsViewModel } from "@/modules/camp-management/types/submission-details"

export type SubmissionDetailsFormDataTabProps = {
  details: SubmissionDetailsViewModel
}

export function SubmissionDetailsFormDataTab({
  details,
}: SubmissionDetailsFormDataTabProps) {
  return (
    <div className="space-y-6">
      {details.sections.map((section) => (
        <IssueDetailsSection key={section.id} title={section.title}>
          <IssueDetailsInfoGrid
            items={section.fields.map((field) => ({
              label: field.label,
              value:
                field.compliance ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{field.value}</span>
                    <ComplianceBadge compliance={field.compliance} />
                  </div>
                ) : (
                  field.value
                ),
            }))}
          />
        </IssueDetailsSection>
      ))}
    </div>
  )
}

function ComplianceBadge({
  compliance,
}: {
  compliance: "compliant" | "non_compliant" | "na"
}) {
  if (compliance === "na") {
    return <Badge variant="outline">N/A</Badge>
  }

  return (
    <Badge
      variant="outline"
      className={
        compliance === "compliant"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-red-200 bg-red-50 text-red-700"
      }
    >
      {compliance === "compliant" ? "Compliant" : "Non Compliant"}
    </Badge>
  )
}
