import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export type SubmissionActiveStatus = "active" | "inactive"

export const WASTE_STATUS_LABELS: Record<SubmissionActiveStatus, string> = {
  active: "Active",
  inactive: "Inactive",
}

/** Mirrors IWasteBin */
export type SubmissionWasteBin = {
  count: number
  images: SubmissionImage[]
  remark?: string
}

/** Mirrors IWaste — one record per block */
export type SubmissionWasteRow = {
  id: string
  blockId: string
  blockCode: string
  blockName: string
  status: SubmissionActiveStatus
  issueCount: number
  blue: SubmissionWasteBin
  green: SubmissionWasteBin
  yellow: SubmissionWasteBin
}

export const SUBMISSION_WASTE_BIN_FIELDS = [
  { key: "blue", label: "Blue Bin", color: "bg-blue-100 text-blue-800" },
  { key: "green", label: "Green Bin", color: "bg-green-100 text-green-800" },
  { key: "yellow", label: "Yellow Bin", color: "bg-yellow-100 text-yellow-800" },
] as const
