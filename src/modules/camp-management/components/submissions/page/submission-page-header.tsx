import {
  BriefcaseBusinessIcon,
  ChevronDownIcon,
  DownloadIcon,
  HashIcon,
  TentIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { SubmissionPageViewModel } from "@/modules/camp-management/types/submission-page"
import {
  formatSubmissionStatus,
  getSubmissionStatusBadgeClassName,
  getSubmissionStatusBadgeVariant,
} from "@/modules/camp-management/utils/format-submission-status"
import { cn } from "@/lib/utils"

export type SubmissionPageHeaderProps = {
  data: SubmissionPageViewModel
}

export function SubmissionPageHeader({ data }: SubmissionPageHeaderProps) {
  const { submission } = data
  const statusLabel =
    submission.status === "under_review"
      ? "In Progress"
      : formatSubmissionStatus(submission.status)

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {data.campName} – Submission # {submission.submissionNo} (
              {submission.version})
            </h1>
            <Badge
              variant={getSubmissionStatusBadgeVariant(submission.status)}
              className={cn(
                submission.status === "under_review" &&
                  "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300",
                getSubmissionStatusBadgeClassName(submission.status),
              )}
            >
              {statusLabel}
            </Badge>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <MetaItem icon={HashIcon} label="Camp Code" value={data.campCode} />
            <MetaItem icon={TentIcon} label="Project" value={data.projectName} />
            <MetaItem
              icon={BriefcaseBusinessIcon}
              label="Contractor"
              value={data.contractorName}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline">
            <DownloadIcon />
            Download PDF
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button">
                Actions
                <ChevronDownIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit submission</DropdownMenuItem>
              <DropdownMenuItem>Submit for review</DropdownMenuItem>
              <DropdownMenuItem>Export data</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </section>
  )
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof HashIcon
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
