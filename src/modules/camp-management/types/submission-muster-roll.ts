import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

export type SubmissionMusterShift = "morning" | "evening" | "night"

export const MUSTER_SHIFT_LABELS: Record<SubmissionMusterShift, string> = {
  morning: "Morning",
  evening: "Evening",
  night: "Night",
}

/** Mirrors IMusterRollEntry */
export type SubmissionMusterRollEntryRow = {
  id: string
  memberName: string
  present: boolean
  remark?: string
}

/** Mirrors IMusterRoll */
export type SubmissionMusterRollRow = {
  id: string
  code: string
  dateLabel: string
  shift: SubmissionMusterShift
  presentCount: number
  absentCount: number
  issueCount: number
  remark?: string
  images: SubmissionImage[]
}
