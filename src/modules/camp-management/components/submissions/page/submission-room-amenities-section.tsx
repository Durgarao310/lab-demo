import type { ReactNode } from "react"
import { SubmissionAvailabilityComponentCard } from "@/modules/camp-management/components/submissions/page/submission-availability-component-card"
import {
  SUBMISSION_ROOM_AMENITY_FIELDS,
  type SubmissionRoomAmenities,
} from "@/modules/camp-management/types/submission-room-amenities"

function getExtraFields(
  key: (typeof SUBMISSION_ROOM_AMENITY_FIELDS)[number]["key"],
  amenities: SubmissionRoomAmenities,
) {
  if (key === "light") {
    return [{ label: "Type", value: amenities.light.type }]
  }
  if (key === "ceiling") {
    return [{ label: "Type", value: amenities.ceiling.type }]
  }
  if (key === "floor") {
    return [{ label: "Type", value: amenities.floor.type }]
  }
  return []
}

export function SubmissionRoomAmenitiesSection({
  action,
  roomNo,
  amenities,
}: {
  action?: ReactNode
  roomNo: string
  amenities: SubmissionRoomAmenities | null
}) {
  return (
    <section className="space-y-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold">Room Amenities</h4>
          <p className="text-xs text-muted-foreground">
            Submitted components for Room {roomNo}.
          </p>
        </div>
        {action}
      </div>

      {!amenities ? (
        <div className="rounded-md border border-dashed bg-muted/20 px-3 py-6 text-center text-sm text-muted-foreground">
          No amenities submitted for this room.
        </div>
      ) : (
        <div className="grid gap-2 lg:grid-cols-2">
          {SUBMISSION_ROOM_AMENITY_FIELDS.map(({ key, label }) => (
            <SubmissionAvailabilityComponentCard
              key={key}
              title={label}
              component={amenities[key]}
              extraFields={getExtraFields(key, amenities)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
