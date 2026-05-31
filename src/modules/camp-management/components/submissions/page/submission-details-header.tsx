import {
  BriefcaseBusinessIcon,
  CalendarIcon,
  TentIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"
import {
  formatSubmissionStatus,
  getSubmissionStatusBadgeClassName,
} from "@/modules/camp-management/utils/format-submission-status"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"

export function SubmissionDetailsHeader({
  data,
}: {
  data: SubmissionDetailsPageViewModel
}) {
  const { submission } = data
  const statusLabel =
    submission.status === "under_review"
      ? "Under Review"
      : formatSubmissionStatus(submission.status)

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Submission # {submission.submissionNo}
        </h1>
        <Badge
          variant="outline"
          className="border-violet-200 bg-violet-50 text-violet-700"
        >
          {submission.version}
        </Badge>
        <Badge
          variant="outline"
          className={getSubmissionStatusBadgeClassName(submission.status)}
        >
          {statusLabel}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <MetaItem icon={TentIcon} label="Camp" value={data.campName} />
        <MetaItem
          icon={BriefcaseBusinessIcon}
          label="Contractor"
          value={data.contractorName}
        />
        <MetaItem
          icon={CalendarIcon}
          label="Submitted On"
          value={formatDisplayDateTime(submission.submittedAt)}
        />
      </div>
    </section>
  )
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof TentIcon
  label: string
  value: string
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-4 shrink-0" />
      <span>
        {label}: <span className="font-medium text-foreground">{value}</span>
      </span>
    </span>
  )
}
