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
  ACTIVE_STATUS_LABELS,
  BOARD_TYPE_LABELS,
  type SubmissionBoardRow,
} from "@/modules/camp-management/types/submission-boards"
import { cn } from "@/lib/utils"

export function SubmissionBoardsPanel({
  boards,
  isFreshDraft = false,
  onViewBoard,
  onViewBoardIssues,
}: {
  boards: SubmissionBoardRow[]
  isFreshDraft?: boolean
  onViewBoard?: (id: string) => void
  onViewBoardIssues?: (id: string) => void
}) {
  const totalIssues = boards.reduce((sum, item) => sum + item.issueCount, 0)

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">Boards</h3>
        <p className="text-sm text-muted-foreground">
          IBoard sign and display boards submitted for this camp.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryPill label="Boards" value={boards.length.toString()} />
        {!isFreshDraft ? (
          <SummaryPill
            label="Issues"
            value={totalIssues.toString()}
            danger={totalIssues > 0}
          />
        ) : null}
        <SummaryPill
          label="Signs"
          value={boards.filter((item) => item.type === "sign").length.toString()}
        />
        <SummaryPill
          label="Displays"
          value={
            boards.filter((item) => item.type === "display").length.toString()
          }
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Images</TableHead>
              {!isFreshDraft ? <TableHead>Issues</TableHead> : null}
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {boards.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 5 : 6}
                  className="h-24 text-center text-muted-foreground"
                >
                  No boards submitted.
                </TableCell>
              </TableRow>
            ) : (
              boards.map((item) => (
                <TableRow
                  key={item.id}
                  className={cn(onViewBoard && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewBoard?.(item.id)}
                >
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{BOARD_TYPE_LABELS[item.type]}</TableCell>
                  <TableCell>{ACTIVE_STATUS_LABELS[item.status]}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={item.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {item.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(e) => {
                            e.stopPropagation()
                            onViewBoardIssues?.(item.id)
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
                  ) : null}
                  <TableCell>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        onViewBoard?.(item.id)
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
