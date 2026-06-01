import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  Building2Icon,
  ExternalLinkIcon,
  FileTextIcon,
  HashIcon,
  LandmarkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TentIcon,
  UserIcon,
  type LucideIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TableEmptyState } from "@/components/ui/table-empty-state"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BORDER_DIRECTION_LABELS } from "@/components/map/constants"
import { CampDetailsInfoCard } from "@/modules/camp-management/components/camp-details-info-card"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import {
  FACILITY_STATUS_LABELS,
  type SubmissionCampDetails,
} from "@/modules/camp-management/types/submission-camp-details"
import type { SubmissionCampBorderSide } from "@/modules/camp-management/types/submission-camp-details"
import {
  formatCampStatus,
  getCampStatusBadgeClassName,
  getCampStatusBadgeVariant,
} from "@/modules/camp/utils/format-camp-status"
import { cn } from "@/lib/utils"

const BORDER_DIRECTION_ICONS: Record<
  SubmissionCampBorderSide["direction"],
  { icon: LucideIcon; className: string }
> = {
  north: {
    icon: ArrowUpIcon,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  south: {
    icon: ArrowDownIcon,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  east: {
    icon: ArrowRightIcon,
    className: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  west: {
    icon: ArrowLeftIcon,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
}

export function SubmissionCampDetailsPanel({
  campDetails,
}: {
  campDetails: SubmissionCampDetails
  submissionNo?: string
  focusIssues?: boolean
}) {
  const status = campDetails.status

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Building2Icon className="size-5" />
          </div>
          <div className="min-w-0 space-y-1">
            <h3 className="text-lg font-semibold tracking-tight">{campDetails.name}</h3>
            <p className="text-sm text-muted-foreground">
              ICamp submitted details for this submission
              {campDetails.code ? (
                <>
                  {" "}
                  · <span className="font-medium text-foreground">{campDetails.code}</span>
                </>
              ) : null}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {status ? (
            <Badge
              variant={getCampStatusBadgeVariant(status)}
              className={cn(getCampStatusBadgeClassName(status))}
            >
              {FACILITY_STATUS_LABELS[status]}
            </Badge>
          ) : null}
          <Badge
            variant="outline"
            className={cn(
              campDetails.isAuthorised
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
                : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-500/30 dark:bg-slate-500/10 dark:text-slate-400",
            )}
          >
            <ShieldCheckIcon className="size-3" />
            {campDetails.isAuthorised ? "Authorised" : "Not Authorised"}
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <CampDetailsInfoCard
          className="xl:col-span-2"
          title="Camp Information"
          columns={2}
          fields={[
            { icon: TentIcon, label: "Camp Name", value: campDetails.name },
            { icon: HashIcon, label: "Code", value: campDetails.code ?? "—" },
            {
              icon: MapPinIcon,
              label: "Location",
              value: campDetails.locationLabel,
            },
            { icon: MapPinIcon, label: "Zone", value: campDetails.zone },
            { icon: MapPinIcon, label: "Village", value: campDetails.village },
            {
              icon: MapPinIcon,
              label: "Area",
              value: campDetails.areaLabel,
            },
            {
              icon: ShieldCheckIcon,
              label: "Status",
              value: status ? (
                <Badge
                  variant={getCampStatusBadgeVariant(status)}
                  className={cn(getCampStatusBadgeClassName(status))}
                >
                  {formatCampStatus(status)}
                </Badge>
              ) : (
                "—"
              ),
            },
          ]}
        />

        <CampDetailsInfoCard
          title="Stakeholders"
          fields={[
            {
              icon: Building2Icon,
              label: "Contractor",
              value: campDetails.contractorName,
            },
            {
              icon: Building2Icon,
              label: "PMC",
              value: campDetails.pmcNames.join(", ") || "—",
            },
            {
              icon: Building2Icon,
              label: "PGMC",
              value: campDetails.pgmcNames.join(", ") || "—",
            },
          ]}
        />
      </div>

      <CampDetailsInfoCard
        title="Contact Person"
        columns={2}
        fields={[
          {
            icon: UserIcon,
            label: "Name",
            value: campDetails.contactPerson.name,
          },
          {
            icon: PhoneIcon,
            label: "Mobile",
            value: campDetails.contactPerson.mobileNumber,
          },
          {
            icon: PhoneIcon,
            label: "Alternate Mobile",
            value: campDetails.contactPerson.alternateMobileNumber ?? "—",
          },
          {
            icon: MailIcon,
            label: "Email",
            value: campDetails.contactPerson.email ?? "—",
          },
          {
            icon: UserIcon,
            label: "Designation",
            value: campDetails.contactPerson.designation ?? "—",
          },
        ]}
      />

      {campDetails.documentURL ? (
        <Card className="shadow-sm">
          <CardHeader className="border-b pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <div className="flex size-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <FileTextIcon className="size-4" />
              </div>
              Authorisation Document
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <Button variant="outline" size="sm" asChild>
              <a
                href={campDetails.documentURL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLinkIcon />
                View document
              </a>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <Card className="shadow-sm">
        <CardHeader className="border-b pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="flex size-8 items-center justify-center rounded-lg bg-slate-500/10 text-slate-600 dark:text-slate-400">
              <MapPinIcon className="size-4" />
            </div>
            Borders
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0 pt-0">
          <div className="overflow-hidden rounded-b-xl">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-36">Direction</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campDetails.borders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={2} className="h-auto p-0">
                      <TableEmptyState
                        icon={MapPinIcon}
                        title="No Borders Submitted"
                        description="Border descriptions will appear here once submitted."
                      />
                    </TableCell>
                  </TableRow>
                ) : (
                  campDetails.borders.map((border) => {
                    const directionVisual = BORDER_DIRECTION_ICONS[border.direction]
                    const DirectionIcon = directionVisual.icon

                    return (
                      <TableRow key={border.direction}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "flex size-7 shrink-0 items-center justify-center rounded-md",
                                directionVisual.className,
                              )}
                            >
                              <DirectionIcon className="size-3.5" />
                            </span>
                            <span className="font-medium">
                              {BORDER_DIRECTION_LABELS[border.direction]}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {border.description}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {campDetails.landmarks && campDetails.landmarks.length > 0 ? (
        <Card className="shadow-sm">
          <CardHeader className="border-b pb-3">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <LandmarkIcon className="size-4" />
              </div>
              Landmarks
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 pt-4 sm:grid-cols-2">
            {campDetails.landmarks.map((landmark) => (
              <article
                key={landmark.name}
                className="rounded-lg border bg-muted/20 p-3"
              >
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <LandmarkIcon className="size-3.5" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold">{landmark.name}</p>
                    {landmark.description ? (
                      <p className="text-sm text-muted-foreground">
                        {landmark.description}
                      </p>
                    ) : null}
                    {landmark.locationLabel ? (
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPinIcon className="size-3 shrink-0" />
                        {landmark.locationLabel}
                      </p>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </CardContent>
        </Card>
      ) : null}

      {campDetails.images.length > 0 ? (
        <Card className="shadow-sm">
          <CardHeader className="border-b pb-3">
            <CardTitle className="text-base font-semibold">Submitted Images</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <SubmissionSubmittedImages
              title=""
              images={campDetails.images}
            />
          </CardContent>
        </Card>
      ) : null}
    </div>
  )
}
