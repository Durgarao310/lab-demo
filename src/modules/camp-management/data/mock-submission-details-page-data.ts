import { buildSubmissionSectionNav } from "@/modules/camp-management/config/submission-section-nav.config"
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
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"

type BuildOptions = {
  campId: string
  campName: string
  contractorName: string
  submission: CampSubmission
}

export function getMockSubmissionDetailsPageData(
  options: BuildOptions,
): SubmissionDetailsPageViewModel {
  const submissionNo = options.submission.submissionNo

  return {
    submission: options.submission,
    campId: options.campId,
    campName: options.campName,
    contractorName: options.contractorName,
    sectionNav: buildSubmissionSectionNav(),
    campDetails: getSubmissionCampDetails(submissionNo, {
      campName: options.campName,
      contractorName: options.contractorName,
    }),
    blocks: getSubmissionBlocks(submissionNo),
    rooms: getSubmissionRooms(submissionNo),
    boards: getSubmissionBoards(submissionNo),
    toilets: getSubmissionToilets(submissionNo),
    bathrooms: getSubmissionBathrooms(submissionNo),
    washingAreas: getSubmissionWashingAreas(submissionNo),
    cookingAreas: getSubmissionCookingAreas(submissionNo),
    diningAreas: getSubmissionDiningAreas(submissionNo),
    firePoints: getSubmissionFirePoints(submissionNo),
    assemblyPoints: getSubmissionAssemblyPoints(submissionNo),
    alertSystems: getSubmissionAlertSystems(submissionNo),
    fencings: getSubmissionFencings(submissionNo),
    roPlants: getSubmissionROPlants(submissionNo),
    stps: getSubmissionSTPs(submissionNo),
    owcs: getSubmissionOWCs(submissionNo),
    generatorRooms: getSubmissionGeneratorRooms(submissionNo),
    medicalRooms: getSubmissionMedicalRooms(submissionNo),
    doctors: getSubmissionDoctors(submissionNo),
    nurses: getSubmissionNurses(submissionNo),
    firstAiders: getSubmissionFirstAiders(submissionNo),
    ambulances: getSubmissionAmbulances(submissionNo),
    cctvCameras: getSubmissionCctvCameras(submissionNo),
    securityRooms: getSubmissionSecurityRooms(submissionNo),
    creches: getSubmissionCreches(submissionNo),
    pestControls: getSubmissionPestControls(submissionNo),
    wasteRecords: getSubmissionWasteRecords(submissionNo),
    musterRolls: getSubmissionMusterRolls(submissionNo),
  }
}
