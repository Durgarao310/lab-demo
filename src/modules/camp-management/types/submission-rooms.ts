import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export type SubmissionRoomReviewStatus =
  | "compliant"
  | "non_compliant"
  | "under_review"

export type SubmissionRoomStatus = "active" | "inactive" | "under_construction"

export type SubmissionRoomRow = {
  id: string
  blockId: string
  blockName: string
  roomNo: string
  code: string
  capacity: number
  occupancy: number
  roomSizeSubmitted: string
  wallType: string
  issueCount: number
  reviewStatus: SubmissionRoomReviewStatus
  status: SubmissionRoomStatus
  remarks?: string
  images: SubmissionImage[]
}
