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
import {
  WASTE_STATUS_LABELS,
  type SubmissionWasteRow,
} from "@/modules/camp-management/types/submission-waste"
import { cn } from "@/lib/utils"

export function SubmissionWastePanel({
  isFreshDraft = false,
  wasteRecords,
  onViewWaste,
  onViewWasteIssues,
}: {
  isFreshDraft?: boolean
  wasteRecords: SubmissionWasteRow[]
  onViewWaste?: (wasteId: string) => void
  onViewWasteIssues?: (wasteId: string) => void
}) {
  const totalIssues = wasteRecords.reduce(
    (sum, item) => sum + item.issueCount,
    0,
  )

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Waste</h3>
        <p className="text-sm text-muted-foreground">
          IWaste bin segregation submitted per block.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryPill label="Blocks" value={wasteRecords.length.toString()} />
        {isFreshDraft ? null : (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        )}
        <SummaryPill
          label="Blue Bins"
          value={wasteRecords
            .reduce((sum, item) => sum + item.blue.count, 0)
            .toString()}
        />
        <SummaryPill
          label="Green Bins"
          value={wasteRecords
            .reduce((sum, item) => sum + item.green.count, 0)
            .toString()}
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Block</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-center">Blue</TableHead>
              <TableHead className="text-center">Green</TableHead>
              <TableHead className="text-center">Yellow</TableHead>
              {isFreshDraft ? null : <TableHead>Issues</TableHead>}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {wasteRecords.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 7 : 8}
                  className="h-24 text-center text-muted-foreground"
                >
                  No waste records submitted.
                </TableCell>
              </TableRow>
            ) : (
              wasteRecords.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(
                    onViewWaste && "cursor-pointer hover:bg-muted/40",
                  )}
                  onClick={() => onViewWaste?.(item.id)}
                >
                  <TableCell className="font-medium">{item.blockName}</TableCell>
                  <TableCell>{item.blockCode}</TableCell>
                  <TableCell>{WASTE_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell className="text-center">
                    <BinCountBadge count={item.blue.count} color="blue" />
                  </TableCell>
                  <TableCell className="text-center">
                    <BinCountBadge count={item.green.count} color="green" />
                  </TableCell>
                  <TableCell className="text-center">
                    <BinCountBadge count={item.yellow.count} color="yellow" />
                  </TableCell>
                  {isFreshDraft ? null : (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewWasteIssues?.(item.id)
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
                        onViewWaste?.(item.id)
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

function BinCountBadge({
  count,
  color,
}: {
  count: number
  color: "blue" | "green" | "yellow"
}) {
  const colorClass =
    color === "blue"
      ? "border-blue-200 bg-blue-50 text-blue-700"
      : color === "green"
        ? "border-green-200 bg-green-50 text-green-700"
        : "border-yellow-200 bg-yellow-50 text-yellow-700"

  return (
    <Badge variant="outline" className={colorClass}>
      {count}
    </Badge>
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
