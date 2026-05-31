import { SubmissionDetailsContent } from "@/modules/camp-management/components/submissions/page/submission-details-content"
import { SubmissionDetailsHeader } from "@/modules/camp-management/components/submissions/page/submission-details-header"
import { IssueDetailsDialog } from "@/modules/camp-management/components/issues/issue-details-dialog"
import {
  DEFAULT_SUBMISSION_SECTION_SLUG,
  isValidSubmissionSectionSlug,
  submissionSectionSlugToId,
} from "@/modules/camp-management/config/submission-section-routes.config"
import { isFreshDraftSectionEnabled } from "@/modules/camp-management/data/fresh-submission-data-store"
import { isFreshSubmission } from "@/modules/camp-management/data/fresh-submission-registry"
import { useSubmissionDetails } from "@/modules/camp-management/hooks/use-submission-details"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import { useCampRoutes } from "@/providers/camp-routes-provider"
import { useSetBreadcrumbTrail } from "@/providers/breadcrumb-provider"
import { AlertCircleIcon, SearchIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { Link, Navigate, useLocation, useParams } from "react-router"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"

const CAMP_DETAILS_SECTION_ID = "camp-details-camp"

export function SubmissionDetailsPage() {
  const { campId, submissionId, section: sectionSlug } = useParams<{
    campId: string
    submissionId: string
    section: string
  }>()
  const {
    campsListPath,
    campDetailsPath,
    submissionDetailsSectionPath,
  } = useCampRoutes()
  const state = useSubmissionDetails(campId, submissionId)
  const location = useLocation()
  const createState = location.state as
    | {
        fromCreate?: boolean
        submissionNo?: string
        isNewDraft?: boolean
      }
    | null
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

  if (!campId || !submissionId) {
    return <Navigate to={campsListPath} replace />
  }

  if (!isValidSubmissionSectionSlug(sectionSlug)) {
    return (
      <Navigate
        to={submissionDetailsSectionPath(
          campId,
          submissionId,
          DEFAULT_SUBMISSION_SECTION_SLUG,
        )}
        replace
      />
    )
  }

  const activeSectionId = submissionSectionSlugToId(sectionSlug)!

  switch (state.status) {
    case "idle":
    case "loading":
      return <SubmissionDetailsLoadingState />

    case "not-found":
      return (
        <SubmissionDetailsEmptyState
          title="Submission not found"
          description="The submission you are looking for does not exist or may have been removed."
          backHref={campDetailsPath(campId)}
        />
      )

    case "error":
      return (
        <SubmissionDetailsEmptyState
          title="Unable to load submission"
          description={state.message}
          icon={AlertCircleIcon}
          backHref={campDetailsPath(campId)}
        />
      )

    case "success": {
      const isFreshDraft = isFreshSubmission(state.data.submission.submissionNo)

      if (
        isFreshDraft &&
        activeSectionId !== CAMP_DETAILS_SECTION_ID &&
        !isFreshDraftSectionEnabled(activeSectionId)
      ) {
        return (
          <Navigate
            to={submissionDetailsSectionPath(
              campId,
              submissionId,
              DEFAULT_SUBMISSION_SECTION_SLUG,
            )}
            replace
            state={location.state}
          />
        )
      }

      return (
        <>
          <div className="min-w-0 space-y-4">
            {createState?.fromCreate || isFreshDraft ? (
              <SubmissionWizardBanner
                submissionNo={
                  createState?.submissionNo ?? state.data.submission.submissionNo
                }
                isNewDraft={createState?.isNewDraft ?? isFreshDraft}
              />
            ) : null}
            <SubmissionDetailsHeader data={state.data} />
            <SubmissionDetailsContent
              data={state.data}
              campId={campId}
              submissionId={submissionId}
              activeSectionSlug={sectionSlug}
              activeSectionId={activeSectionId}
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
}

function SubmissionWizardBanner({
  submissionNo,
  isNewDraft,
}: {
  submissionNo: string
  isNewDraft?: boolean
}) {
  return (
    <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm">
      <p className="font-medium">Multi-step submission wizard</p>
      <p className="mt-0.5 text-muted-foreground">
        {isNewDraft
          ? `New submission ${submissionNo} — use the enabled sections in the navigation to keep building this draft.`
          : `Continue ${submissionNo}.`}{" "}
        More sections will unlock in follow-up rollout steps.
      </p>
    </div>
  )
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
