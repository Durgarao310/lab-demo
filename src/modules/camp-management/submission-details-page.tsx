import { SubmissionDetailsContent } from "@/modules/camp-management/components/submissions/page/submission-details-content"
import { SubmissionDetailsHeader } from "@/modules/camp-management/components/submissions/page/submission-details-header"
import { IssueDetailsDialog } from "@/modules/camp-management/components/issues/issue-details-dialog"
import { useSubmissionDetails } from "@/modules/camp-management/hooks/use-submission-details"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  campDetailsPath,
  CAMP_MANAGEMENT_PATH,
} from "@/modules/camp-management/routes"
import { useSetBreadcrumbTrail } from "@/providers/breadcrumb-provider"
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
  const state = useSubmissionDetails(campId, submissionId)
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
        />
      )

    case "error":
      return (
        <SubmissionDetailsEmptyState
          title="Unable to load submission"
          description={state.message}
          icon={AlertCircleIcon}
          backHref={campId ? campDetailsPath(campId) : CAMP_MANAGEMENT_PATH}
        />
      )

    case "success":
      return (
        <>
          <div className="min-w-0 space-y-4">
            <SubmissionDetailsHeader data={state.data} />
            <SubmissionDetailsContent
              data={state.data}
              onViewIssue={(issue) => {
                setSelectedIssue(issue)
                setIssueDialogOpen(true)
              }}
            />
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
    <div className="min-w-0 space-y-4">
      <Skeleton className="h-9 w-full max-w-2xl" />
      <Skeleton className="h-4 w-full max-w-xl" />
      <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Skeleton className="h-[420px] rounded-xl" />
        <Skeleton className="h-[420px] rounded-xl" />
      </div>
    </div>
  )
}

function SubmissionDetailsEmptyState({
  title,
  description,
  icon: Icon = SearchIcon,
  backHref,
}: {
  title: string
  description: string
  icon?: typeof SearchIcon
  backHref: string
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
        <Link to={backHref}>Back to camp</Link>
      </Button>
    </Empty>
  )
}
