import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { SubmissionTableRowActions } from "@/modules/camp-management/components/submissions/page/submission-table-row-actions"
import {
  BATHROOM_TYPE_LABELS,
  FACILITY_STATUS_LABELS,
  type SubmissionBathroomRow,
} from "@/modules/camp-management/types/submission-sanitation"
import { cn } from "@/lib/utils"

export function SubmissionBathroomsPanel({
  bathrooms,
  isFreshDraft = false,
  onEditBathroom,
  onViewBathroom,
  onViewBathroomIssues,
}: {
  bathrooms: SubmissionBathroomRow[]
  isFreshDraft?: boolean
  onEditBathroom?: (bathroomId: string) => void
  onViewBathroom?: (bathroomId: string) => void
  onViewBathroomIssues?: (bathroomId: string) => void
}) {
  const totalIssues = bathrooms.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Bathrooms</h3>
        <p className="text-sm text-muted-foreground">
          IBathroom facilities submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Bathrooms" value={bathrooms.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        ) : null}
        <SummaryPill
          label="Enclosed"
          value={bathrooms.filter((item) => item.type === "enclosed").length.toString()}
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Area</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {!isFreshDraft ? <TableHead>Issues</TableHead> : null}
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {bathrooms.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No bathrooms submitted.
                </TableCell>
              </TableRow>
            ) : (
              bathrooms.map((bathroom) => (
                <TableRow
                  key={bathroom.id}
                  className={cn(
                    onViewBathroom && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewBathroom?.(bathroom.id)}
                >
                  <TableCell className="font-medium">{bathroom.code}</TableCell>
                  <TableCell>{BATHROOM_TYPE_LABELS[bathroom.type]}</TableCell>
                  <TableCell>{bathroom.areaLabel}</TableCell>
                  <TableCell>{FACILITY_STATUS_LABELS[bathroom.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={bathroom.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {bathroom.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewBathroomIssues?.(bathroom.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {bathroom.issueCount}
                          </Badge>
                        </button>
                      ) : (
                        "0"
                      )}
                    </TableCell>
                  ) : null}
                  <TableCell>
                    <SubmissionTableRowActions
                      showEdit={isFreshDraft}
                      onEdit={onEditBathroom ? () => onEditBathroom(bathroom.id) : undefined}
                      onView={onViewBathroom ? () => onViewBathroom(bathroom.id) : undefined}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function SummaryPill({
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
