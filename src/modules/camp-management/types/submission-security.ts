import type {
  SubmissionAvailabilityComponent,
} from "@/modules/camp-management/types/submission-availability-component"
import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"
import type { SubmissionFacilityStatus } from "@/modules/camp-management/types/submission-sanitation"
import { FACILITY_STATUS_LABELS } from "@/modules/camp-management/types/submission-sanitation"

export { FACILITY_STATUS_LABELS }

export type SubmissionActiveStatus = "active" | "inactive"

export const ACTIVE_STATUS_LABELS: Record<SubmissionActiveStatus, string> = {
  active: "Active",
  inactive: "Inactive",
}

export type SubmissionCctvType = "indoor" | "outdoor"

export const CCTV_TYPE_LABELS: Record<SubmissionCctvType, string> = {
  indoor: "Indoor",
  outdoor: "Outdoor",
}

/** Mirrors ICCCamera */
export type SubmissionCctvCameraRow = {
  id: string
  code: string
  location: string
  type: SubmissionCctvType
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionCctvDevice = SubmissionAvailabilityComponent & {
  cameraId: string
}
export type SubmissionCctvMonitor = SubmissionAvailabilityComponent & {
  cameraId: string
}
export type SubmissionCctvDvr = SubmissionAvailabilityComponent & { cameraId: string }
export type SubmissionCctvPower = SubmissionAvailabilityComponent & {
  cameraId: string
}

export type SubmissionCctvCameraComponents = {
  cameraId: string
  device: SubmissionCctvDevice
  monitor: SubmissionCctvMonitor
  dvr: SubmissionCctvDvr
  power: SubmissionCctvPower
}

export const SUBMISSION_CCTV_COMPONENT_FIELDS = [
  { key: "device", label: "Device", schemaEntity: "ICCCameraDevice" },
  { key: "monitor", label: "Monitor", schemaEntity: "ICCCameraMonitor" },
  { key: "dvr", label: "DVR", schemaEntity: "ICCCameraDVR" },
  { key: "power", label: "Power", schemaEntity: "ICCCameraPower" },
] as const

/** Mirrors ISecurityRoom */
export type SubmissionSecurityRoomRow = {
  id: string
  code: string
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionSecurityRoomLight = SubmissionAvailabilityComponent & {
  securityRoomId: string
}
export type SubmissionSecurityRoomFan = SubmissionAvailabilityComponent & {
  securityRoomId: string
}
export type SubmissionSecurityRoomCctvMonitor =
  SubmissionAvailabilityComponent & { securityRoomId: string }
export type SubmissionSecurityRoomCommunicationDevice =
  SubmissionAvailabilityComponent & { securityRoomId: string }
export type SubmissionSecurityRoomFloor = SubmissionAvailabilityComponent & {
  securityRoomId: string
}
export type SubmissionSecurityRoomToilet = SubmissionAvailabilityComponent & {
  securityRoomId: string
}

export type SubmissionSecurityRoomComponents = {
  securityRoomId: string
  light: SubmissionSecurityRoomLight
  fan: SubmissionSecurityRoomFan
  cctvMonitor: SubmissionSecurityRoomCctvMonitor
  communicationDevice: SubmissionSecurityRoomCommunicationDevice
  floor: SubmissionSecurityRoomFloor
  toilet: SubmissionSecurityRoomToilet
}

export const SUBMISSION_SECURITY_ROOM_COMPONENT_FIELDS = [
  { key: "light", label: "Light", schemaEntity: "ISecurityRoomLight" },
  { key: "fan", label: "Fan", schemaEntity: "ISecurityRoomFan" },
  {
    key: "cctvMonitor",
    label: "CCTV Monitor",
    schemaEntity: "ISecurityRoomCCTVMonitor",
  },
  {
    key: "communicationDevice",
    label: "Communication Device",
    schemaEntity: "ISecurityRoomCommunicationDevice",
  },
  { key: "floor", label: "Floor", schemaEntity: "ISecurityRoomFloor" },
  { key: "toilet", label: "Toilet", schemaEntity: "ISecurityRoomToilet" },
] as const
