import { CampDetailsSummaryCards } from "@/modules/camp-management/components/camp-details-summary-cards"
import { useCampDetails } from "@/modules/camp-management/hooks/use-camp-details"
import { ContractorCampDetailsHeader } from "@/modules/contractor/components/contractor-camp-details-header"
import { ContractorCampDetailsTabs } from "@/modules/contractor/components/contractor-camp-details-tabs"
import { CONTRACTOR_DASHBOARD_PATH } from "@/modules/contractor/routes"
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

export function ContractorCampDetailsPage() {
  const { campId } = useParams<{ campId: string }>()
  const state = useCampDetails(campId)

  const breadcrumbItems = useMemo(
    () => [{ id: "camp-details", title: "Camp details" }],
    [],
  )

  useSetBreadcrumbTrail(breadcrumbItems)

  switch (state.status) {
    case "idle":
    case "loading":
      return <ContractorCampDetailsLoadingState />

    case "not-found":
      return (
        <ContractorCampDetailsEmptyState
          title="Camp not found"
          description="This camp is not assigned to your contractor account."
        />
      )

    case "error":
      return (
        <ContractorCampDetailsEmptyState
          title="Unable to load camp"
          description={state.message}
          icon={AlertCircleIcon}
        />
      )

    case "success":
      return (
        <div className="min-w-0 space-y-4">
          <ContractorCampDetailsHeader details={state.data} />
          <CampDetailsSummaryCards summary={state.data.summary} />
          <ContractorCampDetailsTabs details={state.data} />
        </div>
      )
  }
}

function ContractorCampDetailsLoadingState() {
  return (
    <div className="min-w-0 space-y-6">
      <Skeleton className="h-9 w-72" />
      <Skeleton className="h-4 w-full max-w-2xl" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-28 w-full rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-[520px] w-full rounded-xl" />
    </div>
  )
}

function ContractorCampDetailsEmptyState({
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
        <Link to={CONTRACTOR_DASHBOARD_PATH}>Back to dashboard</Link>
      </Button>
    </Empty>
  )
}
