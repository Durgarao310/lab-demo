import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { BORDER_DIRECTION_LABELS } from "@/components/map/constants"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionCampDetailsIssues } from "@/modules/camp-management/data/mock-submission-camp-details-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import {
  FACILITY_STATUS_LABELS,
  type SubmissionCampDetails,
} from "@/modules/camp-management/types/submission-camp-details"
import { cn } from "@/lib/utils"

export function SubmissionCampDetailsPanel({
  campDetails,
  submissionNo,
  focusIssues,
  onViewIssue,
}: {
  campDetails: SubmissionCampDetails
  submissionNo: string
  focusIssues?: boolean
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionCampDetailsIssues(submissionNo)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{campDetails.name}</h3>
          <p className="text-sm text-muted-foreground">
            ICamp submitted details for this submission.
          </p>
        </div>
        {campDetails.status ? (
          <Badge variant="outline">
            {FACILITY_STATUS_LABELS[campDetails.status]}
          </Badge>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        <DetailPill label="Camp Name" value={campDetails.name} />
        <DetailPill label="Code" value={campDetails.code ?? "—"} />
        <DetailPill label="Location" value={campDetails.locationLabel} />
        <DetailPill label="Zone" value={campDetails.zone} />
        <DetailPill label="Village" value={campDetails.village} />
        <DetailPill label="Contractor" value={campDetails.contractorName} />
        <DetailPill label="PMC" value={campDetails.pmcNames.join(", ")} />
        <DetailPill label="PGMC" value={campDetails.pgmcNames.join(", ")} />
        <DetailPill label="Area" value={campDetails.areaLabel} />
        <DetailPill
          label="Authorised"
          value={campDetails.isAuthorised ? "Yes" : "No"}
        />
        <DetailPill
          label="Issues"
          value={campDetails.issueCount.toString()}
          danger={campDetails.issueCount > 0}
        />
      </div>

      <section className="space-y-2">
        <h4 className="text-sm font-semibold">Contact Person</h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <DetailPill label="Name" value={campDetails.contactPerson.name} />
          <DetailPill
            label="Mobile"
            value={campDetails.contactPerson.mobileNumber}
          />
          <DetailPill
            label="Alternate Mobile"
            value={campDetails.contactPerson.alternateMobileNumber ?? "—"}
          />
          <DetailPill
            label="Email"
            value={campDetails.contactPerson.email ?? "—"}
          />
          <DetailPill
            label="Designation"
            value={campDetails.contactPerson.designation ?? "—"}
          />
        </div>
      </section>

      {campDetails.documentURL ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Authorisation Document
          </p>
          <a
            href={campDetails.documentURL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-sm text-primary underline-offset-4 hover:underline"
          >
            View document
          </a>
        </div>
      ) : null}

      <section className="space-y-2">
        <h4 className="text-sm font-semibold">Borders</h4>
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Direction</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campDetails.borders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={2}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No borders submitted.
                  </TableCell>
                </TableRow>
              ) : (
                campDetails.borders.map((border) => (
                  <TableRow key={border.direction}>
                    <TableCell className="font-medium">
                      {BORDER_DIRECTION_LABELS[border.direction]}
                    </TableCell>
                    <TableCell>{border.description}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </section>

      {campDetails.landmarks && campDetails.landmarks.length > 0 ? (
        <section className="space-y-2">
          <h4 className="text-sm font-semibold">Landmarks</h4>
          <div className="space-y-2">
            {campDetails.landmarks.map((landmark) => (
              <article
                key={landmark.name}
                className="rounded-lg border bg-muted/20 px-3 py-2"
              >
                <p className="text-sm font-medium">{landmark.name}</p>
                {landmark.description ? (
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {landmark.description}
                  </p>
                ) : null}
                {landmark.locationLabel ? (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Location: {landmark.locationLabel}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <SubmissionSubmittedImages images={campDetails.images} />

      {campDetails.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById("camp-details-issues")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {campDetails.issueCount} issue
          {campDetails.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      <div id="camp-details-issues">
        <SubmissionBlockIssuesSection
          blockName={campDetails.name}
          issues={issues}
          focusOnMount={focusIssues}
          onViewIssue={onViewIssue}
        />
      </div>
    </div>
  )
}

function DetailPill({
  label,
  value,
  danger,
}: {
  label: string
  value: string
  danger?: boolean
}) {
  return (
    <div className="rounded-lg border bg-muted/20 px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>
        {value}
      </p>
    </div>
  )
}
