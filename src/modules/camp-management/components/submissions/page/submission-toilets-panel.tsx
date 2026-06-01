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
  TOILET_TYPE_LABELS,
  type SubmissionToiletRow,
} from "@/modules/camp-management/types/submission-sanitation"
import { cn } from "@/lib/utils"

export function SubmissionToiletsPanel({
  isFreshDraft = false,
  toilets,
  onEditToilet,
  onViewToilet,
  onViewToiletIssues,
}: {
  isFreshDraft?: boolean
  toilets: SubmissionToiletRow[]
  onEditToilet?: (toiletId: string) => void
  onViewToilet?: (toiletId: string) => void
  onViewToiletIssues?: (toiletId: string) => void
}) {
  const totalIssues = toilets.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Toilets</h3>
        <p className="text-sm text-muted-foreground">
          IToilet facilities submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Toilets" value={toilets.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        ) : null}
        <SummaryPill
          label="Western"
          value={toilets.filter((item) => item.type === "western").length.toString()}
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
            {toilets.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No toilets submitted.
                </TableCell>
              </TableRow>
            ) : (
              toilets.map((toilet) => (
                <TableRow
                  key={toilet.id}
                  className={cn(onViewToilet && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewToilet?.(toilet.id)}
                >
                  <TableCell className="font-medium">{toilet.code}</TableCell>
                  <TableCell>{TOILET_TYPE_LABELS[toilet.type]}</TableCell>
                  <TableCell>{toilet.areaLabel}</TableCell>
                  <TableCell>{FACILITY_STATUS_LABELS[toilet.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={toilet.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {toilet.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewToiletIssues?.(toilet.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {toilet.issueCount}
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
                      onEdit={onEditToilet ? () => onEditToilet(toilet.id) : undefined}
                      onView={onViewToilet ? () => onViewToilet(toilet.id) : undefined}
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
