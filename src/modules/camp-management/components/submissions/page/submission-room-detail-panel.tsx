import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { SubmissionRoomAmenitiesSection } from "@/modules/camp-management/components/submissions/page/submission-room-amenities-section"
import { SubmissionRoomMembersSection } from "@/modules/camp-management/components/submissions/page/submission-room-members-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { getSubmissionRoomAmenities } from "@/modules/camp-management/data/mock-submission-room-amenities-data"
import { getSubmissionRoomMembers } from "@/modules/camp-management/data/mock-submission-room-members-data"
import { getSubmissionRoomIssues } from "@/modules/camp-management/data/mock-submission-room-issues-data"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { SubmissionRoomRow } from "@/modules/camp-management/types/submission-rooms"
import { cn } from "@/lib/utils"

const ROOM_STATUS_LABELS: Record<SubmissionRoomRow["status"], string> = {
  active: "Active",
  inactive: "Inactive",
  under_construction: "Under Construction",
}

export function SubmissionRoomDetailPanel({
  room,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
}: {
  room: SubmissionRoomRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
}) {
  const issues = getSubmissionRoomIssues(submissionNo, room.id)
  const members = getSubmissionRoomMembers(submissionNo, room.id)
  const amenities = getSubmissionRoomAmenities(submissionNo, room.id)

  return (
    <div className="space-y-4">
      <nav className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <button
          type="button"
          className="hover:text-foreground"
          onClick={onBack}
        >
          Rooms
        </button>
        <ChevronRightIcon className="size-3.5" />
        <span className="font-medium text-foreground">
          {room.blockName} — {room.roomNo}
        </span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">Room {room.roomNo}</h3>
          <p className="text-sm text-muted-foreground">{room.blockName}</p>
        </div>
        <ReviewStatusBadge status={room.reviewStatus} />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <DetailPill label="Room Code" value={room.code} />
        <DetailPill label="Capacity" value={room.capacity.toString()} />
        <DetailPill label="Occupancy" value={room.occupancy.toString()} />
        <DetailPill label="Wall Type" value={room.wallType} />
        <DetailPill
          label="Room Size"
          value={room.roomSizeSubmitted}
          className="col-span-2"
          danger={room.issueCount > 0}
        />
        <DetailPill label="Block Status" value={ROOM_STATUS_LABELS[room.status]} />
        <DetailPill
          label="Issues"
          value={room.issueCount.toString()}
          danger={room.issueCount > 0}
        />
      </div>

      <SubmissionSubmittedImages images={room.images} />

      <SubmissionRoomMembersSection roomNo={room.roomNo} members={members} />

      <SubmissionRoomAmenitiesSection roomNo={room.roomNo} amenities={amenities} />

      {room.remarks ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Contractor Remarks
          </p>
          <p className="mt-1 text-sm">{room.remarks}</p>
        </div>
      ) : null}

      {room.issueCount > 0 ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit"
          onClick={() => {
            document
              .getElementById(`room-issues-${room.id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          View {room.issueCount} issue{room.issueCount === 1 ? "" : "s"}
        </Button>
      ) : null}

      <div id={`room-issues-${room.id}`}>
        <SubmissionBlockIssuesSection
          blockName={`Room ${room.roomNo}`}
          issues={issues}
          focusOnMount={focusIssues}
          onViewIssue={onViewIssue}
        />
      </div>
    </div>
  )
}

function DetailPill({
  label,
  value,
  danger,
  className,
}: {
  label: string
  value: string
  danger?: boolean
  className?: string
}) {
  return (
    <div className={cn("rounded-lg border bg-muted/20 px-3 py-2", className)}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("text-sm font-semibold", danger && "text-red-600")}>
        {value}
      </p>
    </div>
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
