import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  SANITATION_EXTERIOR_PHOTO,
  SANITATION_INTERIOR_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type {
  SubmissionBathroomComponents,
  SubmissionBathroomRow,
  SubmissionToiletComponents,
  SubmissionToiletRow,
  SubmissionWashingAreaRow,
  SubmissionWashingComponents,
} from "@/modules/camp-management/types/submission-sanitation"

function facilityImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [SANITATION_EXTERIOR_PHOTO, SANITATION_INTERIOR_PHOTO],
    label,
  )
}

function componentImages(prefix: string, label: string) {
  return submissionImages(prefix, [SANITATION_INTERIOR_PHOTO], label)
}

function buildToiletComponents(
  toiletId: string,
  prefix: string,
): SubmissionToiletComponents {
  const item = (key: string, label: string, remark: string) => ({
    toiletId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    toiletId,
    door: item("door", "Door", "Solid door with internal latch."),
    lock: item("lock", "Lock", "Lock functional."),
    waterSupply: item(
      "water-supply",
      "Water Supply",
      "Overhead tank connection verified.",
    ),
    light: item("light", "Light", "LED light installed."),
    floor: item("floor", "Floor", "Non-slip tiled floor."),
    ventilation: item(
      "ventilation",
      "Ventilation",
      "Exhaust vent above ceiling level.",
    ),
  }
}

function buildBathroomComponents(
  bathroomId: string,
  prefix: string,
): SubmissionBathroomComponents {
  const item = (key: string, label: string, remark: string) => ({
    bathroomId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    bathroomId,
    door: item("door", "Door", "Privacy door with latch."),
    lock: item("lock", "Lock", "Lock operational."),
    waterSupply: item(
      "water-supply",
      "Water Supply",
      "Continuous water supply available.",
    ),
    light: item("light", "Light", "Ceiling light provided."),
    floor: item("floor", "Floor", "Sloped floor for drainage."),
    ventilation: item(
      "ventilation",
      "Ventilation",
      "Ventilation opening above door level.",
    ),
    drain: item("drain", "Drain", "Floor drain clear and functional."),
  }
}

function buildWashingComponents(
  washingId: string,
  prefix: string,
): SubmissionWashingComponents {
  const item = (key: string, label: string, remark: string) => ({
    washingId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    washingId,
    tap: item("tap", "Tap", "Multiple taps with adequate pressure."),
    drain: item("drain", "Drain", "Central drain with proper slope."),
    light: item("light", "Light", "Area lighting adequate."),
    floor: item("floor", "Floor", "Cement finish with anti-slip coating."),
    ventilation: item(
      "ventilation",
      "Ventilation",
      "Open sides provide natural ventilation.",
    ),
  }
}

const SUB_0005_TOILETS: SubmissionToiletRow[] = [
  {
    id: "toilet-001",
    code: "T-001",
    type: "indian",
    areaLabel: "6 ft × 4 ft",
    status: "active",
    issueCount: 2,
    remark: "Block A ground floor toilet block.",
    images: facilityImages("toilet-001", "Toilet T-001"),
  },
  {
    id: "toilet-002",
    code: "T-002",
    type: "western",
    areaLabel: "6 ft × 5 ft",
    status: "active",
    issueCount: 0,
    images: facilityImages("toilet-002", "Toilet T-002"),
  },
  {
    id: "toilet-003",
    code: "T-003",
    type: "indian",
    areaLabel: "6 ft × 4 ft",
    status: "active",
    issueCount: 1,
    remark: "Female toilet block near dining area.",
    images: facilityImages("toilet-003", "Toilet T-003"),
  },
  {
    id: "toilet-004",
    code: "T-004",
    type: "western",
    areaLabel: "6 ft × 5 ft",
    status: "active",
    issueCount: 0,
    images: facilityImages("toilet-004", "Toilet T-004"),
  },
  {
    id: "toilet-005",
    code: "T-005",
    type: "indian",
    areaLabel: "6 ft × 4 ft",
    status: "under_construction",
    issueCount: 3,
    remark: "Extension block — pending final inspection.",
    images: facilityImages("toilet-005", "Toilet T-005"),
  },
  {
    id: "toilet-006",
    code: "T-006",
    type: "western",
    areaLabel: "6 ft × 5 ft",
    status: "active",
    issueCount: 0,
    images: facilityImages("toilet-006", "Toilet T-006"),
  },
]

const SUB_0005_BATHROOMS: SubmissionBathroomRow[] = [
  {
    id: "bathroom-001",
    code: "BTH-001",
    type: "enclosed",
    areaLabel: "8 ft × 6 ft",
    status: "active",
    issueCount: 1,
    remark: "Shared bathroom for Block A male workers.",
    images: facilityImages("bathroom-001", "Bathroom BTH-001"),
  },
  {
    id: "bathroom-002",
    code: "BTH-002",
    type: "open",
    areaLabel: "10 ft × 8 ft",
    status: "active",
    issueCount: 0,
    images: facilityImages("bathroom-002", "Bathroom BTH-002"),
  },
  {
    id: "bathroom-003",
    code: "BTH-003",
    type: "enclosed",
    areaLabel: "8 ft × 6 ft",
    status: "active",
    issueCount: 2,
    images: facilityImages("bathroom-003", "Bathroom BTH-003"),
  },
  {
    id: "bathroom-004",
    code: "BTH-004",
    type: "open",
    areaLabel: "12 ft × 8 ft",
    status: "active",
    issueCount: 0,
    remark: "Open bathing area near washing zone.",
    images: facilityImages("bathroom-004", "Bathroom BTH-004"),
  },
]

const SUB_0005_WASHING: SubmissionWashingAreaRow[] = [
  {
    id: "washing-001",
    code: "WSH-001",
    type: "open",
    areaLabel: "20 ft × 10 ft",
    status: "active",
    issueCount: 0,
    remark: "Central washing area with 12 taps.",
    images: facilityImages("washing-001", "Washing WSH-001"),
  },
  {
    id: "washing-002",
    code: "WSH-002",
    type: "enclosed",
    areaLabel: "12 ft × 8 ft",
    status: "active",
    issueCount: 1,
    images: facilityImages("washing-002", "Washing WSH-002"),
  },
  {
    id: "washing-003",
    code: "WSH-003",
    type: "open",
    areaLabel: "16 ft × 8 ft",
    status: "active",
    issueCount: 0,
    images: facilityImages("washing-003", "Washing WSH-003"),
  },
]

const SUB_0005_TOILET_COMPONENTS: Record<string, SubmissionToiletComponents> =
  {
    "toilet-001": buildToiletComponents("toilet-001", "t001"),
    "toilet-002": buildToiletComponents("toilet-002", "t002"),
    "toilet-003": {
      ...buildToiletComponents("toilet-003", "t003"),
      ventilation: {
        toiletId: "toilet-003",
        available: false,
        remark: "Ventilation opening blocked — under review.",
        images: componentImages("t003-ventilation", "Ventilation"),
      },
    },
    "toilet-004": buildToiletComponents("toilet-004", "t004"),
    "toilet-005": buildToiletComponents("toilet-005", "t005"),
    "toilet-006": buildToiletComponents("toilet-006", "t006"),
  }

const SUB_0005_BATHROOM_COMPONENTS: Record<
  string,
  SubmissionBathroomComponents
> = {
  "bathroom-001": buildBathroomComponents("bathroom-001", "bth001"),
  "bathroom-002": buildBathroomComponents("bathroom-002", "bth002"),
  "bathroom-003": {
    ...buildBathroomComponents("bathroom-003", "bth003"),
    drain: {
      bathroomId: "bathroom-003",
      available: false,
      remark: "Drain partially blocked — maintenance scheduled.",
      images: componentImages("bth003-drain", "Drain"),
    },
  },
  "bathroom-004": buildBathroomComponents("bathroom-004", "bth004"),
}

const SUB_0005_WASHING_COMPONENTS: Record<
  string,
  SubmissionWashingComponents
> = {
  "washing-001": buildWashingComponents("washing-001", "wsh001"),
  "washing-002": buildWashingComponents("washing-002", "wsh002"),
  "washing-003": buildWashingComponents("washing-003", "wsh003"),
}

export function createEmptySubmissionToilet(sequence: number): SubmissionToiletRow {
  return {
    id: `toilet-${sequence}`,
    code: `T-${sequence}`,
    type: "indian",
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionBathroom(
  sequence: number,
): SubmissionBathroomRow {
  return {
    id: `bathroom-${sequence}`,
    code: `BTH-${sequence}`,
    type: "enclosed",
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionWashingArea(
  sequence: number,
): SubmissionWashingAreaRow {
  return {
    id: `washing-${sequence}`,
    code: `WSH-${sequence}`,
    type: "open",
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionToilets(submissionNo: string): SubmissionToiletRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_TOILETS : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "sanitation-toilets",
    fallbackItems,
  )
}

export function getSubmissionToiletById(
  submissionNo: string,
  toiletId: string,
): SubmissionToiletRow | undefined {
  return getSubmissionToilets(submissionNo).find((item) => item.id === toiletId)
}

export function getSubmissionToiletComponents(
  submissionNo: string,
  toiletId: string,
): SubmissionToiletComponents | null {
  if (submissionNo !== "SUB-0005") {
    return null
  }
  return SUB_0005_TOILET_COMPONENTS[toiletId] ?? null
}

export function getSubmissionBathrooms(
  submissionNo: string,
): SubmissionBathroomRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_BATHROOMS : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "sanitation-bathrooms",
    fallbackItems,
  )
}

export function getSubmissionBathroomById(
  submissionNo: string,
  bathroomId: string,
): SubmissionBathroomRow | undefined {
  return getSubmissionBathrooms(submissionNo).find(
    (item) => item.id === bathroomId,
  )
}

export function getSubmissionBathroomComponents(
  submissionNo: string,
  bathroomId: string,
): SubmissionBathroomComponents | null {
  if (submissionNo !== "SUB-0005") {
    return null
  }
  return SUB_0005_BATHROOM_COMPONENTS[bathroomId] ?? null
}

export function getSubmissionWashingAreas(
  submissionNo: string,
): SubmissionWashingAreaRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_WASHING : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "sanitation-washing",
    fallbackItems,
  )
}

export function getSubmissionWashingAreaById(
  submissionNo: string,
  washingId: string,
): SubmissionWashingAreaRow | undefined {
  return getSubmissionWashingAreas(submissionNo).find(
    (item) => item.id === washingId,
  )
}

export function getSubmissionWashingComponents(
  submissionNo: string,
  washingId: string,
): SubmissionWashingComponents | null {
  if (submissionNo !== "SUB-0005") {
    return null
  }
  return SUB_0005_WASHING_COMPONENTS[washingId] ?? null
}
