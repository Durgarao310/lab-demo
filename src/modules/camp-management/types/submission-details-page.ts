import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import type { SubmissionBoardRow } from "@/modules/camp-management/types/submission-boards"
import type { SubmissionCampDetails } from "@/modules/camp-management/types/submission-camp-details"
import type { SubmissionRoomRow } from "@/modules/camp-management/types/submission-rooms"
import type {
  SubmissionCookingRow,
  SubmissionDiningAreaRow,
} from "@/modules/camp-management/types/submission-food"
import type {
  SubmissionAmbulanceRow,
  SubmissionDoctorRow,
  SubmissionFirstAiderRow,
  SubmissionMedicalRoomRow,
  SubmissionNurseRow,
} from "@/modules/camp-management/types/submission-medical"
import type { SubmissionMusterRollRow } from "@/modules/camp-management/types/submission-muster-roll"
import type {
  SubmissionCrecheRow,
  SubmissionPestControlRow,
} from "@/modules/camp-management/types/submission-other-facilities"
import type {
  SubmissionAlertSystemRow,
  SubmissionAssemblyPointRow,
  SubmissionFirePointRow,
  SubmissionFencingRow,
} from "@/modules/camp-management/types/submission-safety"
import type {
  SubmissionBathroomRow,
  SubmissionToiletRow,
  SubmissionWashingAreaRow,
} from "@/modules/camp-management/types/submission-sanitation"
import type {
  SubmissionCctvCameraRow,
  SubmissionSecurityRoomRow,
} from "@/modules/camp-management/types/submission-security"
import type {
  SubmissionGeneratorRoomRow,
  SubmissionOWCRow,
  SubmissionROPlantRow,
  SubmissionSTPRow,
} from "@/modules/camp-management/types/submission-utilities"
import type { SubmissionWasteRow } from "@/modules/camp-management/types/submission-waste"

export type SubmissionSectionNavItem = {
  id: string
  title: string
  /** URL slug for leaf sections — used in /submissions/:id/:section routes */
  slug?: string
  disabled?: boolean
  children?: SubmissionSectionNavItem[]
}

export type SubmissionDetailsPageViewModel = {
  submission: CampSubmission
  campId: string
  campName: string
  contractorName: string
  sectionNav: SubmissionSectionNavItem[]
  campDetails?: SubmissionCampDetails
  blocks: SubmissionBlockRow[]
  rooms: SubmissionRoomRow[]
  boards: SubmissionBoardRow[]
  toilets: SubmissionToiletRow[]
  bathrooms: SubmissionBathroomRow[]
  washingAreas: SubmissionWashingAreaRow[]
  cookingAreas: SubmissionCookingRow[]
  diningAreas: SubmissionDiningAreaRow[]
  firePoints: SubmissionFirePointRow[]
  assemblyPoints: SubmissionAssemblyPointRow[]
  alertSystems: SubmissionAlertSystemRow[]
  fencings: SubmissionFencingRow[]
  roPlants: SubmissionROPlantRow[]
  stps: SubmissionSTPRow[]
  owcs: SubmissionOWCRow[]
  generatorRooms: SubmissionGeneratorRoomRow[]
  medicalRooms: SubmissionMedicalRoomRow[]
  doctors: SubmissionDoctorRow[]
  nurses: SubmissionNurseRow[]
  firstAiders: SubmissionFirstAiderRow[]
  ambulances: SubmissionAmbulanceRow[]
  cctvCameras: SubmissionCctvCameraRow[]
  securityRooms: SubmissionSecurityRoomRow[]
  creches: SubmissionCrecheRow[]
  pestControls: SubmissionPestControlRow[]
  wasteRecords: SubmissionWasteRow[]
  musterRolls: SubmissionMusterRollRow[]
}
