import type { SubmissionImage } from "@/modules/camp-management/types/submission-images"
import type { SubmissionFacilityStatus } from "@/modules/camp-management/types/submission-sanitation"
import { FACILITY_STATUS_LABELS } from "@/modules/camp-management/types/submission-sanitation"

export { FACILITY_STATUS_LABELS }

export type SubmissionCampContactPerson = {
  name: string
  mobileNumber: string
  alternateMobileNumber?: string
  email?: string
  designation?: string
}

export type SubmissionCampBorderSide = {
  direction: "north" | "south" | "east" | "west"
  description: string
}

export type SubmissionCampLandmark = {
  name: string
  description?: string
  locationLabel?: string
}

/** Mirrors ICamp submitted snapshot for a submission */
export type SubmissionCampDetails = {
  name: string
  code?: string
  locationLabel: string
  zone: string
  village: string
  contractorName: string
  pmcNames: string[]
  pgmcNames: string[]
  contactPerson: SubmissionCampContactPerson
  isAuthorised: boolean
  documentURL?: string
  areaLabel: string
  borders: SubmissionCampBorderSide[]
  landmarks?: SubmissionCampLandmark[]
  status?: SubmissionFacilityStatus
  issueCount: number
  images: SubmissionImage[]
}
