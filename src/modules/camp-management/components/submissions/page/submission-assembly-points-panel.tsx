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
  type SubmissionAssemblyPointRow,
} from "@/modules/camp-management/types/submission-safety"
import { cn } from "@/lib/utils"

export function SubmissionAssemblyPointsPanel({
  assemblyPoints,
  isFreshDraft = false,
  onEditAssemblyPoint,
  onViewAssemblyPoint,
  onViewAssemblyPointIssues,
}: {
  assemblyPoints: SubmissionAssemblyPointRow[]
  isFreshDraft?: boolean
  onEditAssemblyPoint?: (id: string) => void
  onViewAssemblyPoint?: (id: string) => void
  onViewAssemblyPointIssues?: (id: string) => void
}) {
  const totalIssues = assemblyPoints.reduce((sum, item) => sum + item.issueCount, 0)
  const totalCapacity = assemblyPoints.reduce((sum, item) => sum + item.capacity, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Assembly Points</h3>
        <p className="text-sm text-muted-foreground">
          IAssemblyPoint facilities submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Points" value={assemblyPoints.length.toString()} />
        <SummaryPill label="Capacity" value={totalCapacity.toString()} />
        {!isFreshDraft ? (
          <SummaryPill label="Issues" value={totalIssues.toString()} danger={totalIssues > 0} />
        ) : null}
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {!isFreshDraft ? <TableHead>Issues</TableHead> : null}
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {assemblyPoints.length === 0 ? (
              <TableRow>
                <TableCell colSpan={isFreshDraft ? 6 : 7} className="h-24 text-center text-muted-foreground">
                  No assembly points submitted.
                </TableCell>
              </TableRow>
            ) : (
              assemblyPoints.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(onViewAssemblyPoint && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewAssemblyPoint?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{item.locationLabel}</TableCell>
                  <TableCell>{item.capacity}</TableCell>
                  <TableCell>{ACTIVE_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button type="button" className="inline-flex" onClick={(e) => { e.stopPropagation(); onViewAssemblyPointIssues?.(item.id) }}>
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
                      onEdit={onEditAssemblyPoint ? () => onEditAssemblyPoint(item.id) : undefined}
                      onView={onViewAssemblyPoint ? () => onViewAssemblyPoint(item.id) : undefined}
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
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
