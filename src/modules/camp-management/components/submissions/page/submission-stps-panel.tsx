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
  UTILITY_STATUS_LABELS,
  type SubmissionSTPRow,
} from "@/modules/camp-management/types/submission-utilities"
import { cn } from "@/lib/utils"

export function SubmissionSTPsPanel({
  stps,
  isFreshDraft = false,
  onViewSTP,
  onViewSTPIssues,
}: {
  stps: SubmissionSTPRow[]
  isFreshDraft?: boolean
  onViewSTP?: (id: string) => void
  onViewSTPIssues?: (id: string) => void
}) {
  const totalIssues = stps.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">STP</h3>
        <p className="text-sm text-muted-foreground">ISTP facilities submitted for this camp.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Plants" value={stps.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill label="Issues" value={totalIssues.toString()} danger={totalIssues > 0} />
        ) : null}
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Area</TableHead>
              <TableHead>Capacity (KL)</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {!isFreshDraft ? <TableHead>Issues</TableHead> : null}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {stps.length === 0 ? (
              <TableRow>
                <TableCell colSpan={isFreshDraft ? 6 : 7} className="h-24 text-center text-muted-foreground">
                  No STP facilities submitted.
                </TableCell>
              </TableRow>
            ) : (
              stps.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(onViewSTP && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewSTP?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{item.areaLabel}</TableCell>
                  <TableCell>{item.capacityKL}</TableCell>
                  <TableCell>{UTILITY_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button type="button" className="inline-flex" onClick={(e) => { e.stopPropagation(); onViewSTPIssues?.(item.id) }}>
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
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onViewSTP?.(item.id)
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
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>{value}</p>
    </div>
  )
}
