import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"

/** Mirrors IAvailabilityComponent — images as SubmissionImage for UI display */
export type SubmissionAvailabilityComponent = {
  available: boolean
  images: SubmissionImage[]
  remark: string
}

/** Mirrors IAvailabilityComponentWithCount */
export type SubmissionAvailabilityComponentWithCount =
  SubmissionAvailabilityComponent & {
    count: number
  }
