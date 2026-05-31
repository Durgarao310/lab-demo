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
  FACILITY_STATUS_LABELS,
  FENCING_TYPE_LABELS,
  type SubmissionFencingRow,
} from "@/modules/camp-management/types/submission-safety"
import { cn } from "@/lib/utils"

export function SubmissionFencingPanel({
  fencings,
  onViewFencing,
  onViewFencingIssues,
}: {
  fencings: SubmissionFencingRow[]
  onViewFencing?: (id: string) => void
  onViewFencingIssues?: (id: string) => void
}) {
  const totalIssues = fencings.reduce((sum, item) => sum + item.issueCount, 0)
  const totalLength = fencings.reduce((sum, item) => sum + item.lengthMeters, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Fencing</h3>
        <p className="text-sm text-muted-foreground">
          IFencing perimeter submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryPill label="Sections" value={fencings.length.toString()} />
        <SummaryPill label="Total Length (m)" value={totalLength.toString()} />
        <SummaryPill
          label="Issues"
          value={totalIssues.toString()}
          danger={totalIssues > 0}
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Length (m)</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              <TableHead>Issues</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {fencings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                  No fencing submitted.
                </TableCell>
              </TableRow>
            ) : (
              fencings.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(onViewFencing && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewFencing?.(item.id)}
                >
                  <TableCell className="font-medium">{item.code}</TableCell>
                  <TableCell>{FENCING_TYPE_LABELS[item.type]}</TableCell>
                  <TableCell>{item.lengthMeters}</TableCell>
                  <TableCell>{FACILITY_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  <TableCell>
                    {item.issueCount > 0 ? (
                      <button
                        type="button"
                        className="inline-flex"
                        onClick={(e) => {
                          e.stopPropagation()
                          onViewFencingIssues?.(item.id)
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
                  <TableCell>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onViewFencing?.(item.id)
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
