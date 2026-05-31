import type { SubmissionAvailabilityComponent } from "@/modules/camp-management/types/submission-availability-component"

export type { SubmissionAvailabilityComponent }

export type SubmissionFan = SubmissionAvailabilityComponent & { roomId: string }
export type SubmissionLight = SubmissionAvailabilityComponent & {
  type: string
  roomId: string
}
export type SubmissionCeiling = SubmissionAvailabilityComponent & {
  type: string
  roomId: string
}
export type SubmissionFloor = SubmissionAvailabilityComponent & {
  type: string
  roomId: string
}
export type SubmissionCot = SubmissionAvailabilityComponent & { roomId: string }
export type SubmissionBed = SubmissionAvailabilityComponent & { roomId: string }
export type SubmissionVentilation = SubmissionAvailabilityComponent & {
  roomId: string
}
export type SubmissionWindow = SubmissionAvailabilityComponent & { roomId: string }
export type SubmissionBlanket = SubmissionAvailabilityComponent & { roomId: string }
export type SubmissionBedSheet = SubmissionAvailabilityComponent & { roomId: string }
export type SubmissionPillow = SubmissionAvailabilityComponent & { roomId: string }

/** One record per room — IFan, ILight, ICot, … each as a separate field */
export type SubmissionRoomAmenities = {
  roomId: string
  fan: SubmissionFan
  light: SubmissionLight
  ceiling: SubmissionCeiling
  floor: SubmissionFloor
  cot: SubmissionCot
  bed: SubmissionBed
  ventilation: SubmissionVentilation
  window: SubmissionWindow
  blanket: SubmissionBlanket
  bedSheet: SubmissionBedSheet
  pillow: SubmissionPillow
}

export const SUBMISSION_ROOM_AMENITY_FIELDS = [
  { key: "fan", label: "Fan", schemaEntity: "IFan" },
  { key: "light", label: "Light", schemaEntity: "ILight" },
  { key: "ceiling", label: "Ceiling", schemaEntity: "ICeiling" },
  { key: "floor", label: "Floor", schemaEntity: "IFloor" },
  { key: "cot", label: "Cot", schemaEntity: "ICot" },
  { key: "bed", label: "Bed", schemaEntity: "IBed" },
  { key: "ventilation", label: "Ventilation", schemaEntity: "IVentilation" },
  { key: "window", label: "Window", schemaEntity: "IWindow" },
  { key: "blanket", label: "Blanket", schemaEntity: "IBlanket" },
  { key: "bedSheet", label: "Bed Sheet", schemaEntity: "IBedSheet" },
  { key: "pillow", label: "Pillow", schemaEntity: "IPillow" },
] as const

export type SubmissionRoomAmenityKey =
  (typeof SUBMISSION_ROOM_AMENITY_FIELDS)[number]["key"]
