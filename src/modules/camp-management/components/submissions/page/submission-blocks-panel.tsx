import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { SubmissionTableRowActions } from "@/modules/camp-management/components/submissions/page/submission-table-row-actions"
import { cn } from "@/lib/utils"

export type SubmissionBlocksPanelProps = {
  blocks: SubmissionBlockRow[]
  isFreshDraft?: boolean
  onEditBlock?: (blockId: string) => void
  onViewBlock?: (blockId: string) => void
  onViewBlockIssues?: (blockId: string) => void
  showIssues?: boolean
}

export function SubmissionBlocksPanel({
  blocks,
  isFreshDraft = false,
  onEditBlock,
  onViewBlock,
  onViewBlockIssues,
  showIssues = true,
}: SubmissionBlocksPanelProps) {
  const totalRooms = blocks.reduce((sum, block) => sum + block.roomCount, 0)
  const totalCapacity = blocks.reduce((sum, block) => sum + block.capacity, 0)
  const totalOccupancy = blocks.reduce((sum, block) => sum + block.occupancy, 0)
  const totalIssues = blocks.reduce((sum, block) => sum + block.issueCount, 0)
  const occupancyPercent = totalCapacity
    ? Math.round((totalOccupancy / totalCapacity) * 100)
    : 0

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Blocks</h3>
          <p className="text-sm text-muted-foreground">
            Accommodation blocks submitted for this camp.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryPill label="Blocks" value={blocks.length.toString()} />
        <SummaryPill label="Rooms" value={totalRooms.toString()} />
        <SummaryPill
          label="Occupancy"
          value={`${totalOccupancy} / ${occupancyPercent}%`}
        />
        {showIssues ? (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        ) : null}
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Block</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>No. of Rooms</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Occupancy</TableHead>
              <TableHead>Occupancy %</TableHead>
              <TableHead>Images</TableHead>
              {showIssues ? <TableHead>Issues</TableHead> : null}
              <TableHead className="w-20" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {blocks.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={showIssues ? 9 : 8}
                  className="h-24 text-center text-muted-foreground"
                >
                  No blocks submitted for this submission.
                </TableCell>
              </TableRow>
            ) : (
              blocks.map((block) => (
                <TableRow
                  key={block.id}
                  className={cn(onViewBlock && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewBlock?.(block.id)}
                >
                  <TableCell className="font-medium">{block.name}</TableCell>
                  <TableCell>{block.code}</TableCell>
                  <TableCell>{block.roomCount}</TableCell>
                  <TableCell>{block.capacity}</TableCell>
                  <TableCell>{block.occupancy}</TableCell>
                  <TableCell>{block.occupancyPercent}%</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={block.images} />
                  </TableCell>
                  {showIssues ? (
                    <TableCell>
                      {block.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewBlockIssues?.(block.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {block.issueCount}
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
                      onEdit={onEditBlock ? () => onEditBlock(block.id) : undefined}
                      onView={onViewBlock ? () => onViewBlock(block.id) : undefined}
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
