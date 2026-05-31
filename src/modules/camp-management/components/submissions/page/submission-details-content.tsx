import { useEffect, useMemo, useState } from "react"
import { PlusIcon } from "lucide-react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { SUBMISSION_SECTION_SLUG_BY_ID } from "@/modules/camp-management/config/submission-section-routes.config"
import { useCampRoutes } from "@/providers/camp-routes-provider"
import { SubmissionCampDetailsPanel } from "@/modules/camp-management/components/submissions/page/submission-camp-details-panel"
import { SubmissionCctvCameraDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-cctv-camera-detail-panel"
import { SubmissionCctvCamerasPanel } from "@/modules/camp-management/components/submissions/page/submission-cctv-cameras-panel"
import { SubmissionCrecheDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-creche-detail-panel"
import { SubmissionCrechesPanel } from "@/modules/camp-management/components/submissions/page/submission-creches-panel"
import { SubmissionMusterRollDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-muster-roll-detail-panel"
import { SubmissionMusterRollsPanel } from "@/modules/camp-management/components/submissions/page/submission-muster-rolls-panel"
import { SubmissionPestControlDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-pest-control-detail-panel"
import { SubmissionPestControlsPanel } from "@/modules/camp-management/components/submissions/page/submission-pest-controls-panel"
import { SubmissionSecurityRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-security-room-detail-panel"
import { SubmissionSecurityRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-security-rooms-panel"
import { SubmissionWasteDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-waste-detail-panel"
import { SubmissionWastePanel } from "@/modules/camp-management/components/submissions/page/submission-waste-panel"
import { SubmissionAmbulanceDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-ambulance-detail-panel"
import { SubmissionAmbulancesPanel } from "@/modules/camp-management/components/submissions/page/submission-ambulances-panel"
import { SubmissionBoardDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-board-detail-panel"
import { SubmissionBoardsPanel } from "@/modules/camp-management/components/submissions/page/submission-boards-panel"
import { SubmissionDoctorDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-doctor-detail-panel"
import { SubmissionDoctorsPanel } from "@/modules/camp-management/components/submissions/page/submission-doctors-panel"
import { SubmissionFirstAiderDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-first-aider-detail-panel"
import { SubmissionFirstAidersPanel } from "@/modules/camp-management/components/submissions/page/submission-first-aiders-panel"
import { SubmissionMedicalRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-medical-room-detail-panel"
import { SubmissionMedicalRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-medical-rooms-panel"
import { SubmissionNurseDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-nurse-detail-panel"
import { SubmissionNursesPanel } from "@/modules/camp-management/components/submissions/page/submission-nurses-panel"
import { SubmissionAlertSystemDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-alert-system-detail-panel"
import { SubmissionAlertSystemsPanel } from "@/modules/camp-management/components/submissions/page/submission-alert-systems-panel"
import { SubmissionAssemblyPointDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-assembly-point-detail-panel"
import { SubmissionAssemblyPointsPanel } from "@/modules/camp-management/components/submissions/page/submission-assembly-points-panel"
import { SubmissionCookingDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-cooking-detail-panel"
import { SubmissionCookingPanel } from "@/modules/camp-management/components/submissions/page/submission-cooking-panel"
import { SubmissionFencingDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-fencing-detail-panel"
import { SubmissionFencingPanel } from "@/modules/camp-management/components/submissions/page/submission-fencing-panel"
import { SubmissionFirePointDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-fire-point-detail-panel"
import { SubmissionFirePointsPanel } from "@/modules/camp-management/components/submissions/page/submission-fire-points-panel"
import { SubmissionDiningDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-dining-detail-panel"
import { SubmissionDiningPanel } from "@/modules/camp-management/components/submissions/page/submission-dining-panel"
import { SubmissionBathroomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-bathroom-detail-panel"
import { SubmissionBathroomsPanel } from "@/modules/camp-management/components/submissions/page/submission-bathrooms-panel"
import { SubmissionBlockDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-block-detail-panel"
import { SubmissionBlocksPanel } from "@/modules/camp-management/components/submissions/page/submission-blocks-panel"
import { SubmissionRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-room-detail-panel"
import { SubmissionRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-rooms-panel"
import { SubmissionGeneratorRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-generator-room-detail-panel"
import { SubmissionGeneratorRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-generator-rooms-panel"
import { SubmissionOWCDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-owc-detail-panel"
import { SubmissionOWCsPanel } from "@/modules/camp-management/components/submissions/page/submission-owcs-panel"
import { SubmissionROPlantDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-ro-plant-detail-panel"
import { SubmissionROPlantsPanel } from "@/modules/camp-management/components/submissions/page/submission-ro-plants-panel"
import { SubmissionSTPDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-stp-detail-panel"
import { SubmissionSTPsPanel } from "@/modules/camp-management/components/submissions/page/submission-stps-panel"
import { SubmissionSectionNav } from "@/modules/camp-management/components/submissions/page/submission-section-nav"
import { SubmissionToiletDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-toilet-detail-panel"
import { SubmissionToiletsPanel } from "@/modules/camp-management/components/submissions/page/submission-toilets-panel"
import { SubmissionWashingAreaDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-washing-area-detail-panel"
import { SubmissionWashingAreasPanel } from "@/modules/camp-management/components/submissions/page/submission-washing-areas-panel"
import {
  getSubmissionCrecheById,
  getSubmissionPestControlById,
} from "@/modules/camp-management/data/mock-submission-other-facilities-data"
import { getSubmissionMusterRollById } from "@/modules/camp-management/data/mock-submission-muster-roll-data"
import {
  getSubmissionCctvCameraById,
  getSubmissionSecurityRoomById,
} from "@/modules/camp-management/data/mock-submission-security-data"
import { getSubmissionBlockById } from "@/modules/camp-management/data/mock-submission-blocks-data"
import { getSubmissionBoardById } from "@/modules/camp-management/data/mock-submission-boards-data"
import {
  getSubmissionAmbulanceById,
  getSubmissionDoctorById,
  getSubmissionFirstAiderById,
  getSubmissionMedicalRoomById,
  getSubmissionNurseById,
} from "@/modules/camp-management/data/mock-submission-medical-data"
import { getSubmissionRoomById } from "@/modules/camp-management/data/mock-submission-rooms-data"
import {
  getSubmissionCookingById,
  getSubmissionDiningAreaById,
} from "@/modules/camp-management/data/mock-submission-food-data"
import {
  getSubmissionAlertSystemById,
  getSubmissionAssemblyPointById,
  getSubmissionFirePointById,
  getSubmissionFencingById,
} from "@/modules/camp-management/data/mock-submission-safety-data"
import {
  getSubmissionBathroomById,
  getSubmissionToiletById,
  getSubmissionWashingAreaById,
} from "@/modules/camp-management/data/mock-submission-sanitation-data"
import {
  getSubmissionGeneratorRoomById,
  getSubmissionOWCById,
  getSubmissionROPlantById,
  getSubmissionSTPById,
} from "@/modules/camp-management/data/mock-submission-utilities-data"
import { getSubmissionWasteById } from "@/modules/camp-management/data/mock-submission-waste-data"
import { getMockSubmissionDetailsPageData } from "@/modules/camp-management/data/mock-submission-details-page-data"
import {
  canCreateFreshSubmissionSection,
  createFreshSubmissionSectionRecord,
  getFreshSubmissionCreateLabel,
} from "@/modules/camp-management/data/fresh-submission-data-store"
import { isFreshSubmission } from "@/modules/camp-management/data/fresh-submission-registry"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"

const BLOCKS_SECTION_ID = "accommodation-blocks"
const ROOMS_SECTION_ID = "accommodation-rooms"
const CAMP_DETAILS_SECTION_ID = "camp-details-camp"
const BOARDS_SECTION_ID = "boards-boards"
const TOILETS_SECTION_ID = "sanitation-toilets"
const BATHROOMS_SECTION_ID = "sanitation-bathrooms"
const WASHING_SECTION_ID = "sanitation-washing"
const COOKING_SECTION_ID = "food-cooking"
const DINING_SECTION_ID = "food-dining"
const FIRE_POINTS_SECTION_ID = "safety-fire-points"
const ASSEMBLY_POINTS_SECTION_ID = "safety-assembly-points"
const ALERT_SYSTEM_SECTION_ID = "safety-alert-system"
const FENCING_SECTION_ID = "safety-fencing"
const RO_PLANT_SECTION_ID = "utilities-ro-plant"
const STP_SECTION_ID = "utilities-stp"
const OWC_SECTION_ID = "utilities-owc"
const GENERATOR_SECTION_ID = "utilities-generator"
const MEDICAL_ROOM_SECTION_ID = "medical-room"
const MEDICAL_DOCTOR_SECTION_ID = "medical-doctor"
const MEDICAL_NURSE_SECTION_ID = "medical-nurse"
const MEDICAL_FIRST_AIDER_SECTION_ID = "medical-first-aider"
const MEDICAL_AMBULANCE_SECTION_ID = "medical-ambulance"
const CCTV_SECTION_ID = "security-cctv"
const SECURITY_ROOM_SECTION_ID = "security-room"
const CRECHE_SECTION_ID = "other-creche"
const PEST_CONTROL_SECTION_ID = "other-pest-control"
const WASTE_SECTION_ID = "waste-waste"
const MUSTER_ROLL_SECTION_ID = "muster-roll-records"

function formatSubmissionLabel(submissionNo: string) {
  const numeric = submissionNo.replace(/^SUB-0*/i, "")
  return `Submission #${numeric}`
}

export function SubmissionDetailsContent({
  data: initialData,
  campId,
  submissionId,
  activeSectionSlug,
  activeSectionId,
  onViewIssue,
}: {
  data: SubmissionDetailsPageViewModel
  campId: string
  submissionId: string
  activeSectionSlug: string
  activeSectionId: string
  onViewIssue?: (issue: CampIssue) => void
}) {
  const navigate = useNavigate()
  const { submissionDetailsSectionPath } = useCampRoutes()
  const [freshRevision, setFreshRevision] = useState(0)
  const isFresh = isFreshSubmission(initialData.submission.submissionNo)
  const data = useMemo(() => {
    if (!isFresh) {
      return initialData
    }

    return getMockSubmissionDetailsPageData({
      campId,
      campName: initialData.campName,
      contractorName: initialData.contractorName,
      submission: initialData.submission,
    })
  }, [campId, freshRevision, initialData, isFresh])
  const canCreateSection =
    isFresh && canCreateFreshSubmissionSection(activeSectionId)
  const createSectionLabel = getFreshSubmissionCreateLabel(activeSectionId)

  const handleCreateSectionRecord = () => {
    createFreshSubmissionSectionRecord(
      data.submission.submissionNo,
      activeSectionId,
    )
    setFreshRevision((revision) => revision + 1)
  }
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null)
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null)
  const [selectedToiletId, setSelectedToiletId] = useState<string | null>(null)
  const [selectedBathroomId, setSelectedBathroomId] = useState<string | null>(
    null,
  )
  const [selectedWashingId, setSelectedWashingId] = useState<string | null>(null)
  const [selectedCookingId, setSelectedCookingId] = useState<string | null>(null)
  const [selectedDiningId, setSelectedDiningId] = useState<string | null>(null)
  const [selectedFirePointId, setSelectedFirePointId] = useState<string | null>(
    null,
  )
  const [selectedAssemblyPointId, setSelectedAssemblyPointId] = useState<
    string | null
  >(null)
  const [selectedAlertSystemId, setSelectedAlertSystemId] = useState<
    string | null
  >(null)
  const [selectedFencingId, setSelectedFencingId] = useState<string | null>(
    null,
  )
  const [selectedROPlantId, setSelectedROPlantId] = useState<string | null>(
    null,
  )
  const [selectedSTPId, setSelectedSTPId] = useState<string | null>(null)
  const [selectedOWCId, setSelectedOWCId] = useState<string | null>(null)
  const [selectedGeneratorRoomId, setSelectedGeneratorRoomId] = useState<
    string | null
  >(null)
  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null)
  const [selectedMedicalRoomId, setSelectedMedicalRoomId] = useState<
    string | null
  >(null)
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null)
  const [selectedNurseId, setSelectedNurseId] = useState<string | null>(null)
  const [selectedFirstAiderId, setSelectedFirstAiderId] = useState<
    string | null
  >(null)
  const [selectedAmbulanceId, setSelectedAmbulanceId] = useState<string | null>(
    null,
  )
  const [selectedCctvCameraId, setSelectedCctvCameraId] = useState<string | null>(
    null,
  )
  const [selectedSecurityRoomId, setSelectedSecurityRoomId] = useState<
    string | null
  >(null)
  const [selectedCrecheId, setSelectedCrecheId] = useState<string | null>(null)
  const [selectedPestControlId, setSelectedPestControlId] = useState<
    string | null
  >(null)
  const [selectedWasteId, setSelectedWasteId] = useState<string | null>(null)
  const [selectedMusterRollId, setSelectedMusterRollId] = useState<string | null>(
    null,
  )
  const [roomsBlockId, setRoomsBlockId] = useState(data.blocks[0]?.id ?? "blk-a")
  const [focusIssues, setFocusIssues] = useState(false)

  const submissionNo = data.submission.submissionNo

  useEffect(() => {
    setSelectedBlockId(null)
    setSelectedRoomId(null)
    setSelectedToiletId(null)
    setSelectedBathroomId(null)
    setSelectedWashingId(null)
    setSelectedCookingId(null)
    setSelectedDiningId(null)
    setSelectedFirePointId(null)
    setSelectedAssemblyPointId(null)
    setSelectedAlertSystemId(null)
    setSelectedFencingId(null)
    setSelectedROPlantId(null)
    setSelectedSTPId(null)
    setSelectedOWCId(null)
    setSelectedGeneratorRoomId(null)
    setSelectedBoardId(null)
    setSelectedMedicalRoomId(null)
    setSelectedDoctorId(null)
    setSelectedNurseId(null)
    setSelectedFirstAiderId(null)
    setSelectedAmbulanceId(null)
    setSelectedCctvCameraId(null)
    setSelectedSecurityRoomId(null)
    setSelectedCrecheId(null)
    setSelectedPestControlId(null)
    setSelectedWasteId(null)
    setSelectedMusterRollId(null)
    setFocusIssues(false)
  }, [activeSectionId])

  const selectedBlock = selectedBlockId
    ? getSubmissionBlockById(submissionNo, selectedBlockId)
    : undefined

  const selectedRoom = selectedRoomId
    ? getSubmissionRoomById(submissionNo, selectedRoomId)
    : undefined

  const selectedToilet = selectedToiletId
    ? getSubmissionToiletById(submissionNo, selectedToiletId)
    : undefined

  const selectedBathroom = selectedBathroomId
    ? getSubmissionBathroomById(submissionNo, selectedBathroomId)
    : undefined

  const selectedWashingArea = selectedWashingId
    ? getSubmissionWashingAreaById(submissionNo, selectedWashingId)
    : undefined

  const selectedCookingArea = selectedCookingId
    ? getSubmissionCookingById(submissionNo, selectedCookingId)
    : undefined

  const selectedDiningArea = selectedDiningId
    ? getSubmissionDiningAreaById(submissionNo, selectedDiningId)
    : undefined

  const selectedFirePoint = selectedFirePointId
    ? getSubmissionFirePointById(submissionNo, selectedFirePointId)
    : undefined

  const selectedAssemblyPoint = selectedAssemblyPointId
    ? getSubmissionAssemblyPointById(submissionNo, selectedAssemblyPointId)
    : undefined

  const selectedAlertSystem = selectedAlertSystemId
    ? getSubmissionAlertSystemById(submissionNo, selectedAlertSystemId)
    : undefined

  const selectedFencing = selectedFencingId
    ? getSubmissionFencingById(submissionNo, selectedFencingId)
    : undefined

  const selectedROPlant = selectedROPlantId
    ? getSubmissionROPlantById(submissionNo, selectedROPlantId)
    : undefined

  const selectedSTP = selectedSTPId
    ? getSubmissionSTPById(submissionNo, selectedSTPId)
    : undefined

  const selectedOWC = selectedOWCId
    ? getSubmissionOWCById(submissionNo, selectedOWCId)
    : undefined

  const selectedGeneratorRoom = selectedGeneratorRoomId
    ? getSubmissionGeneratorRoomById(submissionNo, selectedGeneratorRoomId)
    : undefined

  const selectedBoard = selectedBoardId
    ? getSubmissionBoardById(submissionNo, selectedBoardId)
    : undefined

  const selectedMedicalRoom = selectedMedicalRoomId
    ? getSubmissionMedicalRoomById(submissionNo, selectedMedicalRoomId)
    : undefined

  const selectedDoctor = selectedDoctorId
    ? getSubmissionDoctorById(submissionNo, selectedDoctorId)
    : undefined

  const selectedNurse = selectedNurseId
    ? getSubmissionNurseById(submissionNo, selectedNurseId)
    : undefined

  const selectedFirstAider = selectedFirstAiderId
    ? getSubmissionFirstAiderById(submissionNo, selectedFirstAiderId)
    : undefined

  const selectedAmbulance = selectedAmbulanceId
    ? getSubmissionAmbulanceById(submissionNo, selectedAmbulanceId)
    : undefined

  const selectedCctvCamera = selectedCctvCameraId
    ? getSubmissionCctvCameraById(submissionNo, selectedCctvCameraId)
    : undefined

  const selectedSecurityRoom = selectedSecurityRoomId
    ? getSubmissionSecurityRoomById(submissionNo, selectedSecurityRoomId)
    : undefined

  const selectedCreche = selectedCrecheId
    ? getSubmissionCrecheById(submissionNo, selectedCrecheId)
    : undefined

  const selectedPestControl = selectedPestControlId
    ? getSubmissionPestControlById(submissionNo, selectedPestControlId)
    : undefined

  const selectedWaste = selectedWasteId
    ? getSubmissionWasteById(submissionNo, selectedWasteId)
    : undefined

  const selectedMusterRoll = selectedMusterRollId
    ? getSubmissionMusterRollById(submissionNo, selectedMusterRollId)
    : undefined

  function openRoomsForBlock(blockId: string) {
    setRoomsBlockId(blockId)
    navigate(
      submissionDetailsSectionPath(
        campId,
        submissionId,
        SUBMISSION_SECTION_SLUG_BY_ID[ROOMS_SECTION_ID],
      ),
    )
  }

  function openBlock(blockId: string) {
    setSelectedBlockId(blockId)
    setFocusIssues(false)
  }

  function openBlockIssues(blockId: string) {
    setSelectedBlockId(blockId)
    setFocusIssues(true)
  }

  function openRoom(roomId: string) {
    setSelectedRoomId(roomId)
    setFocusIssues(false)
  }

  function openRoomIssues(roomId: string) {
    setSelectedRoomId(roomId)
    setFocusIssues(true)
  }

  function openToilet(toiletId: string) {
    setSelectedToiletId(toiletId)
    setFocusIssues(false)
  }

  function openToiletIssues(toiletId: string) {
    setSelectedToiletId(toiletId)
    setFocusIssues(true)
  }

  function openBathroom(bathroomId: string) {
    setSelectedBathroomId(bathroomId)
    setFocusIssues(false)
  }

  function openBathroomIssues(bathroomId: string) {
    setSelectedBathroomId(bathroomId)
    setFocusIssues(true)
  }

  function openWashingArea(washingId: string) {
    setSelectedWashingId(washingId)
    setFocusIssues(false)
  }

  function openWashingAreaIssues(washingId: string) {
    setSelectedWashingId(washingId)
    setFocusIssues(true)
  }

  function openCooking(cookingId: string) {
    setSelectedCookingId(cookingId)
    setFocusIssues(false)
  }

  function openCookingIssues(cookingId: string) {
    setSelectedCookingId(cookingId)
    setFocusIssues(true)
  }

  function openDining(diningAreaId: string) {
    setSelectedDiningId(diningAreaId)
    setFocusIssues(false)
  }

  function openDiningIssues(diningAreaId: string) {
    setSelectedDiningId(diningAreaId)
    setFocusIssues(true)
  }

  function openFirePoint(firePointId: string) {
    setSelectedFirePointId(firePointId)
    setFocusIssues(false)
  }

  function openFirePointIssues(firePointId: string) {
    setSelectedFirePointId(firePointId)
    setFocusIssues(true)
  }

  function openAssemblyPoint(assemblyPointId: string) {
    setSelectedAssemblyPointId(assemblyPointId)
    setFocusIssues(false)
  }

  function openAssemblyPointIssues(assemblyPointId: string) {
    setSelectedAssemblyPointId(assemblyPointId)
    setFocusIssues(true)
  }

  function openAlertSystem(alertSystemId: string) {
    setSelectedAlertSystemId(alertSystemId)
    setFocusIssues(false)
  }

  function openAlertSystemIssues(alertSystemId: string) {
    setSelectedAlertSystemId(alertSystemId)
    setFocusIssues(true)
  }

  function openFencing(fencingId: string) {
    setSelectedFencingId(fencingId)
    setFocusIssues(false)
  }

  function openFencingIssues(fencingId: string) {
    setSelectedFencingId(fencingId)
    setFocusIssues(true)
  }

  function openROPlant(roPlantId: string) {
    setSelectedROPlantId(roPlantId)
    setFocusIssues(false)
  }

  function openROPlantIssues(roPlantId: string) {
    setSelectedROPlantId(roPlantId)
    setFocusIssues(true)
  }

  function openSTP(stpId: string) {
    setSelectedSTPId(stpId)
    setFocusIssues(false)
  }

  function openSTPIssues(stpId: string) {
    setSelectedSTPId(stpId)
    setFocusIssues(true)
  }

  function openOWC(owcId: string) {
    setSelectedOWCId(owcId)
    setFocusIssues(false)
  }

  function openOWCIssues(owcId: string) {
    setSelectedOWCId(owcId)
    setFocusIssues(true)
  }

  function openGeneratorRoom(generatorRoomId: string) {
    setSelectedGeneratorRoomId(generatorRoomId)
    setFocusIssues(false)
  }

  function openGeneratorRoomIssues(generatorRoomId: string) {
    setSelectedGeneratorRoomId(generatorRoomId)
    setFocusIssues(true)
  }

  function openBoard(boardId: string) {
    setSelectedBoardId(boardId)
    setFocusIssues(false)
  }

  function openBoardIssues(boardId: string) {
    setSelectedBoardId(boardId)
    setFocusIssues(true)
  }

  function openMedicalRoom(medicalRoomId: string) {
    setSelectedMedicalRoomId(medicalRoomId)
    setFocusIssues(false)
  }

  function openMedicalRoomIssues(medicalRoomId: string) {
    setSelectedMedicalRoomId(medicalRoomId)
    setFocusIssues(true)
  }

  function openDoctor(doctorId: string) {
    setSelectedDoctorId(doctorId)
    setFocusIssues(false)
  }

  function openDoctorIssues(doctorId: string) {
    setSelectedDoctorId(doctorId)
    setFocusIssues(true)
  }

  function openNurse(nurseId: string) {
    setSelectedNurseId(nurseId)
    setFocusIssues(false)
  }

  function openNurseIssues(nurseId: string) {
    setSelectedNurseId(nurseId)
    setFocusIssues(true)
  }

  function openFirstAider(firstAiderId: string) {
    setSelectedFirstAiderId(firstAiderId)
    setFocusIssues(false)
  }

  function openFirstAiderIssues(firstAiderId: string) {
    setSelectedFirstAiderId(firstAiderId)
    setFocusIssues(true)
  }

  function openAmbulance(ambulanceId: string) {
    setSelectedAmbulanceId(ambulanceId)
    setFocusIssues(false)
  }

  function openAmbulanceIssues(ambulanceId: string) {
    setSelectedAmbulanceId(ambulanceId)
    setFocusIssues(true)
  }

  function openCctvCamera(cameraId: string) {
    setSelectedCctvCameraId(cameraId)
    setFocusIssues(false)
  }

  function openCctvCameraIssues(cameraId: string) {
    setSelectedCctvCameraId(cameraId)
    setFocusIssues(true)
  }

  function openSecurityRoom(securityRoomId: string) {
    setSelectedSecurityRoomId(securityRoomId)
    setFocusIssues(false)
  }

  function openSecurityRoomIssues(securityRoomId: string) {
    setSelectedSecurityRoomId(securityRoomId)
    setFocusIssues(true)
  }

  function openCreche(crecheId: string) {
    setSelectedCrecheId(crecheId)
    setFocusIssues(false)
  }

  function openCrecheIssues(crecheId: string) {
    setSelectedCrecheId(crecheId)
    setFocusIssues(true)
  }

  function openPestControl(pestControlId: string) {
    setSelectedPestControlId(pestControlId)
    setFocusIssues(false)
  }

  function openPestControlIssues(pestControlId: string) {
    setSelectedPestControlId(pestControlId)
    setFocusIssues(true)
  }

  function openWaste(wasteId: string) {
    setSelectedWasteId(wasteId)
    setFocusIssues(false)
  }

  function openWasteIssues(wasteId: string) {
    setSelectedWasteId(wasteId)
    setFocusIssues(true)
  }

  function openMusterRoll(musterRollId: string) {
    setSelectedMusterRollId(musterRollId)
    setFocusIssues(false)
  }

  function openMusterRollIssues(musterRollId: string) {
    setSelectedMusterRollId(musterRollId)
    setFocusIssues(true)
  }

  function renderSanitationContent() {
    if (activeSectionId === TOILETS_SECTION_ID) {
      if (selectedToilet) {
        return (
          <SubmissionToiletDetailPanel
            toilet={selectedToilet}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedToiletId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }

      return (
        <SubmissionToiletsPanel
          toilets={data.toilets}
          onViewToilet={openToilet}
          onViewToiletIssues={openToiletIssues}
        />
      )
    }

    if (activeSectionId === BATHROOMS_SECTION_ID) {
      if (selectedBathroom) {
        return (
          <SubmissionBathroomDetailPanel
            bathroom={selectedBathroom}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedBathroomId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }

      return (
        <SubmissionBathroomsPanel
          bathrooms={data.bathrooms}
          onViewBathroom={openBathroom}
          onViewBathroomIssues={openBathroomIssues}
        />
      )
    }

    if (activeSectionId === WASHING_SECTION_ID) {
      if (selectedWashingArea) {
        return (
          <SubmissionWashingAreaDetailPanel
            washingArea={selectedWashingArea}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedWashingId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }

      return (
        <SubmissionWashingAreasPanel
          washingAreas={data.washingAreas}
          onViewWashingArea={openWashingArea}
          onViewWashingAreaIssues={openWashingAreaIssues}
        />
      )
    }

    return null
  }

  function renderFoodContent() {
    if (activeSectionId === COOKING_SECTION_ID) {
      if (selectedCookingArea) {
        return (
          <SubmissionCookingDetailPanel
            cookingArea={selectedCookingArea}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedCookingId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }

      return (
        <SubmissionCookingPanel
          cookingAreas={data.cookingAreas}
          onViewCooking={openCooking}
          onViewCookingIssues={openCookingIssues}
        />
      )
    }

    if (activeSectionId === DINING_SECTION_ID) {
      if (selectedDiningArea) {
        return (
          <SubmissionDiningDetailPanel
            diningArea={selectedDiningArea}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedDiningId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }

      return (
        <SubmissionDiningPanel
          diningAreas={data.diningAreas}
          onViewDining={openDining}
          onViewDiningIssues={openDiningIssues}
        />
      )
    }

    return null
  }

  function renderSafetyContent() {
    if (activeSectionId === FIRE_POINTS_SECTION_ID) {
      if (selectedFirePoint) {
        return (
          <SubmissionFirePointDetailPanel
            firePoint={selectedFirePoint}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedFirePointId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionFirePointsPanel
          firePoints={data.firePoints}
          onViewFirePoint={openFirePoint}
          onViewFirePointIssues={openFirePointIssues}
        />
      )
    }

    if (activeSectionId === ASSEMBLY_POINTS_SECTION_ID) {
      if (selectedAssemblyPoint) {
        return (
          <SubmissionAssemblyPointDetailPanel
            assemblyPoint={selectedAssemblyPoint}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedAssemblyPointId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionAssemblyPointsPanel
          assemblyPoints={data.assemblyPoints}
          onViewAssemblyPoint={openAssemblyPoint}
          onViewAssemblyPointIssues={openAssemblyPointIssues}
        />
      )
    }

    if (activeSectionId === ALERT_SYSTEM_SECTION_ID) {
      if (selectedAlertSystem) {
        return (
          <SubmissionAlertSystemDetailPanel
            alertSystem={selectedAlertSystem}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedAlertSystemId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionAlertSystemsPanel
          alertSystems={data.alertSystems}
          onViewAlertSystem={openAlertSystem}
          onViewAlertSystemIssues={openAlertSystemIssues}
        />
      )
    }

    if (activeSectionId === FENCING_SECTION_ID) {
      if (selectedFencing) {
        return (
          <SubmissionFencingDetailPanel
            fencing={selectedFencing}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedFencingId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionFencingPanel
          fencings={data.fencings}
          onViewFencing={openFencing}
          onViewFencingIssues={openFencingIssues}
        />
      )
    }

    return null
  }

  function renderUtilitiesContent() {
    if (activeSectionId === RO_PLANT_SECTION_ID) {
      if (selectedROPlant) {
        return (
          <SubmissionROPlantDetailPanel
            roPlant={selectedROPlant}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedROPlantId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionROPlantsPanel
          roPlants={data.roPlants}
          onViewROPlant={openROPlant}
          onViewROPlantIssues={openROPlantIssues}
        />
      )
    }

    if (activeSectionId === STP_SECTION_ID) {
      if (selectedSTP) {
        return (
          <SubmissionSTPDetailPanel
            stp={selectedSTP}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedSTPId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionSTPsPanel
          stps={data.stps}
          onViewSTP={openSTP}
          onViewSTPIssues={openSTPIssues}
        />
      )
    }

    if (activeSectionId === OWC_SECTION_ID) {
      if (selectedOWC) {
        return (
          <SubmissionOWCDetailPanel
            owc={selectedOWC}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedOWCId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionOWCsPanel
          owcs={data.owcs}
          onViewOWC={openOWC}
          onViewOWCIssues={openOWCIssues}
        />
      )
    }

    if (activeSectionId === GENERATOR_SECTION_ID) {
      if (selectedGeneratorRoom) {
        return (
          <SubmissionGeneratorRoomDetailPanel
            generatorRoom={selectedGeneratorRoom}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedGeneratorRoomId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionGeneratorRoomsPanel
          generatorRooms={data.generatorRooms}
          onViewGeneratorRoom={openGeneratorRoom}
          onViewGeneratorRoomIssues={openGeneratorRoomIssues}
        />
      )
    }

    return null
  }

  function renderBoardsContent() {
    if (activeSectionId !== BOARDS_SECTION_ID) {
      return null
    }

    if (selectedBoard) {
      return (
        <SubmissionBoardDetailPanel
          board={selectedBoard}
          submissionNo={submissionNo}
          focusIssues={focusIssues}
          onBack={() => {
            setSelectedBoardId(null)
            setFocusIssues(false)
          }}
          onViewIssue={onViewIssue}
        />
      )
    }

    return (
      <SubmissionBoardsPanel
        boards={data.boards}
        onViewBoard={openBoard}
        onViewBoardIssues={openBoardIssues}
      />
    )
  }

  function renderCampDetailsContent() {
    if (activeSectionId !== CAMP_DETAILS_SECTION_ID || !data.campDetails) {
      return null
    }

    return (
      <SubmissionCampDetailsPanel
        campDetails={data.campDetails}
        submissionNo={submissionNo}
        focusIssues={focusIssues}
        onViewIssue={onViewIssue}
      />
    )
  }

  function renderSecurityContent() {
    if (activeSectionId === CCTV_SECTION_ID) {
      if (selectedCctvCamera) {
        return (
          <SubmissionCctvCameraDetailPanel
            cctvCamera={selectedCctvCamera}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedCctvCameraId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionCctvCamerasPanel
          cctvCameras={data.cctvCameras}
          onViewCctvCamera={openCctvCamera}
          onViewCctvCameraIssues={openCctvCameraIssues}
        />
      )
    }

    if (activeSectionId === SECURITY_ROOM_SECTION_ID) {
      if (selectedSecurityRoom) {
        return (
          <SubmissionSecurityRoomDetailPanel
            securityRoom={selectedSecurityRoom}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedSecurityRoomId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionSecurityRoomsPanel
          securityRooms={data.securityRooms}
          onViewSecurityRoom={openSecurityRoom}
          onViewSecurityRoomIssues={openSecurityRoomIssues}
        />
      )
    }

    return null
  }

  function renderOtherFacilitiesContent() {
    if (activeSectionId === CRECHE_SECTION_ID) {
      if (selectedCreche) {
        return (
          <SubmissionCrecheDetailPanel
            creche={selectedCreche}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedCrecheId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionCrechesPanel
          creches={data.creches}
          onViewCreche={openCreche}
          onViewCrecheIssues={openCrecheIssues}
        />
      )
    }

    if (activeSectionId === PEST_CONTROL_SECTION_ID) {
      if (selectedPestControl) {
        return (
          <SubmissionPestControlDetailPanel
            pestControl={selectedPestControl}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedPestControlId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionPestControlsPanel
          pestControls={data.pestControls}
          onViewPestControl={openPestControl}
          onViewPestControlIssues={openPestControlIssues}
        />
      )
    }

    return null
  }

  function renderWasteContent() {
    if (activeSectionId !== WASTE_SECTION_ID) {
      return null
    }

    if (selectedWaste) {
      return (
        <SubmissionWasteDetailPanel
          waste={selectedWaste}
          submissionNo={submissionNo}
          focusIssues={focusIssues}
          onBack={() => {
            setSelectedWasteId(null)
            setFocusIssues(false)
          }}
          onViewIssue={onViewIssue}
        />
      )
    }

    return (
      <SubmissionWastePanel
        wasteRecords={data.wasteRecords}
        onViewWaste={openWaste}
        onViewWasteIssues={openWasteIssues}
      />
    )
  }

  function renderMusterRollContent() {
    if (activeSectionId !== MUSTER_ROLL_SECTION_ID) {
      return null
    }

    if (selectedMusterRoll) {
      return (
        <SubmissionMusterRollDetailPanel
          musterRoll={selectedMusterRoll}
          submissionNo={submissionNo}
          focusIssues={focusIssues}
          onBack={() => {
            setSelectedMusterRollId(null)
            setFocusIssues(false)
          }}
          onViewIssue={onViewIssue}
        />
      )
    }

    return (
      <SubmissionMusterRollsPanel
        musterRolls={data.musterRolls}
        onViewMusterRoll={openMusterRoll}
        onViewMusterRollIssues={openMusterRollIssues}
      />
    )
  }

  function renderMedicalContent() {
    if (activeSectionId === MEDICAL_ROOM_SECTION_ID) {
      if (selectedMedicalRoom) {
        return (
          <SubmissionMedicalRoomDetailPanel
            medicalRoom={selectedMedicalRoom}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedMedicalRoomId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionMedicalRoomsPanel
          medicalRooms={data.medicalRooms}
          onViewMedicalRoom={openMedicalRoom}
          onViewMedicalRoomIssues={openMedicalRoomIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_DOCTOR_SECTION_ID) {
      if (selectedDoctor) {
        return (
          <SubmissionDoctorDetailPanel
            doctor={selectedDoctor}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedDoctorId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionDoctorsPanel
          doctors={data.doctors}
          onViewDoctor={openDoctor}
          onViewDoctorIssues={openDoctorIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_NURSE_SECTION_ID) {
      if (selectedNurse) {
        return (
          <SubmissionNurseDetailPanel
            nurse={selectedNurse}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedNurseId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionNursesPanel
          nurses={data.nurses}
          onViewNurse={openNurse}
          onViewNurseIssues={openNurseIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_FIRST_AIDER_SECTION_ID) {
      if (selectedFirstAider) {
        return (
          <SubmissionFirstAiderDetailPanel
            firstAider={selectedFirstAider}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedFirstAiderId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionFirstAidersPanel
          firstAiders={data.firstAiders}
          onViewFirstAider={openFirstAider}
          onViewFirstAiderIssues={openFirstAiderIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_AMBULANCE_SECTION_ID) {
      if (selectedAmbulance) {
        return (
          <SubmissionAmbulanceDetailPanel
            ambulance={selectedAmbulance}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedAmbulanceId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }
      return (
        <SubmissionAmbulancesPanel
          ambulances={data.ambulances}
          onViewAmbulance={openAmbulance}
          onViewAmbulanceIssues={openAmbulanceIssues}
        />
      )
    }

    return null
  }

  function renderMainContent() {
    const musterRollContent = renderMusterRollContent()
    if (musterRollContent) {
      return musterRollContent
    }

    const wasteContent = renderWasteContent()
    if (wasteContent) {
      return wasteContent
    }

    const otherFacilitiesContent = renderOtherFacilitiesContent()
    if (otherFacilitiesContent) {
      return otherFacilitiesContent
    }

    const securityContent = renderSecurityContent()
    if (securityContent) {
      return securityContent
    }

    const medicalContent = renderMedicalContent()
    if (medicalContent) {
      return medicalContent
    }

    const utilitiesContent = renderUtilitiesContent()
    if (utilitiesContent) {
      return utilitiesContent
    }

    const safetyContent = renderSafetyContent()
    if (safetyContent) {
      return safetyContent
    }

    const foodContent = renderFoodContent()
    if (foodContent) {
      return foodContent
    }

    const boardsContent = renderBoardsContent()
    if (boardsContent) {
      return boardsContent
    }

    const campDetailsContent = renderCampDetailsContent()
    if (campDetailsContent) {
      return campDetailsContent
    }

    const sanitationContent = renderSanitationContent()
    if (sanitationContent) {
      return sanitationContent
    }

    if (activeSectionId === ROOMS_SECTION_ID) {
      if (selectedRoom) {
        return (
          <SubmissionRoomDetailPanel
            room={selectedRoom}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedRoomId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
          />
        )
      }

      return (
        <SubmissionRoomsPanel
          blocks={data.blocks}
          rooms={data.rooms}
          selectedBlockId={roomsBlockId}
          onSelectedBlockIdChange={setRoomsBlockId}
          onViewRoom={openRoom}
          onViewRoomIssues={openRoomIssues}
        />
      )
    }

    if (activeSectionId === BLOCKS_SECTION_ID) {
      if (selectedBlock) {
        return (
          <SubmissionBlockDetailPanel
            block={selectedBlock}
            submissionNo={submissionNo}
            focusIssues={focusIssues}
            onBack={() => {
              setSelectedBlockId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
            onViewRooms={openRoomsForBlock}
          />
        )
      }

      return (
        <SubmissionBlocksPanel
          blocks={data.blocks}
          onViewBlock={openBlock}
          onViewBlockIssues={openBlockIssues}
        />
      )
    }

    return (
      <p className="text-sm text-muted-foreground">
        Select a section from the navigation panel.
      </p>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
      <SubmissionSectionNav
        items={data.sectionNav}
        activeSectionSlug={activeSectionSlug}
        campId={campId}
        submissionId={submissionId}
        submissionLabel={formatSubmissionLabel(data.submission.submissionNo)}
      />

      <section className="min-w-0 rounded-xl border bg-card p-5 shadow-sm">
        {canCreateSection ? (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <p className="text-sm text-muted-foreground">
              Add {createSectionLabel} records for this section to complete your
              submission.
            </p>
            <Button type="button" onClick={handleCreateSectionRecord}>
              <PlusIcon />
              Create {createSectionLabel}
            </Button>
          </div>
        ) : null}
        {renderMainContent()}
      </section>
    </div>
  )
}
