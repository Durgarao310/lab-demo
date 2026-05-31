import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
} from "@/modules/camp-management/types/submission-availability-component"
import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"
import type { SubmissionFacilityStatus } from "@/modules/camp-management/types/submission-sanitation"
import { FACILITY_STATUS_LABELS } from "@/modules/camp-management/types/submission-sanitation"

export { FACILITY_STATUS_LABELS }

export type SubmissionFoodFacilityType = "open" | "enclosed"

export const FOOD_FACILITY_TYPE_LABELS: Record<SubmissionFoodFacilityType, string> =
  {
    open: "Open",
    enclosed: "Enclosed",
  }

export type SubmissionCookingRow = {
  id: string
  code: string
  type: SubmissionFoodFacilityType
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionCookingStove = SubmissionAvailabilityComponent & {
  cookingId: string
}
export type SubmissionCookingWaterSupply = SubmissionAvailabilityComponent & {
  cookingId: string
}
export type SubmissionCookingExhaust = SubmissionAvailabilityComponent & {
  cookingId: string
}
export type SubmissionCookingLight = SubmissionAvailabilityComponent & {
  cookingId: string
}
export type SubmissionCookingFloor = SubmissionAvailabilityComponent & {
  cookingId: string
}
export type SubmissionCookingRoof = SubmissionAvailabilityComponent & {
  cookingId: string
}
export type SubmissionCookingStorage = SubmissionAvailabilityComponent & {
  cookingId: string
}

export type SubmissionCookingComponents = {
  cookingId: string
  stove: SubmissionCookingStove
  waterSupply: SubmissionCookingWaterSupply
  exhaust: SubmissionCookingExhaust
  light: SubmissionCookingLight
  floor: SubmissionCookingFloor
  roof: SubmissionCookingRoof
  storage: SubmissionCookingStorage
}

export const SUBMISSION_COOKING_COMPONENT_FIELDS = [
  { key: "stove", label: "Stove", schemaEntity: "ICookingStove" },
  {
    key: "waterSupply",
    label: "Water Supply",
    schemaEntity: "ICookingWaterSupply",
  },
  { key: "exhaust", label: "Exhaust", schemaEntity: "ICookingExhaust" },
  { key: "light", label: "Light", schemaEntity: "ICookingLight" },
  { key: "floor", label: "Floor", schemaEntity: "ICookingFloor" },
  { key: "roof", label: "Roof", schemaEntity: "ICookingRoof" },
  { key: "storage", label: "Storage", schemaEntity: "ICookingStorage" },
] as const

export type SubmissionDiningAreaRow = {
  id: string
  code: string
  type: SubmissionFoodFacilityType
  areaLabel: string
  capacity: number
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionDiningAreaTable =
  SubmissionAvailabilityComponentWithCount & { diningAreaId: string }
export type SubmissionDiningAreaBench =
  SubmissionAvailabilityComponentWithCount & { diningAreaId: string }
export type SubmissionDiningAreaLight = SubmissionAvailabilityComponent & {
  diningAreaId: string
}
export type SubmissionDiningAreaFan = SubmissionAvailabilityComponent & {
  diningAreaId: string
}
export type SubmissionDiningAreaWaterSupply = SubmissionAvailabilityComponent & {
  diningAreaId: string
}
export type SubmissionDiningAreaFloor = SubmissionAvailabilityComponent & {
  diningAreaId: string
}

export type SubmissionDiningAreaComponents = {
  diningAreaId: string
  table: SubmissionDiningAreaTable
  bench: SubmissionDiningAreaBench
  light: SubmissionDiningAreaLight
  fan: SubmissionDiningAreaFan
  waterSupply: SubmissionDiningAreaWaterSupply
  floor: SubmissionDiningAreaFloor
}

export const SUBMISSION_DINING_COMPONENT_FIELDS = [
  { key: "table", label: "Table", schemaEntity: "IDiningAreaTable" },
  { key: "bench", label: "Bench", schemaEntity: "IDiningAreaBench" },
  { key: "light", label: "Light", schemaEntity: "IDiningAreaLight" },
  { key: "fan", label: "Fan", schemaEntity: "IDiningAreaFan" },
  {
    key: "waterSupply",
    label: "Water Supply",
    schemaEntity: "IDiningAreaWaterSupply",
  },
  { key: "floor", label: "Floor", schemaEntity: "IDiningAreaFloor" },
] as const
