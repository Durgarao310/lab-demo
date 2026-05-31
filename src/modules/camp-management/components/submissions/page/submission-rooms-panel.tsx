import { EyeIcon } from "lucide-react"
import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import type { SubmissionRoomRow } from "@/modules/camp-management/types/submission-rooms"
import { SubmissionImageThumbnails } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { cn } from "@/lib/utils"

export type SubmissionRoomsPanelProps = {
  blocks: SubmissionBlockRow[]
  isFreshDraft?: boolean
  rooms: SubmissionRoomRow[]
  selectedBlockId: string
  onSelectedBlockIdChange: (blockId: string) => void
  onViewRoom?: (roomId: string) => void
  onViewRoomIssues?: (roomId: string) => void
}

export function SubmissionRoomsPanel({
  blocks,
  isFreshDraft = false,
  rooms,
  selectedBlockId,
  onSelectedBlockIdChange,
  onViewRoom,
  onViewRoomIssues,
}: SubmissionRoomsPanelProps) {
  const [roomSearch, setRoomSearch] = useState("")

  const selectedBlock =
    blocks.find((block) => block.id === selectedBlockId) ?? blocks[0]

  const filteredRooms = useMemo(() => {
    const blockRooms = rooms.filter((room) => room.blockId === selectedBlock?.id)
    const query = roomSearch.trim().toLowerCase()
    if (!query) {
      return blockRooms
    }
    return blockRooms.filter((room) =>
      room.roomNo.toLowerCase().includes(query),
    )
  }, [rooms, selectedBlock?.id, roomSearch])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Rooms</h3>
          <p className="text-sm text-muted-foreground">
            Rooms submitted per accommodation block.
          </p>
        </div>
        <Select value={selectedBlock?.id} onValueChange={onSelectedBlockIdChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select block" />
          </SelectTrigger>
          <SelectContent>
            {blocks.map((block) => (
              <SelectItem key={block.id} value={block.id}>
                {block.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedBlock ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <SummaryPill label="Capacity" value={selectedBlock.capacity.toString()} />
          <SummaryPill label="Occupancy" value={selectedBlock.occupancy.toString()} />
          {!isFreshDraft ? (
            <SummaryPill
              label="Issues"
              value={selectedBlock.issueCount.toString()}
              danger={selectedBlock.issueCount > 0}
            />
          ) : null}
          <SummaryPill label="Rooms listed" value={filteredRooms.length.toString()} />
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium">
          Rooms in {selectedBlock?.name ?? "Block"} ({filteredRooms.length})
        </p>
        <Input
          placeholder="Search room..."
          value={roomSearch}
          onChange={(event) => setRoomSearch(event.target.value)}
          className="h-8 w-full max-w-[200px]"
        />
      </div>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Room No.</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Occupancy</TableHead>
              <TableHead>Room Size (Submitted)</TableHead>
              <TableHead>Wall Type</TableHead>
              <TableHead>Images</TableHead>
              {!isFreshDraft ? <TableHead>Issues</TableHead> : null}
              <TableHead>Status</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRooms.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={isFreshDraft ? 9 : 10}
                  className="h-24 text-center text-muted-foreground"
                >
                  No rooms found for this block.
                </TableCell>
              </TableRow>
            ) : (
              filteredRooms.map((room) => (
                <TableRow
                  key={room.id}
                  className={cn(onViewRoom && "cursor-pointer hover:bg-muted/40")}
                  onClick={() => onViewRoom?.(room.id)}
                >
                  <TableCell className="font-medium">{room.roomNo}</TableCell>
                  <TableCell>{room.code}</TableCell>
                  <TableCell>{room.capacity}</TableCell>
                  <TableCell>{room.occupancy}</TableCell>
                  <TableCell
                    className={cn(room.issueCount > 0 && "font-medium text-red-600")}
                  >
                    {room.roomSizeSubmitted}
                  </TableCell>
                  <TableCell>{room.wallType}</TableCell>
                  <TableCell>
                    <SubmissionImageThumbnails images={room.images} />
                  </TableCell>
                  {!isFreshDraft ? (
                    <TableCell>
                      {room.issueCount > 0 ? (
                        <button
                          type="button"
                          className="inline-flex"
                          onClick={(event) => {
                            event.stopPropagation()
                            onViewRoomIssues?.(room.id)
                          }}
                        >
                          <Badge
                            variant="outline"
                            className="cursor-pointer border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                          >
                            {room.issueCount}
                          </Badge>
                        </button>
                      ) : (
                        "0"
                      )}
                    </TableCell>
                  ) : null}
                  <TableCell>
                    {isFreshDraft ? (
                      <RoomStatusBadge status={room.status} />
                    ) : (
                      <ReviewStatusBadge status={room.reviewStatus} />
                    )}
                  </TableCell>
                  <TableCell>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={(event) => {
                        event.stopPropagation()
                        onViewRoom?.(room.id)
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

function RoomStatusBadge({
  status,
}: {
  status: SubmissionRoomRow["status"]
}) {
  if (status === "active") {
    return (
      <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">
        Active
      </Badge>
    )
  }
  if (status === "inactive") {
    return (
      <Badge variant="outline" className="border-slate-200 bg-slate-50 text-slate-700">
        Inactive
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700">
      Under Construction
    </Badge>
  )
}

function ReviewStatusBadge({
  status,
}: {
  status: SubmissionRoomRow["reviewStatus"]
}) {
  if (status === "compliant") {
    return (
      <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-700">
        Compliant
      </Badge>
    )
  }
  if (status === "non_compliant") {
    return (
      <Badge variant="outline" className="border-red-200 bg-red-50 text-red-700">
        Non Compliant
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700">
      Under Review
    </Badge>
  )
}
