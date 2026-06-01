import { Badge } from "@/components/ui/badge"
import { SubmissionFieldReviewActions } from "@/modules/camp-management/components/submissions/page/submission-field-review-actions"
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
} from "@/modules/camp-management/types/submission-availability-component"

export function SubmissionAvailabilityComponentCard({
  title,
  component,
  extraFields = [],
  fieldIssues = [],
  canViewIssues = false,
  canRaiseIssue = false,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  title: string
  component:
    | SubmissionAvailabilityComponent
    | SubmissionAvailabilityComponentWithCount
  extraFields?: { label: string; value: string }[]
  fieldIssues?: CampIssue[]
  canViewIssues?: boolean
  canRaiseIssue?: boolean
  onRaiseIssue?: () => void
  onViewFieldIssues?: () => void
}) {
  return (
    <article className="rounded-md border px-3 py-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">{title}</span>
        <div className="flex shrink-0 items-center gap-1.5">
          <SubmissionFieldReviewActions
            issueCount={fieldIssues.length}
            canViewIssues={canViewIssues}
            canRaiseIssue={canRaiseIssue}
            onRaiseIssue={onRaiseIssue}
            onViewIssues={onViewFieldIssues}
          />
          <Badge
            variant="outline"
            className={
              component.available
                ? "h-5 border-emerald-200 bg-emerald-50 px-1.5 text-[11px] text-emerald-700"
                : "h-5 border-red-200 bg-red-50 px-1.5 text-[11px] text-red-700"
            }
          >
            {component.available ? "Yes" : "No"}
          </Badge>
        </div>
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
        {extraFields.map((field) => (
          <span key={field.label} className="text-muted-foreground">
            <span className="font-medium text-foreground">{field.label}:</span>{" "}
            {field.value}
          </span>
        ))}
        {"count" in component ? (
          <span className="text-muted-foreground">
            <span className="font-medium text-foreground">Count:</span>{" "}
            {component.count}
          </span>
        ) : null}
        <span className="min-w-0 flex-1 truncate text-muted-foreground">
          <span className="font-medium text-foreground">Remark:</span>{" "}
          {component.remark || "—"}
        </span>
        <SubmissionImageThumbnails images={component.images} max={2} />
      </div>
    </article>
  )
}
