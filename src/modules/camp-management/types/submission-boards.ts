import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export type SubmissionActiveStatus = "active" | "inactive"

export const ACTIVE_STATUS_LABELS: Record<SubmissionActiveStatus, string> = {
  active: "Active",
  inactive: "Inactive",
}

export type SubmissionBoardType = "sign" | "display"

export const BOARD_TYPE_LABELS: Record<SubmissionBoardType, string> = {
  sign: "Sign",
  display: "Display",
}

/** Mirrors IBoard */
export type SubmissionBoardRow = {
  id: string
  name: string
  type: SubmissionBoardType
  status: SubmissionActiveStatus
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}
