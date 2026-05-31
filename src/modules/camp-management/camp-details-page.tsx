import { CampDetailsHeader } from "@/modules/camp-management/components/camp-details-header"
import { CampDetailsSummaryCards } from "@/modules/camp-management/components/camp-details-summary-cards"
import { CampDetailsTabs } from "@/modules/camp-management/components/camp-details-tabs"
import { useCampDetails } from "@/modules/camp-management/hooks/use-camp-details"
import { CAMP_MANAGEMENT_PATH } from "@/modules/camp-management/routes"
import { useSetBreadcrumbTrail } from "@/providers/breadcrumb-provider"
import { AlertCircleIcon, SearchIcon } from "lucide-react"
import { useMemo } from "react"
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

export function CampDetailsPage() {
  const { campId } = useParams<{ campId: string }>()
  const state = useCampDetails(campId)

  const breadcrumbItems = useMemo(
    () => [{ id: "camp-details", title: "Camp Details" }],
    [],
  )

  useSetBreadcrumbTrail(breadcrumbItems)

  switch (state.status) {
    case "idle":
    case "loading":
      return <CampDetailsLoadingState />

    case "not-found":
      return (
        <CampDetailsEmptyState
          title="Camp not found"
          description="The camp you are looking for does not exist or may have been removed."
        />
      )

    case "error":
      return (
        <CampDetailsEmptyState
          title="Unable to load camp"
          description={state.message}
          icon={AlertCircleIcon}
        />
      )

    case "success":
      return (
        <div className="min-w-0 space-y-4">
          <CampDetailsHeader details={state.data} />
          <CampDetailsSummaryCards summary={state.data.summary} />
          <CampDetailsTabs details={state.data} />
        </div>
      )
  }
}

function CampDetailsLoadingState() {
  return (
    <div className="min-w-0 space-y-6">
      <div className="space-y-4">
        <Skeleton className="h-9 w-72" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-36" />
          <Skeleton className="h-9 w-28" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-28 w-full rounded-xl" />
        ))}
      </div>

      <Skeleton className="h-10 w-full max-w-xl" />
      <Skeleton className="h-[520px] w-full rounded-xl" />
    </div>
  )
}

function CampDetailsEmptyState({
  title,
  description,
  icon: Icon = SearchIcon,
}: {
  title: string
  description: string
  icon?: typeof SearchIcon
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
        <Link to={CAMP_MANAGEMENT_PATH}>Back to camp management</Link>
      </Button>
    </Empty>
  )
}
