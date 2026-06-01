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
  PEST_CONTROL_STATUS_LABELS,
  PEST_CONTROL_TYPE_LABELS,
  type SubmissionPestControlRow,
} from "@/modules/camp-management/types/submission-other-facilities"
import { cn } from "@/lib/utils"

export function SubmissionPestControlsPanel({
  isFreshDraft = false,
  pestControls,
  onEditPestControl,
  onViewPestControl,
  onViewPestControlIssues,
}: {
  isFreshDraft?: boolean
  pestControls: SubmissionPestControlRow[]
  onEditPestControl?: (id: string) => void
  onViewPestControl?: (pestControlId: string) => void
  onViewPestControlIssues?: (pestControlId: string) => void
}) {
  const totalIssues = pestControls.reduce(
    (sum, item) => sum + item.issueCount,
    0,
  )

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Pest Control</h3>
        <p className="text-sm text-muted-foreground">
          IPestControl records submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryPill label="Records" value={pestControls.length.toString()} />
        {isFreshDraft ? null : (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        )}
        <SummaryPill
          label="Completed"
          value={
            pestControls
              .filter((item) => item.status === "completed")
              .length.toString()
          }
        />
        <SummaryPill
          label="Scheduled"
          value={
            pestControls
              .filter((item) => item.status === "scheduled")
              .length.toString()
          }
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Scheduled</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {isFreshDraft ? null : <TableHead>Issues</TableHead>}
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {pestControls.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 6 : 7}
                  className="h-24 text-center text-muted-foreground"
                >
                  No pest control records submitted.
                </TableCell>
              </TableRow>
            ) : (
              pestControls.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    onViewPestControl && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewPestControl?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{PEST_CONTROL_TYPE_LABELS[item.type]}</TableCell>
                  <TableCell>{item.scheduledDateLabel}</TableCell>
                  <TableCell>
                    {PEST_CONTROL_STATUS_LABELS[item.status]}
                  </TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  {isFreshDraft ? null : (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewPestControlIssues?.(item.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {item.issueCount}
                          </Badge>
                        </button>
                      ) : (
                        "0"
                      )}
                    </TableCell>
                  )}
                  <TableCell>
                    <SubmissionTableRowActions
                      showEdit={isFreshDraft}
                      onEdit={onEditPestControl ? () => onEditPestControl(item.id) : undefined}
                      onView={onViewPestControl ? () => onViewPestControl(item.id) : undefined}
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
