import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  FOOD_DINING_PHOTO,
  FOOD_KITCHEN_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type {
  SubmissionCookingComponents,
  SubmissionCookingRow,
  SubmissionDiningAreaComponents,
  SubmissionDiningAreaRow,
} from "@/modules/camp-management/types/submission-food"

function cookingImages(prefix: string, label: string) {
  return submissionImages(prefix, [FOOD_KITCHEN_PHOTO, FOOD_KITCHEN_PHOTO], label)
}

function diningImages(prefix: string, label: string) {
  return submissionImages(prefix, [FOOD_DINING_PHOTO, FOOD_DINING_PHOTO], label)
}

function componentImages(prefix: string, label: string) {
  return submissionImages(prefix, [FOOD_KITCHEN_PHOTO], label)
}

function diningComponentImages(prefix: string, label: string) {
  return submissionImages(prefix, [FOOD_DINING_PHOTO], label)
}

function buildCookingComponents(
  cookingId: string,
  prefix: string,
): SubmissionCookingComponents {
  const item = (key: string, label: string, remark: string) => ({
    cookingId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    cookingId,
    stove: item("stove", "Stove", "LPG stoves with safety regulators."),
    waterSupply: item(
      "water-supply",
      "Water Supply",
      "Dedicated tap for cooking area.",
    ),
    exhaust: item("exhaust", "Exhaust", "Exhaust chimney installed above stoves."),
    light: item("light", "Light", "Adequate ceiling lighting."),
    floor: item("floor", "Floor", "Non-slip tiled kitchen floor."),
    roof: item("roof", "Roof", "Covered roof with ventilation gaps."),
    storage: item("storage", "Storage", "Dry storage shelves for provisions."),
  }
}

function buildDiningComponents(
  diningAreaId: string,
  prefix: string,
  tableCount: number,
  benchCount: number,
): SubmissionDiningAreaComponents {
  const item = (key: string, label: string, remark: string) => ({
    diningAreaId,
    available: true,
    remark,
    images: diningComponentImages(`${prefix}-${key}`, label),
  })

  return {
    diningAreaId,
    table: {
      ...item("table", "Table", `${tableCount} dining tables provided.`),
      count: tableCount,
    },
    bench: {
      ...item("bench", "Bench", `${benchCount} benches for seating.`),
      count: benchCount,
    },
    light: item("light", "Light", "Overhead lighting across dining area."),
    fan: item("fan", "Fan", "Ceiling fans for ventilation."),
    waterSupply: item(
      "water-supply",
      "Water Supply",
      "Drinking water point nearby.",
    ),
    floor: item("floor", "Floor", "Clean cement finish."),
  }
}

const SUB_0005_COOKING: SubmissionCookingRow[] = [
  {
    id: "cooking-001",
    code: "CK-001",
    type: "enclosed",
    areaLabel: "30 ft × 20 ft",
    status: "active",
    issueCount: 1,
    remark: "Main kitchen serving all blocks.",
    images: cookingImages("cooking-001", "Cooking CK-001"),
  },
  {
    id: "cooking-002",
    code: "CK-002",
    type: "open",
    areaLabel: "20 ft × 15 ft",
    status: "active",
    issueCount: 0,
    images: cookingImages("cooking-002", "Cooking CK-002"),
  },
  {
    id: "cooking-003",
    code: "CK-003",
    type: "enclosed",
    areaLabel: "25 ft × 18 ft",
    status: "active",
    issueCount: 2,
    remark: "Secondary kitchen for night shift meals.",
    images: cookingImages("cooking-003", "Cooking CK-003"),
  },
]

const SUB_0005_DINING: SubmissionDiningAreaRow[] = [
  {
    id: "dining-001",
    code: "DIN-001",
    type: "enclosed",
    areaLabel: "40 ft × 30 ft",
    capacity: 120,
    status: "active",
    issueCount: 1,
    remark: "Primary dining hall adjacent to CK-001.",
    images: diningImages("dining-001", "Dining DIN-001"),
  },
  {
    id: "dining-002",
    code: "DIN-002",
    type: "open",
    areaLabel: "35 ft × 25 ft",
    capacity: 80,
    status: "active",
    issueCount: 0,
    images: diningImages("dining-002", "Dining DIN-002"),
  },
]

const SUB_0005_COOKING_COMPONENTS: Record<string, SubmissionCookingComponents> =
  {
    "cooking-001": buildCookingComponents("cooking-001", "ck001"),
    "cooking-002": buildCookingComponents("cooking-002", "ck002"),
    "cooking-003": {
      ...buildCookingComponents("cooking-003", "ck003"),
      exhaust: {
        cookingId: "cooking-003",
        available: false,
        remark: "Exhaust chimney incomplete — compliance review pending.",
        images: componentImages("ck003-exhaust", "Exhaust"),
      },
    },
  }

const SUB_0005_DINING_COMPONENTS: Record<string, SubmissionDiningAreaComponents> =
  {
    "dining-001": buildDiningComponents("dining-001", "din001", 15, 30),
    "dining-002": buildDiningComponents("dining-002", "din002", 10, 20),
  }

export function createEmptySubmissionCooking(sequence: number): SubmissionCookingRow {
  return {
    id: `cooking-${sequence}`,
    code: `CK-${sequence}`,
    type: "open",
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionDiningArea(
  sequence: number,
): SubmissionDiningAreaRow {
  return {
    id: `dining-${sequence}`,
    code: `DIN-${sequence}`,
    type: "open",
    areaLabel: "",
    capacity: 0,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionCookingAreas(
  submissionNo: string,
): SubmissionCookingRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_COOKING : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "food-cooking",
    fallbackItems,
  )
}

export function getSubmissionCookingById(
  submissionNo: string,
  cookingId: string,
): SubmissionCookingRow | undefined {
  return getSubmissionCookingAreas(submissionNo).find(
    (item) => item.id === cookingId,
  )
}

export function getSubmissionCookingComponents(
  submissionNo: string,
  cookingId: string,
): SubmissionCookingComponents | null {
  if (submissionNo !== "SUB-0005") {
    return null
  }
  return SUB_0005_COOKING_COMPONENTS[cookingId] ?? null
}

export function getSubmissionDiningAreas(
  submissionNo: string,
): SubmissionDiningAreaRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_DINING : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "food-dining",
    fallbackItems,
  )
}

export function getSubmissionDiningAreaById(
  submissionNo: string,
  diningAreaId: string,
): SubmissionDiningAreaRow | undefined {
  return getSubmissionDiningAreas(submissionNo).find(
    (item) => item.id === diningAreaId,
  )
}

export function getSubmissionDiningComponents(
  submissionNo: string,
  diningAreaId: string,
): SubmissionDiningAreaComponents | null {
  if (submissionNo !== "SUB-0005") {
    return null
  }
  return SUB_0005_DINING_COMPONENTS[diningAreaId] ?? null
}
