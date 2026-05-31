import type { SubmissionAvailabilityComponent } from "@/modules/camp-management/types/submission-availability-component"
import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export type SubmissionFacilityStatus = "active" | "inactive" | "under_construction"

export type SubmissionToiletType = "western" | "indian"

export type SubmissionToiletRow = {
  id: string
  code: string
  type: SubmissionToiletType
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionToiletDoor = SubmissionAvailabilityComponent & {
  toiletId: string
}
export type SubmissionToiletLock = SubmissionAvailabilityComponent & {
  toiletId: string
}
export type SubmissionToiletWaterSupply = SubmissionAvailabilityComponent & {
  toiletId: string
}
export type SubmissionToiletLight = SubmissionAvailabilityComponent & {
  toiletId: string
}
export type SubmissionToiletFloor = SubmissionAvailabilityComponent & {
  toiletId: string
}
export type SubmissionToiletVentilation = SubmissionAvailabilityComponent & {
  toiletId: string
}

export type SubmissionToiletComponents = {
  toiletId: string
  door: SubmissionToiletDoor
  lock: SubmissionToiletLock
  waterSupply: SubmissionToiletWaterSupply
  light: SubmissionToiletLight
  floor: SubmissionToiletFloor
  ventilation: SubmissionToiletVentilation
}

export const SUBMISSION_TOILET_COMPONENT_FIELDS = [
  { key: "door", label: "Door", schemaEntity: "IToiletDoor" },
  { key: "lock", label: "Lock", schemaEntity: "IToiletLock" },
  {
    key: "waterSupply",
    label: "Water Supply",
    schemaEntity: "IToiletWaterSupply",
  },
  { key: "light", label: "Light", schemaEntity: "IToiletLight" },
  { key: "floor", label: "Floor", schemaEntity: "IToiletFloor" },
  {
    key: "ventilation",
    label: "Ventilation",
    schemaEntity: "IToiletVentilation",
  },
] as const

export type SubmissionToiletComponentKey =
  (typeof SUBMISSION_TOILET_COMPONENT_FIELDS)[number]["key"]

export type SubmissionBathroomType = "open" | "enclosed"

export type SubmissionBathroomRow = {
  id: string
  code: string
  type: SubmissionBathroomType
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionBathroomDoor = SubmissionAvailabilityComponent & {
  bathroomId: string
}
export type SubmissionBathroomLock = SubmissionAvailabilityComponent & {
  bathroomId: string
}
export type SubmissionBathroomWaterSupply = SubmissionAvailabilityComponent & {
  bathroomId: string
}
export type SubmissionBathroomLight = SubmissionAvailabilityComponent & {
  bathroomId: string
}
export type SubmissionBathroomFloor = SubmissionAvailabilityComponent & {
  bathroomId: string
}
export type SubmissionBathroomVentilation = SubmissionAvailabilityComponent & {
  bathroomId: string
}
export type SubmissionBathroomDrain = SubmissionAvailabilityComponent & {
  bathroomId: string
}

export type SubmissionBathroomComponents = {
  bathroomId: string
  door: SubmissionBathroomDoor
  lock: SubmissionBathroomLock
  waterSupply: SubmissionBathroomWaterSupply
  light: SubmissionBathroomLight
  floor: SubmissionBathroomFloor
  ventilation: SubmissionBathroomVentilation
  drain: SubmissionBathroomDrain
}

export const SUBMISSION_BATHROOM_COMPONENT_FIELDS = [
  { key: "door", label: "Door", schemaEntity: "IBathroomDoor" },
  { key: "lock", label: "Lock", schemaEntity: "IBathroomLock" },
  {
    key: "waterSupply",
    label: "Water Supply",
    schemaEntity: "IBathroomWaterSupply",
  },
  { key: "light", label: "Light", schemaEntity: "IBathroomLight" },
  { key: "floor", label: "Floor", schemaEntity: "IBathroomFloor" },
  {
    key: "ventilation",
    label: "Ventilation",
    schemaEntity: "IBathroomVentilation",
  },
  { key: "drain", label: "Drain", schemaEntity: "IBathroomDrain" },
] as const

export type SubmissionBathroomComponentKey =
  (typeof SUBMISSION_BATHROOM_COMPONENT_FIELDS)[number]["key"]

export type SubmissionWashingType = "open" | "enclosed"

export type SubmissionWashingAreaRow = {
  id: string
  code: string
  type: SubmissionWashingType
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionWashingTap = SubmissionAvailabilityComponent & {
  washingId: string
}
export type SubmissionWashingDrain = SubmissionAvailabilityComponent & {
  washingId: string
}
export type SubmissionWashingLight = SubmissionAvailabilityComponent & {
  washingId: string
}
export type SubmissionWashingFloor = SubmissionAvailabilityComponent & {
  washingId: string
}
export type SubmissionWashingVentilation = SubmissionAvailabilityComponent & {
  washingId: string
}

export type SubmissionWashingComponents = {
  washingId: string
  tap: SubmissionWashingTap
  drain: SubmissionWashingDrain
  light: SubmissionWashingLight
  floor: SubmissionWashingFloor
  ventilation: SubmissionWashingVentilation
}

export const SUBMISSION_WASHING_COMPONENT_FIELDS = [
  { key: "tap", label: "Tap", schemaEntity: "IWashingTap" },
  { key: "drain", label: "Drain", schemaEntity: "IWashingDrain" },
  { key: "light", label: "Light", schemaEntity: "IWashingLight" },
  { key: "floor", label: "Floor", schemaEntity: "IWashingFloor" },
  {
    key: "ventilation",
    label: "Ventilation",
    schemaEntity: "IWashingVentilation",
  },
] as const

export type SubmissionWashingComponentKey =
  (typeof SUBMISSION_WASHING_COMPONENT_FIELDS)[number]["key"]

export const FACILITY_STATUS_LABELS: Record<SubmissionFacilityStatus, string> =
  {
    active: "Active",
    inactive: "Inactive",
    under_construction: "Under Construction",
  }

export const TOILET_TYPE_LABELS: Record<SubmissionToiletType, string> = {
  western: "Western",
  indian: "Indian",
}

export const BATHROOM_TYPE_LABELS: Record<SubmissionBathroomType, string> = {
  open: "Open",
  enclosed: "Enclosed",
}

export const WASHING_TYPE_LABELS: Record<SubmissionWashingType, string> = {
  open: "Open",
  enclosed: "Enclosed",
}
