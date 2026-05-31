import {
  CRECHE_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import type {
  SubmissionCrecheComponents,
  SubmissionCrecheRow,
  SubmissionPestControlRow,
} from "@/modules/camp-management/types/submission-other-facilities"

function crecheImages(prefix: string, label: string) {
  return submissionImages(prefix, [CRECHE_PHOTO, CRECHE_PHOTO], label)
}

function pestControlImages(prefix: string, label: string) {
  return submissionImages(prefix, [CRECHE_PHOTO], label)
}

function componentImages(prefix: string, label: string) {
  return submissionImages(prefix, [CRECHE_PHOTO], label)
}

function buildCrecheComponents(
  crecheId: string,
  prefix: string,
  cotCount: number,
): SubmissionCrecheComponents {
  const item = (key: string, label: string, remark: string) => ({
    crecheId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    crecheId,
    light: item("light", "Light", "Natural and artificial lighting adequate."),
    fan: item("fan", "Fan", "Ceiling fan for ventilation."),
    waterSupply: item(
      "water",
      "Water Supply",
      "Drinking water and wash basin available.",
    ),
    floor: item("floor", "Floor", "Clean, non-slip flooring."),
    cot: {
      crecheId,
      available: true,
      remark: "Child cots with clean bedding.",
      count: cotCount,
      images: componentImages(`${prefix}-cot`, "Cot"),
    },
    toilet: item("toilet", "Toilet", "Child-friendly toilet facility."),
  }
}

const SUB_0005_CRECHEs: SubmissionCrecheRow[] = [
  {
    id: "creche-001",
    code: "CR-001",
    areaLabel: "200 sq ft",
    status: "active",
    issueCount: 0,
    remark: "Primary creche near Block A with capacity for 20 children.",
    images: crecheImages("creche-001", "Creche CR-001"),
  },
  {
    id: "creche-002",
    code: "CR-002",
    areaLabel: "150 sq ft",
    status: "under_construction",
    issueCount: 1,
    remark: "Secondary creche setup in progress near dining area.",
    images: crecheImages("creche-002", "Creche CR-002"),
  },
]

const SUB_0005_CRECHE_COMPONENTS: Record<string, SubmissionCrecheComponents> =
  {
    "creche-001": buildCrecheComponents("creche-001", "cr-001", 10),
    "creche-002": buildCrecheComponents("creche-002", "cr-002", 6),
  }

const SUB_0005_PEST_CONTROLS: SubmissionPestControlRow[] = [
  {
    id: "pest-001",
    code: "PC-001",
    type: "fumigation",
    scheduledDateLabel: "15 May 2024",
    conductedDateLabel: "15 May 2024",
    conductedBy: "SafeGuard Pest Services",
    status: "completed",
    issueCount: 0,
    remark: "Full camp fumigation — all blocks covered.",
    images: pestControlImages("pest-001", "Pest Control PC-001"),
  },
  {
    id: "pest-002",
    code: "PC-002",
    type: "spraying",
    scheduledDateLabel: "22 May 2024",
    conductedDateLabel: "22 May 2024",
    conductedBy: "SafeGuard Pest Services",
    status: "completed",
    issueCount: 1,
    remark: "Kitchen and dining area anti-rodent spray.",
    images: pestControlImages("pest-002", "Pest Control PC-002"),
  },
  {
    id: "pest-003",
    code: "PC-003",
    type: "trapping",
    scheduledDateLabel: "01 Jun 2024",
    conductedBy: "Camp Maintenance Team",
    status: "scheduled",
    issueCount: 0,
    images: pestControlImages("pest-003", "Pest Control PC-003"),
  },
]

function emptyIfNotSub0005<T>(submissionNo: string, data: T): T | [] {
  return submissionNo === "SUB-0005" ? data : []
}

export function getSubmissionCreches(
  submissionNo: string,
): SubmissionCrecheRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_CRECHEs)
  return mergeFreshSubmissionSectionItems(submissionNo, "other-creche", fallbackItems)
}

export function getSubmissionCrecheById(
  submissionNo: string,
  crecheId: string,
): SubmissionCrecheRow | undefined {
  return getSubmissionCreches(submissionNo).find((item) => item.id === crecheId)
}

export function getSubmissionCrecheComponents(
  submissionNo: string,
  crecheId: string,
): SubmissionCrecheComponents | undefined {
  if (submissionNo !== "SUB-0005") {
    return undefined
  }
  return SUB_0005_CRECHE_COMPONENTS[crecheId]
}

export function getSubmissionPestControls(
  submissionNo: string,
): SubmissionPestControlRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_PEST_CONTROLS)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "other-pest-control",
    fallbackItems,
  )
}

export function createEmptySubmissionCreche(sequence: number): SubmissionCrecheRow {
  return {
    id: `creche-${sequence}`,
    code: `CR-${sequence}`,
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionPestControl(
  sequence: number,
): SubmissionPestControlRow {
  return {
    id: `pest-${sequence}`,
    code: `PC-${sequence}`,
    type: "other",
    scheduledDateLabel: "",
    conductedDateLabel: "",
    conductedBy: "",
    status: "scheduled",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionPestControlById(
  submissionNo: string,
  pestControlId: string,
): SubmissionPestControlRow | undefined {
  return getSubmissionPestControls(submissionNo).find(
    (item) => item.id === pestControlId,
  )
}
