import type {
  SubmissionAvailabilityComponent,
  SubmissionAvailabilityComponentWithCount,
} from "@/modules/camp-management/types/submission-availability-component"
import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"
import type { SubmissionFacilityStatus } from "@/modules/camp-management/types/submission-sanitation"
import { FACILITY_STATUS_LABELS } from "@/modules/camp-management/types/submission-sanitation"

export { FACILITY_STATUS_LABELS }

export type SubmissionUtilityStatus = "active" | "inactive" | "under_maintenance"

export const UTILITY_STATUS_LABELS: Record<SubmissionUtilityStatus, string> = {
  active: "Active",
  inactive: "Inactive",
  under_maintenance: "Under Maintenance",
}

export type SubmissionROPlantRow = {
  id: string
  code: string
  areaLabel: string
  capacityKL: number
  rejectWaterKL: number
  status: SubmissionUtilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionROPlantFilter = SubmissionAvailabilityComponent & {
  roPlantId: string
}
export type SubmissionROPlantTank = SubmissionAvailabilityComponent & {
  roPlantId: string
}
export type SubmissionROPlantPump = SubmissionAvailabilityComponent & {
  roPlantId: string
}
export type SubmissionROPlantPower = SubmissionAvailabilityComponent & {
  roPlantId: string
}

export type SubmissionROPlantComponents = {
  roPlantId: string
  filter: SubmissionROPlantFilter
  tank: SubmissionROPlantTank
  pump: SubmissionROPlantPump
  power: SubmissionROPlantPower
}

export const SUBMISSION_RO_PLANT_COMPONENT_FIELDS = [
  { key: "filter", label: "Filter", schemaEntity: "IROPlantFilter" },
  { key: "tank", label: "Tank", schemaEntity: "IROPlantTank" },
  { key: "pump", label: "Pump", schemaEntity: "IROPlantPump" },
  { key: "power", label: "Power", schemaEntity: "IROPlantPower" },
] as const

export type SubmissionSTPRow = {
  id: string
  code: string
  areaLabel: string
  capacityKL: number
  status: SubmissionUtilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionSTPInlet = SubmissionAvailabilityComponent & { stpId: string }
export type SubmissionSTPOutlet = SubmissionAvailabilityComponent & { stpId: string }
export type SubmissionSTPPump = SubmissionAvailabilityComponent & { stpId: string }
export type SubmissionSTPPower = SubmissionAvailabilityComponent & { stpId: string }

export type SubmissionSTPComponents = {
  stpId: string
  inlet: SubmissionSTPInlet
  outlet: SubmissionSTPOutlet
  pump: SubmissionSTPPump
  power: SubmissionSTPPower
}

export const SUBMISSION_STP_COMPONENT_FIELDS = [
  { key: "inlet", label: "Inlet", schemaEntity: "ISTPInlet" },
  { key: "outlet", label: "Outlet", schemaEntity: "ISTPOutlet" },
  { key: "pump", label: "Pump", schemaEntity: "ISTPPump" },
  { key: "power", label: "Power", schemaEntity: "ISTPPower" },
] as const

export type SubmissionOWCRow = {
  id: string
  code: string
  capacityKG: number
  status: SubmissionUtilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionOWCBin = SubmissionAvailabilityComponentWithCount & {
  owcId: string
}
export type SubmissionOWCShredder = SubmissionAvailabilityComponent & {
  owcId: string
}
export type SubmissionOWCPower = SubmissionAvailabilityComponent & { owcId: string }

export type SubmissionOWCComponents = {
  owcId: string
  bin: SubmissionOWCBin
  shredder: SubmissionOWCShredder
  power: SubmissionOWCPower
}

export const SUBMISSION_OWC_COMPONENT_FIELDS = [
  { key: "bin", label: "Bin", schemaEntity: "IOWCBin" },
  { key: "shredder", label: "Shredder", schemaEntity: "IOWCShredder" },
  { key: "power", label: "Power", schemaEntity: "IOWCPower" },
] as const

export type SubmissionGeneratorRoomRow = {
  id: string
  code: string
  areaLabel: string
  status: SubmissionFacilityStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}

export type SubmissionGeneratorRoomGenerator = SubmissionAvailabilityComponent & {
  capacityKVA: number
  generatorRoomId: string
}
export type SubmissionGeneratorRoomFuelTank = SubmissionAvailabilityComponent & {
  capacityLiters: number
  generatorRoomId: string
}
export type SubmissionGeneratorRoomExhaust = SubmissionAvailabilityComponent & {
  generatorRoomId: string
}
export type SubmissionGeneratorRoomLight = SubmissionAvailabilityComponent & {
  generatorRoomId: string
}
export type SubmissionGeneratorRoomVentilation = SubmissionAvailabilityComponent & {
  generatorRoomId: string
}
export type SubmissionGeneratorRoomFireExtinguisher =
  SubmissionAvailabilityComponent & { generatorRoomId: string }

export type SubmissionGeneratorRoomComponents = {
  generatorRoomId: string
  generator: SubmissionGeneratorRoomGenerator
  fuelTank: SubmissionGeneratorRoomFuelTank
  exhaust: SubmissionGeneratorRoomExhaust
  light: SubmissionGeneratorRoomLight
  ventilation: SubmissionGeneratorRoomVentilation
  fireExtinguisher: SubmissionGeneratorRoomFireExtinguisher
}

export const SUBMISSION_GENERATOR_ROOM_COMPONENT_FIELDS = [
  {
    key: "generator",
    label: "Generator",
    schemaEntity: "IGeneratorRoomGenerator",
  },
  {
    key: "fuelTank",
    label: "Fuel Tank",
    schemaEntity: "IGeneratorRoomFuelTank",
  },
  { key: "exhaust", label: "Exhaust", schemaEntity: "IGeneratorRoomExhaust" },
  { key: "light", label: "Light", schemaEntity: "IGeneratorRoomLight" },
  {
    key: "ventilation",
    label: "Ventilation",
    schemaEntity: "IGeneratorRoomVentilation",
  },
  {
    key: "fireExtinguisher",
    label: "Fire Extinguisher",
    schemaEntity: "IGeneratorRoomFireExtinguisher",
  },
] as const

export function getGeneratorComponentExtraFields(
  key: string,
  components: SubmissionGeneratorRoomComponents,
): { label: string; value: string }[] {
  if (key === "generator") {
    return [
      { label: "Capacity (KVA)", value: components.generator.capacityKVA.toString() },
    ]
  }
  if (key === "fuelTank") {
    return [
      {
        label: "Capacity (L)",
        value: components.fuelTank.capacityLiters.toString(),
      },
    ]
  }
  return []
}
