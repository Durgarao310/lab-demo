import { buildSubmissionSectionNav } from "@/modules/camp-management/config/submission-section-nav.config"
import { isFreshSubmission } from "@/modules/camp-management/data/fresh-submission-registry"
import { getSubmissionCampDetails } from "@/modules/camp-management/data/mock-submission-camp-details-data"
import { getSubmissionBlocks } from "@/modules/camp-management/data/mock-submission-blocks-data"
import { getSubmissionBoards } from "@/modules/camp-management/data/mock-submission-boards-data"
import {
  getSubmissionAmbulances,
  getSubmissionDoctors,
  getSubmissionFirstAiders,
  getSubmissionMedicalRooms,
  getSubmissionNurses,
} from "@/modules/camp-management/data/mock-submission-medical-data"
import { getSubmissionMusterRolls } from "@/modules/camp-management/data/mock-submission-muster-roll-data"
import {
  getSubmissionCreches,
  getSubmissionPestControls,
} from "@/modules/camp-management/data/mock-submission-other-facilities-data"
import { getSubmissionRooms } from "@/modules/camp-management/data/mock-submission-rooms-data"
import {
  getSubmissionCookingAreas,
  getSubmissionDiningAreas,
} from "@/modules/camp-management/data/mock-submission-food-data"
import {
  getSubmissionAlertSystems,
  getSubmissionAssemblyPoints,
  getSubmissionFirePoints,
  getSubmissionFencings,
} from "@/modules/camp-management/data/mock-submission-safety-data"
import {
  getSubmissionBathrooms,
  getSubmissionToilets,
  getSubmissionWashingAreas,
} from "@/modules/camp-management/data/mock-submission-sanitation-data"
import {
  getSubmissionCctvCameras,
  getSubmissionSecurityRooms,
} from "@/modules/camp-management/data/mock-submission-security-data"
import {
  getSubmissionGeneratorRooms,
  getSubmissionOWCs,
  getSubmissionROPlants,
  getSubmissionSTPs,
} from "@/modules/camp-management/data/mock-submission-utilities-data"
import { getSubmissionWasteRecords } from "@/modules/camp-management/data/mock-submission-waste-data"
import {
  isFreshDraftSectionEnabled,
  mergeFreshSubmissionSectionItems,
} from "@/modules/camp-management/data/fresh-submission-data-store"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { SubmissionSectionNavItem } from "@/modules/camp-management/types/submission-details-page"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"

type BuildOptions = {
  campId: string
  campName: string
  contractorName: string
  submission: CampSubmission
}

const CAMP_DETAILS_SECTION_ID = "camp-details-camp"
const BOARDS_SECTION_ID = "boards"
const UTILITIES_SECTION_ID = "utilities"
const MEDICAL_SECTION_ID = "medical"
const OTHER_FACILITIES_SECTION_ID = "other-facilities"

function limitFreshDraftSectionNav(items: SubmissionSectionNavItem[]) {
  const enabledLeafIds = new Set([
    CAMP_DETAILS_SECTION_ID,
    BOARDS_SECTION_ID,
    UTILITIES_SECTION_ID,
    MEDICAL_SECTION_ID,
    OTHER_FACILITIES_SECTION_ID,
  ])

  return items.map((item) => {
    if (!item.children?.length) {
      return {
        ...item,
        disabled: enabledLeafIds.has(item.id)
          ? false
          : !isFreshDraftSectionEnabled(item.id),
      }
    }

    return {
      ...item,
      children: item.children.map((child) => ({
        ...child,
        disabled:
          child.id === CAMP_DETAILS_SECTION_ID
            ? false
            : !isFreshDraftSectionEnabled(child.id),
      })),
    }
  })
}

export function getMockSubmissionDetailsPageData(
  options: BuildOptions,
): SubmissionDetailsPageViewModel {
  const submissionNo = options.submission.submissionNo
  const freshDraft = isFreshSubmission(submissionNo)

  return {
    submission: options.submission,
    campId: options.campId,
    campName: options.campName,
    contractorName: options.contractorName,
    sectionNav: freshDraft
      ? limitFreshDraftSectionNav(buildSubmissionSectionNav())
      : buildSubmissionSectionNav(),
    campDetails: getSubmissionCampDetails(submissionNo, {
      campName: options.campName,
      contractorName: options.contractorName,
    }),
    blocks: mergeFreshSubmissionSectionItems(
      submissionNo,
      "accommodation-blocks",
      getSubmissionBlocks(submissionNo),
    ),
    rooms: mergeFreshSubmissionSectionItems(
      submissionNo,
      "accommodation-rooms",
      getSubmissionRooms(submissionNo),
    ),
    boards: mergeFreshSubmissionSectionItems(
      submissionNo,
      "boards",
      getSubmissionBoards(submissionNo),
    ),
    toilets: mergeFreshSubmissionSectionItems(
      submissionNo,
      "sanitation-toilets",
      getSubmissionToilets(submissionNo),
    ),
    bathrooms: mergeFreshSubmissionSectionItems(
      submissionNo,
      "sanitation-bathrooms",
      getSubmissionBathrooms(submissionNo),
    ),
    washingAreas: mergeFreshSubmissionSectionItems(
      submissionNo,
      "sanitation-washing",
      getSubmissionWashingAreas(submissionNo),
    ),
    cookingAreas: mergeFreshSubmissionSectionItems(
      submissionNo,
      "food-cooking",
      getSubmissionCookingAreas(submissionNo),
    ),
    diningAreas: mergeFreshSubmissionSectionItems(
      submissionNo,
      "food-dining",
      getSubmissionDiningAreas(submissionNo),
    ),
    firePoints: mergeFreshSubmissionSectionItems(
      submissionNo,
      "safety-fire-points",
      getSubmissionFirePoints(submissionNo),
    ),
    assemblyPoints: mergeFreshSubmissionSectionItems(
      submissionNo,
      "safety-assembly-points",
      getSubmissionAssemblyPoints(submissionNo),
    ),
    alertSystems: mergeFreshSubmissionSectionItems(
      submissionNo,
      "safety-alert-system",
      getSubmissionAlertSystems(submissionNo),
    ),
    fencings: mergeFreshSubmissionSectionItems(
      submissionNo,
      "safety-fencing",
      getSubmissionFencings(submissionNo),
    ),
    roPlants: mergeFreshSubmissionSectionItems(
      submissionNo,
      "utilities-ro-plant",
      getSubmissionROPlants(submissionNo),
    ),
    stps: mergeFreshSubmissionSectionItems(
      submissionNo,
      "utilities-stp",
      getSubmissionSTPs(submissionNo),
    ),
    owcs: mergeFreshSubmissionSectionItems(
      submissionNo,
      "utilities-owc",
      getSubmissionOWCs(submissionNo),
    ),
    generatorRooms: mergeFreshSubmissionSectionItems(
      submissionNo,
      "utilities-generator",
      getSubmissionGeneratorRooms(submissionNo),
    ),
    medicalRooms: mergeFreshSubmissionSectionItems(
      submissionNo,
      "medical-room",
      getSubmissionMedicalRooms(submissionNo),
    ),
    doctors: mergeFreshSubmissionSectionItems(
      submissionNo,
      "medical-doctor",
      getSubmissionDoctors(submissionNo),
    ),
    nurses: mergeFreshSubmissionSectionItems(
      submissionNo,
      "medical-nurse",
      getSubmissionNurses(submissionNo),
    ),
    firstAiders: mergeFreshSubmissionSectionItems(
      submissionNo,
      "medical-first-aider",
      getSubmissionFirstAiders(submissionNo),
    ),
    ambulances: mergeFreshSubmissionSectionItems(
      submissionNo,
      "medical-ambulance",
      getSubmissionAmbulances(submissionNo),
    ),
    cctvCameras: mergeFreshSubmissionSectionItems(
      submissionNo,
      "security-cctv",
      getSubmissionCctvCameras(submissionNo),
    ),
    securityRooms: mergeFreshSubmissionSectionItems(
      submissionNo,
      "security-room",
      getSubmissionSecurityRooms(submissionNo),
    ),
    creches: mergeFreshSubmissionSectionItems(
      submissionNo,
      "other-creche",
      getSubmissionCreches(submissionNo),
    ),
    pestControls: mergeFreshSubmissionSectionItems(
      submissionNo,
      "other-pest-control",
      getSubmissionPestControls(submissionNo),
    ),
    wasteRecords: mergeFreshSubmissionSectionItems(
      submissionNo,
      "waste-waste",
      getSubmissionWasteRecords(submissionNo),
    ),
    musterRolls: mergeFreshSubmissionSectionItems(
      submissionNo,
      "muster-roll-records",
      getSubmissionMusterRolls(submissionNo),
    ),
  }
}
