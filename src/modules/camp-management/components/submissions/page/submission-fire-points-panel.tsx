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
  ACTIVE_STATUS_LABELS,
  type SubmissionFirePointRow,
} from "@/modules/camp-management/types/submission-safety"
import { cn } from "@/lib/utils"

export function SubmissionFirePointsPanel({
  firePoints,
  isFreshDraft = false,
  onEditFirePoint,
  onViewFirePoint,
  onViewFirePointIssues,
}: {
  firePoints: SubmissionFirePointRow[]
  isFreshDraft?: boolean
  onEditFirePoint?: (id: string) => void
  onViewFirePoint?: (firePointId: string) => void
  onViewFirePointIssues?: (firePointId: string) => void
}) {
  const totalIssues = firePoints.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Fire Points</h3>
        <p className="text-sm text-muted-foreground">
          IFirePoint facilities submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Points" value={firePoints.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill label="Issues" value={totalIssues.toString()} danger={totalIssues > 0} />
        ) : null}
        <SummaryPill
          label="Active"
          value={firePoints.filter((item) => item.status === "active").length.toString()}
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {!isFreshDraft ? <TableHead>Issues</TableHead> : null}
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {firePoints.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 4 : 5}
                  className="h-24 text-center text-muted-foreground"
                >
                  No fire points submitted.
                </TableCell>
              </TableRow>
            ) : (
              firePoints.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    onViewFirePoint && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewFirePoint?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{ACTIVE_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button type="button" className="inline-flex" onClick={(event) => { event.stopPropagation(); onViewFirePointIssues?.(item.id) }}>
                          <Badge variant="outline" className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100">
                            {item.issueCount}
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
                      onEdit={onEditFirePoint ? () => onEditFirePoint(item.id) : undefined}
                      onView={onViewFirePoint ? () => onViewFirePoint(item.id) : undefined}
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
