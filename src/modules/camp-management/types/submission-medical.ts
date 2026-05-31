import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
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

export type SubmissionAmbulanceStatus =
  | "active"
  | "inactive"
  | "under_maintenance"

export const AMBULANCE_STATUS_LABELS: Record<SubmissionAmbulanceStatus, string> =
  {
    active: "Active",
    inactive: "Inactive",
    under_maintenance: "Under Maintenance",
  }

export type SubmissionVisitSchedule = "fulltime" | "parttime" | "on-call"

export const VISIT_SCHEDULE_LABELS: Record<SubmissionVisitSchedule, string> = {
  fulltime: "Full Time",
  parttime: "Part Time",
  "on-call": "On Call",
}

/** Mirrors IMedicalRoom */
export type SubmissionMedicalRoomRow = {
  id: string
  code: string
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionMedicalRoomLight = SubmissionAvailabilityComponent & {
  medicalRoomId: string
}
export type SubmissionMedicalRoomFan = SubmissionAvailabilityComponent & {
  medicalRoomId: string
}
export type SubmissionMedicalRoomWaterSupply =
  SubmissionAvailabilityComponent & { medicalRoomId: string }
export type SubmissionMedicalRoomFloor = SubmissionAvailabilityComponent & {
  medicalRoomId: string
}
export type SubmissionMedicalRoomCot =
  SubmissionAvailabilityComponentWithCount & { medicalRoomId: string }
export type SubmissionMedicalRoomToilet = SubmissionAvailabilityComponent & {
  medicalRoomId: string
}

export type SubmissionMedicalRoomComponents = {
  medicalRoomId: string
  light: SubmissionMedicalRoomLight
  fan: SubmissionMedicalRoomFan
  waterSupply: SubmissionMedicalRoomWaterSupply
  floor: SubmissionMedicalRoomFloor
  cot: SubmissionMedicalRoomCot
  toilet: SubmissionMedicalRoomToilet
}

export const SUBMISSION_MEDICAL_ROOM_COMPONENT_FIELDS = [
  { key: "light", label: "Light", schemaEntity: "IMedicalRoomLight" },
  { key: "fan", label: "Fan", schemaEntity: "IMedicalRoomFan" },
  {
    key: "waterSupply",
    label: "Water Supply",
    schemaEntity: "IMedicalRoomWaterSupply",
  },
  { key: "floor", label: "Floor", schemaEntity: "IMedicalRoomFloor" },
  { key: "cot", label: "Cot", schemaEntity: "IMedicalRoomCot" },
  { key: "toilet", label: "Toilet", schemaEntity: "IMedicalRoomToilet" },
] as const

/** Mirrors IDoctor */
export type SubmissionDoctorRow = {
  id: string
  name: string
  mobileNumber: string
  qualification: string
  specialization?: string
  registrationNumber: string
  visitSchedule: SubmissionVisitSchedule
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

/** Mirrors INurse */
export type SubmissionNurseRow = {
  id: string
  name: string
  mobileNumber: string
  qualification: string
  registrationNumber: string
  visitSchedule: SubmissionVisitSchedule
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

/** Mirrors IFirstAider */
export type SubmissionFirstAiderRow = {
  id: string
  name: string
  mobileNumber: string
  qualification: string
  certificationNumber?: string
  certificationExpiryLabel?: string
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

/** Mirrors IAmbulance */
export type SubmissionAmbulanceRow = {
  id: string
  code: string
  vehicleNumber: string
  driverName: string
  driverMobile: string
  status: SubmissionAmbulanceStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionAmbulanceFirstAidKit = SubmissionAvailabilityComponent & {
  ambulanceId: string
}
export type SubmissionAmbulanceStretcher = SubmissionAvailabilityComponent & {
  ambulanceId: string
}
export type SubmissionAmbulanceOxygen = SubmissionAvailabilityComponent & {
  ambulanceId: string
}

export type SubmissionAmbulanceComponents = {
  ambulanceId: string
  firstAidKit: SubmissionAmbulanceFirstAidKit
  stretcher: SubmissionAmbulanceStretcher
  oxygen: SubmissionAmbulanceOxygen
}

export const SUBMISSION_AMBULANCE_COMPONENT_FIELDS = [
  {
    key: "firstAidKit",
    label: "First Aid Kit",
    schemaEntity: "IAmbulanceFirstAidKit",
  },
  { key: "stretcher", label: "Stretcher", schemaEntity: "IAmbulanceStretcher" },
  { key: "oxygen", label: "Oxygen", schemaEntity: "IAmbulanceOxygen" },
] as const
