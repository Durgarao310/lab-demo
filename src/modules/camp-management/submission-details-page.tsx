import { SubmissionDataPanel } from "@/modules/camp-management/components/submissions/page/submission-data-panel"
import { SubmissionPageHeader } from "@/modules/camp-management/components/submissions/page/submission-page-header"
import { SubmissionPageSummaryCards } from "@/modules/camp-management/components/submissions/page/submission-page-summary-cards"
import { IssueDetailsDialog } from "@/modules/camp-management/components/issues/issue-details-dialog"
import { useSubmissionPage } from "@/modules/camp-management/hooks/use-submission-page"
import {
  campDetailsPath,
  CAMP_MANAGEMENT_PATH,
} from "@/modules/camp-management/routes"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import { useSetBreadcrumbTrail } from "@/providers/breadcrumb-provider"
import { formatDisplayDateTime } from "@/platform/shared/utils/format-date"
import { AlertCircleIcon, SearchIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { Link, useParams } from "react-router"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"

export function SubmissionDetailsPage() {
  const { campId, submissionId } = useParams<{
    campId: string
    submissionId: string
  }>()
  const state = useSubmissionPage(campId, submissionId)
  const [selectedIssue, setSelectedIssue] = useState<CampIssue | null>(null)
  const [issueDialogOpen, setIssueDialogOpen] = useState(false)

  const breadcrumbItems = useMemo(
    () => [
      {
        id: "camp-details",
        title: "Camp Details",
        path: campId ? campDetailsPath(campId) : undefined,
      },
      { id: "submission-details", title: "Submission Details" },
    ],
    [campId],
  )

  useSetBreadcrumbTrail(breadcrumbItems)

  switch (state.status) {
    case "idle":
    case "loading":
      return <SubmissionDetailsLoadingState />

    case "not-found":
      return (
        <SubmissionDetailsEmptyState
          title="Submission not found"
          description="The submission you are looking for does not exist or may have been removed."
          backHref={campId ? campDetailsPath(campId) : CAMP_MANAGEMENT_PATH}
          backLabel={
            campId ? "Back to camp details" : "Back to camp management"
          }
        />
      )

    case "error":
      return (
        <SubmissionDetailsEmptyState
          title="Unable to load submission"
          description={state.message}
          icon={AlertCircleIcon}
          backHref={campId ? campDetailsPath(campId) : CAMP_MANAGEMENT_PATH}
          backLabel={
            campId ? "Back to camp details" : "Back to camp management"
          }
        />
      )

    case "success":
      return (
        <>
          <div className="min-w-0 space-y-6">
            <SubmissionPageHeader data={state.data} />
            <SubmissionPageSummaryCards data={state.data} />
            <SubmissionDataPanel
              data={state.data}
              onViewIssue={(issueId) => {
                const issue = state.data.relatedIssues.find(
                  (item) => item.id === issueId,
                )

                if (!issue) {
                  return
                }

                setSelectedIssue(issue)
                setIssueDialogOpen(true)
              }}
            />
            <p className="text-xs text-muted-foreground">
              Last updated by {state.data.lastUpdatedBy} on{" "}
              {formatDisplayDateTime(state.data.lastUpdatedAt)}
            </p>
          </div>

          <IssueDetailsDialog
            issue={selectedIssue}
            open={issueDialogOpen}
            onOpenChange={(open) => {
              setIssueDialogOpen(open)
              if (!open) {
                setSelectedIssue(null)
              }
            }}
          />
        </>
      )
  }
}

function SubmissionDetailsLoadingState() {
  return (
    <div className="min-w-0 space-y-6">
      <div className="space-y-4">
        <Skeleton className="h-9 w-full max-w-3xl" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-9 w-28" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-28 w-full rounded-xl" />
        ))}
      </div>

      <Skeleton className="h-[560px] w-full rounded-xl" />
    </div>
  )
}

function SubmissionDetailsEmptyState({
  title,
  description,
  icon: Icon = SearchIcon,
  backHref,
  backLabel,
}: {
  title: string
  description: string
  icon?: typeof SearchIcon
  backHref: string
  backLabel: string
}) {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      <Button asChild variant="outline">
        <Link to={backHref}>{backLabel}</Link>
      </Button>
    </Empty>
  )
}
