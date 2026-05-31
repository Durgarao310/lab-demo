import { EyeIcon } from "lucide-react"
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
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import {
  MUSTER_SHIFT_LABELS,
  type SubmissionMusterRollRow,
} from "@/modules/camp-management/types/submission-muster-roll"
import { cn } from "@/lib/utils"

export function SubmissionMusterRollsPanel({
  isFreshDraft = false,
  musterRolls,
  onViewMusterRoll,
  onViewMusterRollIssues,
}: {
  isFreshDraft?: boolean
  musterRolls: SubmissionMusterRollRow[]
  onViewMusterRoll?: (musterRollId: string) => void
  onViewMusterRollIssues?: (musterRollId: string) => void
}) {
  const totalIssues = musterRolls.reduce(
    (sum, item) => sum + item.issueCount,
    0,
  )

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Muster Roll</h3>
        <p className="text-sm text-muted-foreground">
          IMusterRoll attendance records submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryPill label="Rolls" value={musterRolls.length.toString()} />
        {isFreshDraft ? null : (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        )}
        <SummaryPill
          label="Present"
          value={musterRolls
            .reduce((sum, item) => sum + item.presentCount, 0)
            .toString()}
        />
        <SummaryPill
          label="Absent"
          value={musterRolls
            .reduce((sum, item) => sum + item.absentCount, 0)
            .toString()}
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Shift</TableHead>
              <TableHead>Present</TableHead>
              <TableHead>Absent</TableHead>
              <TableHead>Images</TableHead>
              {isFreshDraft ? null : <TableHead>Issues</TableHead>}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {musterRolls.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 7 : 8}
                  className="h-24 text-center text-muted-foreground"
                >
                  No muster rolls submitted.
                </TableCell>
              </TableRow>
            ) : (
              musterRolls.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    onViewMusterRoll && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewMusterRoll?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{item.dateLabel}</TableCell>
                  <TableCell>{MUSTER_SHIFT_LABELS[item.shift]}</TableCell>
                  <TableCell>{item.presentCount}</TableCell>
                  <TableCell>{item.absentCount}</TableCell>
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
                            onViewMusterRollIssues?.(item.id)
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
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(event) => {
                        event.stopPropagation()
                        onViewMusterRoll?.(item.id)
                      }}
                    >
                      <EyeIcon />
                    </Button>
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
