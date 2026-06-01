import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  UTILITY_GENERATOR_PHOTO,
  UTILITY_PLANT_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type {
  SubmissionGeneratorRoomComponents,
  SubmissionGeneratorRoomRow,
  SubmissionOWCComponents,
  SubmissionOWCRow,
  SubmissionROPlantComponents,
  SubmissionROPlantRow,
  SubmissionSTPComponents,
  SubmissionSTPRow,
} from "@/modules/camp-management/types/submission-utilities"

function plantImages(prefix: string, label: string) {
  return submissionImages(prefix, [UTILITY_PLANT_PHOTO, UTILITY_PLANT_PHOTO], label)
}

function generatorImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [UTILITY_GENERATOR_PHOTO, UTILITY_GENERATOR_PHOTO],
    label,
  )
}

function componentImages(prefix: string, label: string) {
  return submissionImages(prefix, [UTILITY_PLANT_PHOTO], label)
}

function buildROComponents(
  roPlantId: string,
  prefix: string,
): SubmissionROPlantComponents {
  const item = (key: string, label: string, remark: string) => ({
    roPlantId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })
  return {
    roPlantId,
    filter: item("filter", "Filter", "Multi-stage RO filters installed."),
    tank: item("tank", "Tank", "Storage tank with level indicator."),
    pump: item("pump", "Pump", "Booster pump operational."),
    power: item("power", "Power", "Dedicated power supply with backup."),
  }
}

function buildSTPComponents(
  stpId: string,
  prefix: string,
): SubmissionSTPComponents {
  const item = (key: string, label: string, remark: string) => ({
    stpId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })
  return {
    stpId,
    inlet: item("inlet", "Inlet", "Sewage inlet chamber clear."),
    outlet: item("outlet", "Outlet", "Treated water outlet functional."),
    pump: item("pump", "Pump", "STP pump running normally."),
    power: item("power", "Power", "Power connection verified."),
  }
}

function buildOWCComponents(owcId: string, prefix: string): SubmissionOWCComponents {
  return {
    owcId,
    bin: {
      owcId,
      available: true,
      count: 4,
      remark: "4 OWC bins for wet waste segregation.",
      images: componentImages(`${prefix}-bin`, "Bin"),
    },
    shredder: {
      owcId,
      available: true,
      remark: "Shredder for dry waste processing.",
      images: componentImages(`${prefix}-shredder`, "Shredder"),
    },
    power: {
      owcId,
      available: true,
      remark: "Power supply for OWC unit.",
      images: componentImages(`${prefix}-power`, "Power"),
    },
  }
}

function buildGeneratorComponents(
  generatorRoomId: string,
  prefix: string,
): SubmissionGeneratorRoomComponents {
  const item = (key: string, label: string, remark: string) => ({
    generatorRoomId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })
  return {
    generatorRoomId,
    generator: {
      ...item("generator", "Generator", "125 KVA diesel generator."),
      capacityKVA: 125,
    },
    fuelTank: {
      ...item("fuel-tank", "Fuel Tank", "Underground fuel storage."),
      capacityLiters: 500,
    },
    exhaust: item("exhaust", "Exhaust", "Exhaust pipe routed outside room."),
    light: item("light", "Light", "Room lighting adequate."),
    ventilation: item("ventilation", "Ventilation", "Ventilation louvers installed."),
    fireExtinguisher: item(
      "extinguisher",
      "Fire Extinguisher",
      "CO2 extinguisher at room entry.",
    ),
  }
}

const SUB_0005_RO_PLANTS: SubmissionROPlantRow[] = [
  {
    id: "ro-001",
    code: "RO-001",
    areaLabel: "12 ft × 10 ft",
    capacityKL: 5,
    rejectWaterKL: 2,
    status: "active",
    issueCount: 0,
    remark: "Main RO plant for drinking water.",
    images: plantImages("ro-001", "RO Plant RO-001"),
  },
  {
    id: "ro-002",
    code: "RO-002",
    areaLabel: "10 ft × 8 ft",
    capacityKL: 3,
    rejectWaterKL: 1.2,
    status: "under_maintenance",
    issueCount: 1,
    images: plantImages("ro-002", "RO Plant RO-002"),
  },
]

const SUB_0005_STPS: SubmissionSTPRow[] = [
  {
    id: "stp-001",
    code: "STP-001",
    areaLabel: "20 ft × 15 ft",
    capacityKL: 50,
    status: "active",
    issueCount: 1,
    remark: "Central sewage treatment plant.",
    images: plantImages("stp-001", "STP STP-001"),
  },
  {
    id: "stp-002",
    code: "STP-002",
    areaLabel: "15 ft × 12 ft",
    capacityKL: 30,
    status: "active",
    issueCount: 0,
    images: plantImages("stp-002", "STP STP-002"),
  },
]

const SUB_0005_OWCS: SubmissionOWCRow[] = [
  {
    id: "owc-001",
    code: "OWC-001",
    capacityKG: 200,
    status: "active",
    issueCount: 0,
    remark: "Organic waste converter near kitchen.",
    images: plantImages("owc-001", "OWC OWC-001"),
  },
  {
    id: "owc-002",
    code: "OWC-002",
    capacityKG: 150,
    status: "active",
    issueCount: 1,
    images: plantImages("owc-002", "OWC OWC-002"),
  },
]

const SUB_0005_GENERATOR_ROOMS: SubmissionGeneratorRoomRow[] = [
  {
    id: "gen-001",
    code: "GEN-001",
    areaLabel: "15 ft × 12 ft",
    status: "active",
    issueCount: 0,
    remark: "Main generator room near camp office.",
    images: generatorImages("gen-001", "Generator GEN-001"),
  },
  {
    id: "gen-002",
    code: "GEN-002",
    areaLabel: "12 ft × 10 ft",
    status: "active",
    issueCount: 2,
    images: generatorImages("gen-002", "Generator GEN-002"),
  },
]

const SUB_0005_RO_COMPONENTS: Record<string, SubmissionROPlantComponents> = {
  "ro-001": buildROComponents("ro-001", "ro001"),
  "ro-002": buildROComponents("ro-002", "ro002"),
}

const SUB_0005_STP_COMPONENTS: Record<string, SubmissionSTPComponents> = {
  "stp-001": buildSTPComponents("stp-001", "stp001"),
  "stp-002": buildSTPComponents("stp-002", "stp002"),
}

const SUB_0005_OWC_COMPONENTS: Record<string, SubmissionOWCComponents> = {
  "owc-001": buildOWCComponents("owc-001", "owc001"),
  "owc-002": buildOWCComponents("owc-002", "owc002"),
}

const SUB_0005_GENERATOR_COMPONENTS: Record<
  string,
  SubmissionGeneratorRoomComponents
> = {
  "gen-001": buildGeneratorComponents("gen-001", "gen001"),
  "gen-002": {
    ...buildGeneratorComponents("gen-002", "gen002"),
    generator: {
      generatorRoomId: "gen-002",
      available: false,
      capacityKVA: 62.5,
      remark: "Generator under repair — backup unit pending.",
      images: componentImages("gen002-generator", "Generator"),
    },
  },
}

export function createEmptySubmissionROPlant(sequence: number): SubmissionROPlantRow {
  return {
    id: `ro-${sequence}`,
    code: `RO-${sequence}`,
    areaLabel: "",
    capacityKL: 0,
    rejectWaterKL: 0,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionSTP(sequence: number): SubmissionSTPRow {
  return {
    id: `stp-${sequence}`,
    code: `STP-${sequence}`,
    areaLabel: "",
    capacityKL: 0,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionOWC(sequence: number): SubmissionOWCRow {
  return {
    id: `owc-${sequence}`,
    code: `OWC-${sequence}`,
    capacityKG: 0,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionGeneratorRoom(
  sequence: number,
): SubmissionGeneratorRoomRow {
  return {
    id: `gen-${sequence}`,
    code: `GEN-${sequence}`,
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

function singleUtilityItem<T>(items: T[]) {
  return items.slice(0, 1)
}

export function getSubmissionROPlants(submissionNo: string): SubmissionROPlantRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_RO_PLANTS : []
  return singleUtilityItem(
    mergeFreshSubmissionSectionItems(
    submissionNo,
    "utilities-ro-plant",
    fallbackItems,
    ),
  )
}

export function getSubmissionROPlantById(
  submissionNo: string,
  roPlantId: string,
): SubmissionROPlantRow | undefined {
  return getSubmissionROPlants(submissionNo).find((item) => item.id === roPlantId)
}

export function getSubmissionROPlantComponents(
  submissionNo: string,
  roPlantId: string,
): SubmissionROPlantComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_RO_COMPONENTS[roPlantId] ?? null
}

export function getSubmissionSTPs(submissionNo: string): SubmissionSTPRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_STPS : []
  return singleUtilityItem(
    mergeFreshSubmissionSectionItems(
    submissionNo,
    "utilities-stp",
    fallbackItems,
    ),
  )
}

export function getSubmissionSTPById(
  submissionNo: string,
  stpId: string,
): SubmissionSTPRow | undefined {
  return getSubmissionSTPs(submissionNo).find((item) => item.id === stpId)
}

export function getSubmissionSTPComponents(
  submissionNo: string,
  stpId: string,
): SubmissionSTPComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_STP_COMPONENTS[stpId] ?? null
}

export function getSubmissionOWCs(submissionNo: string): SubmissionOWCRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_OWCS : []
  return singleUtilityItem(
    mergeFreshSubmissionSectionItems(
    submissionNo,
    "utilities-owc",
    fallbackItems,
    ),
  )
}

export function getSubmissionOWCById(
  submissionNo: string,
  owcId: string,
): SubmissionOWCRow | undefined {
  return getSubmissionOWCs(submissionNo).find((item) => item.id === owcId)
}

export function getSubmissionOWCComponents(
  submissionNo: string,
  owcId: string,
): SubmissionOWCComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_OWC_COMPONENTS[owcId] ?? null
}

export function getSubmissionGeneratorRooms(
  submissionNo: string,
): SubmissionGeneratorRoomRow[] {
  const fallbackItems =
    submissionNo === "SUB-0005" ? SUB_0005_GENERATOR_ROOMS : []
  return singleUtilityItem(
    mergeFreshSubmissionSectionItems(
    submissionNo,
    "utilities-generator",
    fallbackItems,
    ),
  )
}

export function getSubmissionGeneratorRoomById(
  submissionNo: string,
  generatorRoomId: string,
): SubmissionGeneratorRoomRow | undefined {
  return getSubmissionGeneratorRooms(submissionNo).find(
    (item) => item.id === generatorRoomId,
  )
}

export function getSubmissionGeneratorRoomComponents(
  submissionNo: string,
  generatorRoomId: string,
): SubmissionGeneratorRoomComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_GENERATOR_COMPONENTS[generatorRoomId] ?? null
}
