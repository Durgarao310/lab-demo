import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
} from "@/modules/camp-management/types/submission-availability-component"
import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"
import type { SubmissionFacilityStatus } from "@/modules/camp-management/types/submission-sanitation"
import { FACILITY_STATUS_LABELS } from "@/modules/camp-management/types/submission-sanitation"

export { FACILITY_STATUS_LABELS }

export type SubmissionPestControlType =
  | "fumigation"
  | "spraying"
  | "trapping"
  | "other"

export const PEST_CONTROL_TYPE_LABELS: Record<SubmissionPestControlType, string> =
  {
    fumigation: "Fumigation",
    spraying: "Spraying",
    trapping: "Trapping",
    other: "Other",
  }

export type SubmissionPestControlStatus = "scheduled" | "completed" | "cancelled"

export const PEST_CONTROL_STATUS_LABELS: Record<
  SubmissionPestControlStatus,
  string
> = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
}

/** Mirrors ICreche */
export type SubmissionCrecheRow = {
  id: string
  code: string
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionCrecheLight = SubmissionAvailabilityComponent & {
  crecheId: string
}
export type SubmissionCrecheFan = SubmissionAvailabilityComponent & {
  crecheId: string
}
export type SubmissionCrecheWaterSupply = SubmissionAvailabilityComponent & {
  crecheId: string
}
export type SubmissionCrecheFloor = SubmissionAvailabilityComponent & {
  crecheId: string
}
export type SubmissionCrecheCot = SubmissionAvailabilityComponentWithCount & {
  crecheId: string
}
export type SubmissionCrecheToilet = SubmissionAvailabilityComponent & {
  crecheId: string
}

export type SubmissionCrecheComponents = {
  crecheId: string
  light: SubmissionCrecheLight
  fan: SubmissionCrecheFan
  waterSupply: SubmissionCrecheWaterSupply
  floor: SubmissionCrecheFloor
  cot: SubmissionCrecheCot
  toilet: SubmissionCrecheToilet
}

export const SUBMISSION_CRECHE_COMPONENT_FIELDS = [
  { key: "light", label: "Light", schemaEntity: "ICrecheLight" },
  { key: "fan", label: "Fan", schemaEntity: "ICrecheFan" },
  {
    key: "waterSupply",
    label: "Water Supply",
    schemaEntity: "ICrecheWaterSupply",
  },
  { key: "floor", label: "Floor", schemaEntity: "ICrecheFloor" },
  { key: "cot", label: "Cot", schemaEntity: "ICrecheCot" },
  { key: "toilet", label: "Toilet", schemaEntity: "ICrecheToilet" },
] as const

/** Mirrors IPestControl */
export type SubmissionPestControlRow = {
  id: string
  code: string
  type: SubmissionPestControlType
  scheduledDateLabel: string
  conductedDateLabel?: string
  conductedBy: string
  status: SubmissionPestControlStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}
