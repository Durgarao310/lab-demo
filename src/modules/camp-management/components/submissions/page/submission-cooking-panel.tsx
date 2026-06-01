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
  FOOD_FACILITY_TYPE_LABELS,
  type SubmissionCookingRow,
} from "@/modules/camp-management/types/submission-food"
import { cn } from "@/lib/utils"

export function SubmissionCookingPanel({
  cookingAreas,
  isFreshDraft = false,
  onEditCooking,
  onViewCooking,
  onViewCookingIssues,
}: {
  cookingAreas: SubmissionCookingRow[]
  isFreshDraft?: boolean
  onEditCooking?: (id: string) => void
  onViewCooking?: (cookingId: string) => void
  onViewCookingIssues?: (cookingId: string) => void
}) {
  const totalIssues = cookingAreas.reduce(
    (sum, item) => sum + item.issueCount,
    0,
  )

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Cooking</h3>
        <p className="text-sm text-muted-foreground">
          ICooking facilities submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Areas" value={cookingAreas.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill label="Issues" value={totalIssues.toString()} danger={totalIssues > 0} />
        ) : null}
        <SummaryPill
          label="Enclosed"
          value={cookingAreas.filter((item) => item.type === "enclosed").length.toString()}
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
            {cookingAreas.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No cooking areas submitted.
                </TableCell>
              </TableRow>
            ) : (
              cookingAreas.map((area) => (
                <TableRow
                  key={area.id}
                  className={cn(onViewCooking && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewCooking?.(area.id)}
                >
                  <TableCell className="font-medium">{area.code}</TableCell>
                  <TableCell>{FOOD_FACILITY_TYPE_LABELS[area.type]}</TableCell>
                  <TableCell>{area.areaLabel}</TableCell>
                  <TableCell>{FACILITY_STATUS_LABELS[area.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={area.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {area.issueCount > 0 ? (
                        <button type="button" className="inline-flex" onClick={(event) => { event.stopPropagation(); onViewCookingIssues?.(area.id) }}>
                          <Badge variant="outline" className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100">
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
                      onEdit={onEditCooking ? () => onEditCooking(area.id) : undefined}
                      onView={onViewCooking ? () => onViewCooking(area.id) : undefined}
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
