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

export type SubmissionFirePointRow = {
  id: string
  code: string
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionFireExtinguisher =
  SubmissionAvailabilityComponentWithCount & { firePointId: string }
export type SubmissionFireBucket = SubmissionAvailabilityComponentWithCount & {
  firePointId: string
}
export type SubmissionSandBucket = SubmissionAvailabilityComponentWithCount & {
  firePointId: string
}
export type SubmissionFireHose = SubmissionAvailabilityComponent & {
  firePointId: string
}

export type SubmissionFirePointComponents = {
  firePointId: string
  fireExtinguisher: SubmissionFireExtinguisher
  fireBucket: SubmissionFireBucket
  sandBucket: SubmissionSandBucket
  fireHose: SubmissionFireHose
}

export const SUBMISSION_FIRE_POINT_COMPONENT_FIELDS = [
  {
    key: "fireExtinguisher",
    label: "Fire Extinguisher",
    schemaEntity: "IFireExtinguisher",
  },
  { key: "fireBucket", label: "Fire Bucket", schemaEntity: "IFireBucket" },
  { key: "sandBucket", label: "Sand Bucket", schemaEntity: "ISandBucket" },
  { key: "fireHose", label: "Fire Hose", schemaEntity: "IFireHose" },
] as const

export type SubmissionAssemblyPointRow = {
  id: string
  code: string
  locationLabel: string
  capacity: number
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionAssemblyPointSignage = SubmissionAvailabilityComponent & {
  assemblyPointId: string
}
export type SubmissionAssemblyPointLight = SubmissionAvailabilityComponent & {
  assemblyPointId: string
}

export type SubmissionAssemblyPointComponents = {
  assemblyPointId: string
  signage: SubmissionAssemblyPointSignage
  light: SubmissionAssemblyPointLight
}

export const SUBMISSION_ASSEMBLY_POINT_COMPONENT_FIELDS = [
  {
    key: "signage",
    label: "Signage",
    schemaEntity: "IAssemblyPointSignage",
  },
  { key: "light", label: "Light", schemaEntity: "IAssemblyPointLight" },
] as const

export type SubmissionAlertSystemType =
  | "siren"
  | "pa-system"
  | "bell"
  | "other"

export const ALERT_SYSTEM_TYPE_LABELS: Record<
  SubmissionAlertSystemType,
  string
> = {
  siren: "Siren",
  "pa-system": "PA System",
  bell: "Bell",
  other: "Other",
}

export type SubmissionAlertSystemRow = {
  id: string
  code: string
  type: SubmissionAlertSystemType
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionAlertSystemSiren = SubmissionAvailabilityComponent & {
  alertSystemId: string
}
export type SubmissionAlertSystemSpeaker = SubmissionAvailabilityComponent & {
  alertSystemId: string
}
export type SubmissionAlertSystemLight = SubmissionAvailabilityComponent & {
  alertSystemId: string
}
export type SubmissionAlertSystemPower = SubmissionAvailabilityComponent & {
  alertSystemId: string
}

export type SubmissionAlertSystemComponents = {
  alertSystemId: string
  siren: SubmissionAlertSystemSiren
  speaker: SubmissionAlertSystemSpeaker
  light: SubmissionAlertSystemLight
  power: SubmissionAlertSystemPower
}

export const SUBMISSION_ALERT_SYSTEM_COMPONENT_FIELDS = [
  { key: "siren", label: "Siren", schemaEntity: "IAlertSystemSiren" },
  { key: "speaker", label: "Speaker", schemaEntity: "IAlertSystemSpeaker" },
  { key: "light", label: "Light", schemaEntity: "IAlertSystemLight" },
  { key: "power", label: "Power", schemaEntity: "IAlertSystemPower" },
] as const

export type SubmissionFencingType =
  | "barbed-wire"
  | "chain-link"
  | "wall"
  | "wooden"
  | "other"

export const FENCING_TYPE_LABELS: Record<SubmissionFencingType, string> = {
  "barbed-wire": "Barbed Wire",
  "chain-link": "Chain Link",
  wall: "Wall",
  wooden: "Wooden",
  other: "Other",
}

export type SubmissionFencingRow = {
  id: string
  code: string
  type: SubmissionFencingType
  lengthMeters: number
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionFencingGate = SubmissionAvailabilityComponentWithCount & {
  fencingId: string
}
export type SubmissionFencingLight = SubmissionAvailabilityComponent & {
  fencingId: string
}

export type SubmissionFencingComponents = {
  fencingId: string
  gate: SubmissionFencingGate
  light: SubmissionFencingLight
}

export const SUBMISSION_FENCING_COMPONENT_FIELDS = [
  { key: "gate", label: "Gate", schemaEntity: "IFencingGate" },
  { key: "light", label: "Light", schemaEntity: "IFencingLight" },
] as const
