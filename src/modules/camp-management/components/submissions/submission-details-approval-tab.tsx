import { CheckIcon } from "lucide-react"
import { IssueDetailsSection } from "@/modules/camp-management/components/issues/issue-details-sections"
import type { SubmissionDetailsViewModel } from "@/modules/camp-management/types/submission-details"
import type { ApprovalFlowStep } from "@/modules/camp-management/types/camp-submissions"
import { cn } from "@/lib/utils"

export type SubmissionDetailsApprovalTabProps = {
  details: SubmissionDetailsViewModel
}

export function SubmissionDetailsApprovalTab({
  details,
}: SubmissionDetailsApprovalTabProps) {
  return (
    <IssueDetailsSection title="Approval Flow">
      <SubmissionApprovalTimeline steps={details.approvalFlow} />
    </IssueDetailsSection>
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
