import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export type SubmissionBlockStatus = "active" | "inactive" | "under_construction"

export type SubmissionBlockRow = {
  id: string
  name: string
  code: string
  roomCount: number
  capacity: number
  occupancy: number
  occupancyPercent: number
  issueCount: number
  compliancePercent: number
  status: SubmissionBlockStatus
  areaLabel: string
  remarks?: string
  images: SubmissionImage[]
}
