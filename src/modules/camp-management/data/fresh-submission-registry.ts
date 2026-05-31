import { mockCamps } from "@/modules/camp/data/mock-camps"
import {
  CONTRACTOR_NAME_BY_ID,
  PGMC_NAME_BY_ID,
  PMC_NAME_BY_ID,
} from "@/modules/camp/data/organizations"
import type { SubmissionCampDetails } from "@/modules/camp-management/types/submission-camp-details"
import { formatGeoPoint } from "@/types/camp"

type FreshSubmissionRecord = {
  campId: string
  submissionId: string
}

const freshSubmissionsByNo = new Map<string, FreshSubmissionRecord>()
const freshSubmissionNoById = new Map<string, string>()

export function registerFreshSubmission(
  submissionNo: string,
  campId: string,
  submissionId: string,
) {
  freshSubmissionsByNo.set(submissionNo, { campId, submissionId })
  freshSubmissionNoById.set(submissionId, submissionNo)
}

export function isFreshSubmission(submissionNo: string) {
  return freshSubmissionsByNo.has(submissionNo)
}

export function getFreshSubmissionRecord(submissionNo: string) {
  return freshSubmissionsByNo.get(submissionNo)
}

export function getFreshSubmissionNumberById(submissionId: string) {
  return freshSubmissionNoById.get(submissionId)
}

export function resetFreshSubmissionRegistry() {
  freshSubmissionsByNo.clear()
  freshSubmissionNoById.clear()
}

function formatAreaLabel(camp: (typeof mockCamps)[number]) {
  const unit = camp.area.unit ?? "sqft"
  const total = camp.area.totalAreaSqFt ?? camp.area.totalAreaSqM

  if (total == null) {
    return "—"
  }

  return `${total.toLocaleString()} ${unit}`
}

/** Empty submission snapshot seeded only from Camp Core identifiers — no prior submission data. */
export function buildFreshSubmissionCampDetails(
  campId: string,
  options?: {
    campName?: string
    contractorName?: string
  },
): SubmissionCampDetails | undefined {
  const camp = mockCamps.find((item) => item.id === campId)
  if (!camp) {
    return undefined
  }

  const contractorName =
    options?.contractorName ??
    CONTRACTOR_NAME_BY_ID[camp.contractor] ??
    camp.contractor

  return {
    name: options?.campName ?? camp.name,
    code: camp.code,
    locationLabel: formatGeoPoint(camp.location),
    zone: camp.zone,
    village: camp.village,
    contractorName,
    pmcNames: camp.pmc.map((id) => PMC_NAME_BY_ID[id] ?? id),
    pgmcNames: camp.pgmc.map((id) => PGMC_NAME_BY_ID[id] ?? id),
    contactPerson: {
      name: camp.contactPerson.name,
      mobileNumber: camp.contactPerson.mobileNumber,
      alternateMobileNumber: camp.contactPerson.alternateMobileNumber,
      email: camp.contactPerson.email,
      designation: camp.contactPerson.designation,
    },
    isAuthorised: camp.isAuthorised,
    documentURL: camp.documentURL,
    areaLabel: formatAreaLabel(camp),
    borders: camp.borders.map((border) => ({
      direction: border.direction,
      description: border.description,
    })),
    landmarks: camp.landmarks?.map((landmark) => ({
      name: landmark.name,
      description: landmark.description,
      locationLabel: landmark.location
        ? formatGeoPoint(landmark.location)
        : undefined,
    })),
    issueCount: 0,
    images: [],
  }
}
