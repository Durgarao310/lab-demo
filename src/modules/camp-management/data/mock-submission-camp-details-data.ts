import {
  CAMP_AERIAL_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import {
  buildFreshSubmissionCampDetails,
  getFreshSubmissionRecord,
  isFreshSubmission,
} from "@/modules/camp-management/data/fresh-submission-registry"
import type { SubmissionCampDetails } from "@/modules/camp-management/types/submission-camp-details"

function campImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [CAMP_AERIAL_PHOTO, CAMP_AERIAL_PHOTO],
    label,
  )
}

type GetSubmissionCampDetailsOptions = {
  campName?: string
  contractorName?: string
}

function buildSub0005CampDetails(
  options?: GetSubmissionCampDetailsOptions,
): SubmissionCampDetails {
  return {
    name: options?.campName ?? "Krishna Labour Camp",
    code: "CAMP-00123",
    locationLabel: "17.3850, 78.4867",
    zone: "Zone A",
    village: "Thulluru",
    contractorName: options?.contractorName ?? "L&T Construction",
    pmcNames: ["Amaravati PMC"],
    pgmcNames: ["Capital Region PGMC"],
    contactPerson: {
      name: "Ravi Shankar",
      mobileNumber: "+91 98765 12345",
      alternateMobileNumber: "+91 91234 56789",
      email: "ravi.shankar@ltconstruction.in",
      designation: "Camp In-charge",
    },
    isAuthorised: true,
    documentURL: "https://example.com/camps/krishna-labour-camp-authorisation.pdf",
    areaLabel: "4.2 acres",
    borders: [
      {
        direction: "north",
        description: "Boundary wall adjacent to NH-16 service road.",
      },
      {
        direction: "south",
        description: "Open agricultural land with barbed wire fencing.",
      },
      {
        direction: "east",
        description: "Internal project access road with gate post.",
      },
      {
        direction: "west",
        description: "Perimeter wall shared with adjacent contractor camp.",
      },
    ],
    landmarks: [
      {
        name: "Main Gate",
        description: "Primary vehicle and pedestrian entry with security booth.",
        locationLabel: "17.3852, 78.4865",
      },
      {
        name: "Water Tank Tower",
        description: "Overhead water storage visible from all blocks.",
        locationLabel: "17.3848, 78.4870",
      },
    ],
    status: "active",
    issueCount: 1,
    images: campImages("camp-details", "Camp Aerial"),
  }
}

export function getSubmissionCampDetails(
  submissionNo: string,
  options?: GetSubmissionCampDetailsOptions,
): SubmissionCampDetails | undefined {
  if (isFreshSubmission(submissionNo)) {
    const record = getFreshSubmissionRecord(submissionNo)
    if (record) {
      return buildFreshSubmissionCampDetails(record.campId, {
        campName: options?.campName,
        contractorName: options?.contractorName,
      })
    }
  }

  if (submissionNo !== "SUB-0005") {
    return undefined
  }
  return buildSub0005CampDetails(options)
}
