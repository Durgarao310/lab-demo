import { SUB_0005_BLOCKS } from "@/modules/camp-management/data/mock-submission-blocks-data"
import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  WASTE_BIN_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type {
  SubmissionWasteBin,
  SubmissionWasteRow,
} from "@/modules/camp-management/types/submission-waste"

function binImages(prefix: string, label: string) {
  return submissionImages(prefix, [WASTE_BIN_PHOTO], label)
}

function buildWasteBin(
  prefix: string,
  label: string,
  count: number,
  remark: string,
): SubmissionWasteBin {
  return {
    count,
    remark,
    images: binImages(prefix, label),
  }
}

function buildWasteRow(
  block: (typeof SUB_0005_BLOCKS)[number],
  binCounts: { blue: number; green: number; yellow: number },
  issueCount: number,
  status: SubmissionWasteRow["status"] = "active",
): SubmissionWasteRow {
  const prefix = `waste-${block.id}`
  return {
    id: `waste-${block.id}`,
    blockId: block.id,
    blockCode: block.code,
    blockName: block.name,
    status,
    issueCount,
    blue: buildWasteBin(
      `${prefix}-blue`,
      `${block.name} Blue Bin`,
      binCounts.blue,
      "Dry waste segregation bin.",
    ),
    green: buildWasteBin(
      `${prefix}-green`,
      `${block.name} Green Bin`,
      binCounts.green,
      "Biodegradable waste bin.",
    ),
    yellow: buildWasteBin(
      `${prefix}-yellow`,
      `${block.name} Yellow Bin`,
      binCounts.yellow,
      "Non-biodegradable waste bin.",
    ),
  }
}

const SUB_0005_WASTE_RECORDS: SubmissionWasteRow[] = [
  buildWasteRow(SUB_0005_BLOCKS[0], { blue: 4, green: 4, yellow: 2 }, 0),
  buildWasteRow(SUB_0005_BLOCKS[1], { blue: 4, green: 3, yellow: 2 }, 1),
  buildWasteRow(SUB_0005_BLOCKS[2], { blue: 3, green: 4, yellow: 2 }, 1),
  buildWasteRow(SUB_0005_BLOCKS[3], { blue: 4, green: 4, yellow: 3 }, 0),
  buildWasteRow(SUB_0005_BLOCKS[4], { blue: 2, green: 2, yellow: 1 }, 1),
]

function emptyIfNotSub0005<T>(submissionNo: string, data: T): T | [] {
  return submissionNo === "SUB-0005" ? data : []
}

export function getSubmissionWasteRecords(
  submissionNo: string,
): SubmissionWasteRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_WASTE_RECORDS)
  return mergeFreshSubmissionSectionItems(submissionNo, "waste-waste", fallbackItems)
}

export function getSubmissionWasteById(
  submissionNo: string,
  wasteId: string,
): SubmissionWasteRow | undefined {
  return getSubmissionWasteRecords(submissionNo).find(
    (item) => item.id === wasteId,
  )
}

export function createEmptySubmissionWaste(sequence: number): SubmissionWasteRow {
  return {
    id: `waste-${sequence}`,
    blockId: "",
    blockCode: "",
    blockName: "",
    status: "inactive",
    issueCount: 0,
    blue: { count: 0, images: [], remark: "" },
    green: { count: 0, images: [], remark: "" },
    yellow: { count: 0, images: [], remark: "" },
  }
}
