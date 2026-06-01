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
  FACILITY_STATUS_LABELS,
  WASHING_TYPE_LABELS,
  type SubmissionWashingAreaRow,
} from "@/modules/camp-management/types/submission-sanitation"
import { cn } from "@/lib/utils"

export function SubmissionWashingAreasPanel({
  isFreshDraft = false,
  washingAreas,
  onEditWashingArea,
  onViewWashingArea,
  onViewWashingAreaIssues,
}: {
  isFreshDraft?: boolean
  washingAreas: SubmissionWashingAreaRow[]
  onEditWashingArea?: (id: string) => void
  onViewWashingArea?: (washingId: string) => void
  onViewWashingAreaIssues?: (washingId: string) => void
}) {
  const totalIssues = washingAreas.reduce(
    (sum, item) => sum + item.issueCount,
    0,
  )

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Washing Areas</h3>
        <p className="text-sm text-muted-foreground">
          IWashing facilities submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Areas" value={washingAreas.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        ) : null}
        <SummaryPill
          label="Open"
          value={washingAreas.filter((item) => item.type === "open").length.toString()}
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
            {washingAreas.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No washing areas submitted.
                </TableCell>
              </TableRow>
            ) : (
              washingAreas.map((area) => (
                <TableRow
                  key={area.id}
                  className={cn(
                    onViewWashingArea && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewWashingArea?.(area.id)}
                >
                  <TableCell className="font-medium">{area.code}</TableCell>
                  <TableCell>{WASHING_TYPE_LABELS[area.type]}</TableCell>
                  <TableCell>{area.areaLabel}</TableCell>
                  <TableCell>{FACILITY_STATUS_LABELS[area.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={area.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {area.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewWashingAreaIssues?.(area.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {area.issueCount}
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
                      onEdit={onEditWashingArea ? () => onEditWashingArea(area.id) : undefined}
                      onView={onViewWashingArea ? () => onViewWashingArea(area.id) : undefined}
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
