import { useState } from "react"
import { ChevronRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SubmissionBlockIssuesSection } from "@/modules/camp-management/components/submissions/page/submission-block-issues-section"
import { reviewerFieldRowProps } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import { SubmissionReviewerFieldRow } from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-row"
import { SubmissionRoomAmenitiesFormDialog } from "@/modules/camp-management/components/submissions/page/submission-room-amenities-form-dialog"
import { SubmissionRoomAmenitiesSection } from "@/modules/camp-management/components/submissions/page/submission-room-amenities-section"
import { SubmissionRoomMemberFormDialog } from "@/modules/camp-management/components/submissions/page/submission-room-member-form-dialog"
import { SubmissionRoomMembersSection } from "@/modules/camp-management/components/submissions/page/submission-room-members-section"
import { SubmissionSubmittedImages } from "@/modules/camp-management/components/submissions/page/submission-submitted-images"
import { createEmptySubmissionRoomAmenities } from "@/modules/camp-management/data/mock-submission-room-amenities-data"
import { getSubmissionRoomAmenities } from "@/modules/camp-management/data/mock-submission-room-amenities-data"
import { getSubmissionRoomMembers } from "@/modules/camp-management/data/mock-submission-room-members-data"
import { getSubmissionRoomIssues } from "@/modules/camp-management/data/mock-submission-room-issues-data"
import {
  createFreshRoomMemberRecord,
  saveFreshSubmissionRoomAmenities,
} from "@/modules/camp-management/data/fresh-submission-data-store"
import type { UserRole } from "@/types/auth"
import type { FieldIssueContext } from "@/modules/camp-management/data/submission-review-issues-store"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { SubmissionRoomRow } from "@/modules/camp-management/types/submission-rooms"
import { cn } from "@/lib/utils"

const ROOM_STATUS_LABELS: Record<SubmissionRoomRow["status"], string> = {
  active: "Active",
  inactive: "Inactive",
  under_construction: "Under Construction",
}

const ACCOMMODATION_SECTION_GROUP = "Accommodation"

export function SubmissionRoomDetailPanel({
  isFreshDraft = false,
  room,
  submissionNo,
  focusIssues,
  onBack,
  onViewIssue,
  userRole,
  onRaiseIssue,
  onViewFieldIssues,
}: {
  isFreshDraft?: boolean
  room: SubmissionRoomRow
  submissionNo: string
  focusIssues?: boolean
  onBack: () => void
  onViewIssue?: (issue: CampIssue) => void
  userRole?: UserRole
  onRaiseIssue?: (context: FieldIssueContext) => void
  onViewFieldIssues?: (fieldSection: string, fieldLabel: string, issues: CampIssue[]) => void
}) {
  const [memberDialogOpen, setMemberDialogOpen] = useState(false)
  const [amenitiesDialogOpen, setAmenitiesDialogOpen] = useState(false)
  const [, setFreshRevision] = useState(0)
  const issues = getSubmissionRoomIssues(submissionNo, room.id)
  const reviewerHandlers = {
    userRole,
    onRaiseIssue,
    onViewFieldIssues,
  }
  const recordName = room.blockName

  const field = (label: string, value: string, options?: { danger?: boolean; className?: string }) =>
    !isFreshDraft && userRole ? (
      <SubmissionReviewerFieldRow
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
        {...reviewerFieldRowProps(issues, ACCOMMODATION_SECTION_GROUP, recordName, label, reviewerHandlers)}
      />
    ) : (
      <DetailPill
        key={label}
        label={label}
        value={value}
        danger={options?.danger}
        className={options?.className}
      />
    )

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
        {isFreshDraft ? (
          <RoomStatusBadge status={room.status} />
        ) : (
          <ReviewStatusBadge status={room.reviewStatus} />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {field("Room Code", room.code)}
        {field("Capacity", room.capacity.toString())}
        {field("Occupancy", room.occupancy.toString())}
        {field("Wall Type", room.wallType)}
        {field("Room Size", room.roomSizeSubmitted, { className: "col-span-2", danger: !isFreshDraft && room.issueCount > 0 })}
        {field("Room Status", ROOM_STATUS_LABELS[room.status])}
        {!isFreshDraft ? field("Issues", room.issueCount.toString(), { danger: room.issueCount > 0 }) : null}
      </div>

      <SubmissionSubmittedImages images={room.images} />

      <SubmissionRoomMembersSection
        roomNo={room.roomNo}
        members={members}
        action={
          isFreshDraft ? (
            <Button type="button" size="sm" onClick={() => setMemberDialogOpen(true)}>
              Add member
            </Button>
          ) : undefined
        }
      />

      <SubmissionRoomAmenitiesSection
        roomNo={room.roomNo}
        amenities={amenities}
        sectionGroup={ACCOMMODATION_SECTION_GROUP}
        recordName={recordName}
        recordIssues={issues}
        reviewerHandlers={reviewerHandlers}
        action={
          isFreshDraft && !amenities ? (
            <Button
              type="button"
              size="sm"
              onClick={() => setAmenitiesDialogOpen(true)}
            >
              Submit amenities
            </Button>
          ) : undefined
        }
      />

      {room.remarks ? (
        <div className="rounded-lg border bg-muted/20 p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Contractor Remarks
          </p>
          <p className="mt-1 text-sm">{room.remarks}</p>
        </div>
      ) : null}

      {!isFreshDraft && room.issueCount > 0 ? (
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

      {!isFreshDraft ? (
        <div id={`room-issues-${room.id}`}>
          <SubmissionBlockIssuesSection
            blockName={`Room ${room.roomNo}`}
            issues={issues}
            focusOnMount={focusIssues}
            onViewIssue={onViewIssue}
          />
        </div>
      ) : null}

      <SubmissionRoomMemberFormDialog
        open={memberDialogOpen}
        onOpenChange={setMemberDialogOpen}
        onSubmit={(values) => {
          createFreshRoomMemberRecord(submissionNo, room.id, {
            id: `${room.id}-member-${members.length + 1}`,
            roomId: room.id,
            name: values.name,
            gender: values.gender,
            age: values.age,
            origin: values.origin,
            skillLevel: values.skillLevel,
            aadhaarUrl: values.aadhaarUrl,
          })
          setMemberDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionRoomAmenitiesFormDialog
        open={amenitiesDialogOpen}
        onOpenChange={setAmenitiesDialogOpen}
        onSubmit={(values) => {
          const nextAmenities = createEmptySubmissionRoomAmenities(room.id)
          nextAmenities.fan = buildAmenityComponent(room.id, room.roomNo, "fan", values.fan)
          nextAmenities.light = buildAmenityComponentWithType(
            room.id,
            room.roomNo,
            "light",
            values.light,
          )
          nextAmenities.ceiling = buildAmenityComponentWithType(
            room.id,
            room.roomNo,
            "ceiling",
            values.ceiling,
          )
          nextAmenities.floor = buildAmenityComponentWithType(
            room.id,
            room.roomNo,
            "floor",
            values.floor,
          )
          nextAmenities.cot = buildAmenityComponent(room.id, room.roomNo, "cot", values.cot)
          nextAmenities.bed = buildAmenityComponent(room.id, room.roomNo, "bed", values.bed)
          nextAmenities.ventilation = buildAmenityComponent(
            room.id,
            room.roomNo,
            "ventilation",
            values.ventilation,
          )
          nextAmenities.window = buildAmenityComponent(
            room.id,
            room.roomNo,
            "window",
            values.window,
          )
          nextAmenities.blanket = buildAmenityComponent(
            room.id,
            room.roomNo,
            "blanket",
            values.blanket,
          )
          nextAmenities.bedSheet = buildAmenityComponent(
            room.id,
            room.roomNo,
            "bed-sheet",
            values.bedSheet,
          )
          nextAmenities.pillow = buildAmenityComponent(
            room.id,
            room.roomNo,
            "pillow",
            values.pillow,
          )
          saveFreshSubmissionRoomAmenities(submissionNo, room.id, nextAmenities)
          setAmenitiesDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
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

function buildAmenityImages(
  roomId: string,
  roomNo: string,
  amenityKey: string,
  images: string[],
) {
  return images.map((url, index) => ({
    id: `${roomId}-${amenityKey}-image-${index + 1}`,
    url,
    alt: `${roomNo} ${amenityKey} ${index + 1}`,
  }))
}

function buildAmenityComponent(
  roomId: string,
  roomNo: string,
  amenityKey: string,
  amenity: {
    available: boolean
    remark: string
    images: string[]
  },
) {
  return {
    roomId,
    available: amenity.available,
    remark: amenity.remark,
    images: buildAmenityImages(roomId, roomNo, amenityKey, amenity.images),
  }
}

function buildAmenityComponentWithType(
  roomId: string,
  roomNo: string,
  amenityKey: string,
  amenity: {
    available: boolean
    remark: string
    images: string[]
    type?: string
  },
) {
  return {
    ...buildAmenityComponent(roomId, roomNo, amenityKey, amenity),
    type: amenity.type ?? "",
  }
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
