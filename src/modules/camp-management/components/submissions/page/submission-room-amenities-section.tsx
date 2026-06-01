import type { ReactNode } from "react"
import { SubmissionAvailabilityComponentCard } from "@/modules/camp-management/components/submissions/page/submission-availability-component-card"
import {
  reviewerFieldRowProps,
  type ReviewerFieldHandlers,
} from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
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
  sectionGroup,
  recordName,
  recordIssues = [],
  reviewerHandlers,
}: {
  action?: ReactNode
  roomNo: string
  amenities: SubmissionRoomAmenities | null
  sectionGroup?: string
  recordName?: string
  recordIssues?: CampIssue[]
  reviewerHandlers?: ReviewerFieldHandlers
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
          {SUBMISSION_ROOM_AMENITY_FIELDS.map(({ key, label }) => {
            const reviewProps =
              sectionGroup && recordName && reviewerHandlers?.userRole
                ? reviewerFieldRowProps(
                    recordIssues,
                    sectionGroup,
                    recordName,
                    label,
                    reviewerHandlers,
                  )
                : null

            return (
              <SubmissionAvailabilityComponentCard
                key={key}
                title={label}
                component={amenities[key]}
                extraFields={getExtraFields(key, amenities)}
                fieldIssues={reviewProps?.fieldIssues}
                canViewIssues={reviewProps?.canViewIssues}
                canRaiseIssue={reviewProps?.canRaiseIssue}
                onRaiseIssue={reviewProps?.onRaiseIssue}
                onViewFieldIssues={reviewProps?.onViewFieldIssues}
              />
            )
          })}
        </div>
      )}
    </section>
  )
}
