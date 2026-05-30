import { CheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  IssueDetailsInfoGrid,
  IssueDetailsSection,
} from "@/modules/camp-management/components/issues/issue-details-sections"
import type { SubmissionDetailsViewModel } from "@/modules/camp-management/types/submission-details"
import type { ApprovalFlowStep } from "@/modules/camp-management/types/camp-submissions"
import { cn } from "@/lib/utils"

export type SubmissionDetailsOverviewTabProps = {
  details: SubmissionDetailsViewModel
}

export function SubmissionDetailsOverviewTab({
  details,
}: SubmissionDetailsOverviewTabProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-6">
        <IssueDetailsSection title="Submission Summary">
          <IssueDetailsInfoGrid
            fullWidthLabels={["Review Notes"]}
            items={[
              { label: "Camp Name", value: details.campName },
              { label: "Camp Code", value: details.campCode },
              { label: "Project", value: details.projectName },
              { label: "Contractor", value: details.contractorName },
              {
                label: "Compliance Score",
                value: (
                  <span
                    className={cn(
                      details.complianceScore >= 80
                        ? "text-emerald-600"
                        : details.complianceScore >= 60
                          ? "text-orange-600"
                          : "text-red-600",
                    )}
                  >
                    {details.complianceScore}%
                  </span>
                ),
              },
              { label: "Open Issues", value: details.submission.issueCount },
              { label: "Review Notes", value: details.reviewNotes },
            ]}
          />
        </IssueDetailsSection>

        <IssueDetailsSection title="Section Compliance Snapshot">
          <div className="grid gap-3 sm:grid-cols-2">
            {details.sections.map((section) => {
              const nonCompliant = section.fields.filter(
                (field) => field.compliance === "non_compliant",
              ).length

              return (
                <div
                  key={section.id}
                  className="rounded-lg border bg-muted/10 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">{section.title}</p>
                    <Badge
                      variant="outline"
                      className={
                        nonCompliant > 0
                          ? "border-orange-200 bg-orange-50 text-orange-700"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                      }
                    >
                      {nonCompliant > 0
                        ? `${nonCompliant} issue${nonCompliant === 1 ? "" : "s"}`
                        : "Compliant"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {section.fields.length} fields submitted
                  </p>
                </div>
              )
            })}
          </div>
        </IssueDetailsSection>
      </div>

      <IssueDetailsSection title="Approval Flow">
        <SubmissionApprovalTimeline steps={details.approvalFlow} />
      </IssueDetailsSection>
    </div>
  )
}

function SubmissionApprovalTimeline({ steps }: { steps: ApprovalFlowStep[] }) {
  return (
    <ol className="space-y-0">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1

        return (
          <li key={step.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              {step.status === "completed" ? (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <CheckIcon className="size-4" />
                </span>
              ) : step.status === "current" ? (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {index + 1}
                </span>
              ) : (
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-muted text-xs font-semibold text-muted-foreground">
                  {index + 1}
                </span>
              )}
              {!isLast ? <span className="my-1 w-px flex-1 bg-border" /> : null}
            </div>
            <div className={cn("min-w-0 pb-5", isLast && "pb-0")}>
              <p className="text-sm font-medium">{step.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {step.timestampLabel}
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
