import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import {
  BLOCK_CORRIDOR_PHOTO,
  BLOCK_EXTERIOR_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"

const defaultBlockImages = submissionImages(
  "block",
  [BLOCK_EXTERIOR_PHOTO, BLOCK_CORRIDOR_PHOTO],
  "Block",
)

export const SUB_0005_BLOCKS: SubmissionBlockRow[] = [
  {
    id: "blk-a",
    name: "Block A",
    code: "BLK-A",
    roomCount: 40,
    capacity: 200,
    occupancy: 168,
    occupancyPercent: 84,
    issueCount: 3,
    compliancePercent: 92,
    status: "active",
    areaLabel: "120 ft × 80 ft",
    remarks: "Primary accommodation block near camp entrance.",
    images: submissionImages(
      "blk-a",
      [BLOCK_EXTERIOR_PHOTO, BLOCK_CORRIDOR_PHOTO, BLOCK_EXTERIOR_PHOTO],
      "Block A",
    ),
  },
  {
    id: "blk-b",
    name: "Block B",
    code: "BLK-B",
    roomCount: 40,
    capacity: 200,
    occupancy: 172,
    occupancyPercent: 86,
    issueCount: 2,
    compliancePercent: 95,
    status: "active",
    areaLabel: "120 ft × 80 ft",
    images: submissionImages("blk-b", defaultBlockImages.map((i) => i.url), "Block B"),
  },
  {
    id: "blk-c",
    name: "Block C",
    code: "BLK-C",
    roomCount: 40,
    capacity: 200,
    occupancy: 160,
    occupancyPercent: 80,
    issueCount: 4,
    compliancePercent: 88,
    status: "active",
    areaLabel: "120 ft × 80 ft",
    images: submissionImages("blk-c", defaultBlockImages.map((i) => i.url), "Block C"),
  },
  {
    id: "blk-d",
    name: "Block D",
    code: "BLK-D",
    roomCount: 40,
    capacity: 200,
    occupancy: 176,
    occupancyPercent: 88,
    issueCount: 2,
    compliancePercent: 96,
    status: "active",
    areaLabel: "120 ft × 80 ft",
    images: submissionImages("blk-d", defaultBlockImages.map((i) => i.url), "Block D"),
  },
  {
    id: "blk-e",
    name: "Block E",
    code: "BLK-E",
    roomCount: 40,
    capacity: 200,
    occupancy: 166,
    occupancyPercent: 83,
    issueCount: 1,
    compliancePercent: 97,
    status: "active",
    areaLabel: "120 ft × 80 ft",
    images: submissionImages("blk-e", [BLOCK_EXTERIOR_PHOTO], "Block E"),
  },
]

export function getSubmissionBlocks(submissionNo: string): SubmissionBlockRow[] {
  if (submissionNo === "SUB-0005") {
    return SUB_0005_BLOCKS
  }

  return []
}

export function getSubmissionBlockById(
  submissionNo: string,
  blockId: string,
): SubmissionBlockRow | undefined {
  return getSubmissionBlocks(submissionNo).find((block) => block.id === blockId)
}
