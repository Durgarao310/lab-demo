import { useEffect, useMemo, useState } from "react"
import { PlusIcon } from "lucide-react"
import { useLocation, useNavigate } from "react-router"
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
import { SubmissionAmbulanceFormDialog } from "@/modules/camp-management/components/submissions/page/submission-ambulance-form-dialog"
import { SubmissionAmbulancesPanel } from "@/modules/camp-management/components/submissions/page/submission-ambulances-panel"
import { SubmissionBoardDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-board-detail-panel"
import { SubmissionBoardFormDialog } from "@/modules/camp-management/components/submissions/page/submission-board-form-dialog"
import { SubmissionBoardsPanel } from "@/modules/camp-management/components/submissions/page/submission-boards-panel"
import { SubmissionCctvCameraFormDialog } from "@/modules/camp-management/components/submissions/page/submission-cctv-camera-form-dialog"
import { SubmissionDoctorDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-doctor-detail-panel"
import { SubmissionDoctorFormDialog } from "@/modules/camp-management/components/submissions/page/submission-doctor-form-dialog"
import { SubmissionDoctorsPanel } from "@/modules/camp-management/components/submissions/page/submission-doctors-panel"
import { SubmissionCrecheFormDialog } from "@/modules/camp-management/components/submissions/page/submission-creche-form-dialog"
import { SubmissionFirstAiderDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-first-aider-detail-panel"
import { SubmissionFirstAiderFormDialog } from "@/modules/camp-management/components/submissions/page/submission-first-aider-form-dialog"
import { SubmissionFirstAidersPanel } from "@/modules/camp-management/components/submissions/page/submission-first-aiders-panel"
import { SubmissionMedicalRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-medical-room-detail-panel"
import { SubmissionMedicalRoomFormDialog } from "@/modules/camp-management/components/submissions/page/submission-medical-room-form-dialog"
import { SubmissionMedicalRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-medical-rooms-panel"
import { SubmissionMusterRollFormDialog } from "@/modules/camp-management/components/submissions/page/submission-muster-roll-form-dialog"
import { SubmissionNurseDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-nurse-detail-panel"
import { SubmissionNurseFormDialog } from "@/modules/camp-management/components/submissions/page/submission-nurse-form-dialog"
import { SubmissionNursesPanel } from "@/modules/camp-management/components/submissions/page/submission-nurses-panel"
import { SubmissionPestControlFormDialog } from "@/modules/camp-management/components/submissions/page/submission-pest-control-form-dialog"
import { SubmissionAlertSystemDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-alert-system-detail-panel"
import { SubmissionAlertSystemFormDialog } from "@/modules/camp-management/components/submissions/page/submission-alert-system-form-dialog"
import { SubmissionAlertSystemsPanel } from "@/modules/camp-management/components/submissions/page/submission-alert-systems-panel"
import { SubmissionAssemblyPointDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-assembly-point-detail-panel"
import { SubmissionAssemblyPointFormDialog } from "@/modules/camp-management/components/submissions/page/submission-assembly-point-form-dialog"
import { SubmissionAssemblyPointsPanel } from "@/modules/camp-management/components/submissions/page/submission-assembly-points-panel"
import { SubmissionCookingDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-cooking-detail-panel"
import { SubmissionCookingFormDialog } from "@/modules/camp-management/components/submissions/page/submission-cooking-form-dialog"
import { SubmissionCookingPanel } from "@/modules/camp-management/components/submissions/page/submission-cooking-panel"
import { SubmissionFencingDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-fencing-detail-panel"
import { SubmissionFencingFormDialog } from "@/modules/camp-management/components/submissions/page/submission-fencing-form-dialog"
import { SubmissionFencingPanel } from "@/modules/camp-management/components/submissions/page/submission-fencing-panel"
import { SubmissionFirePointDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-fire-point-detail-panel"
import { SubmissionFirePointFormDialog } from "@/modules/camp-management/components/submissions/page/submission-fire-point-form-dialog"
import { SubmissionFirePointsPanel } from "@/modules/camp-management/components/submissions/page/submission-fire-points-panel"
import { SubmissionDiningDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-dining-detail-panel"
import { SubmissionDiningFormDialog } from "@/modules/camp-management/components/submissions/page/submission-dining-form-dialog"
import { SubmissionDiningPanel } from "@/modules/camp-management/components/submissions/page/submission-dining-panel"
import { SubmissionBathroomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-bathroom-detail-panel"
import { SubmissionBathroomFormDialog } from "@/modules/camp-management/components/submissions/page/submission-bathroom-form-dialog"
import { SubmissionBathroomsPanel } from "@/modules/camp-management/components/submissions/page/submission-bathrooms-panel"
import { SubmissionBlockDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-block-detail-panel"
import {
  SubmissionBlockFormDialog,
  type SubmissionBlockSchemaValues,
} from "@/modules/camp-management/components/submissions/page/submission-block-form-dialog"
import { SubmissionBlocksPanel } from "@/modules/camp-management/components/submissions/page/submission-blocks-panel"
import {
  SubmissionRoomFormDialog,
} from "@/modules/camp-management/components/submissions/page/submission-room-form-dialog"
import { SubmissionRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-room-detail-panel"
import { SubmissionRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-rooms-panel"
import { SubmissionGeneratorRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-generator-room-detail-panel"
import { SubmissionGeneratorRoomFormDialog } from "@/modules/camp-management/components/submissions/page/submission-generator-room-form-dialog"
import { SubmissionGeneratorRoomsPanel } from "@/modules/camp-management/components/submissions/page/submission-generator-rooms-panel"
import { SubmissionOWCDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-owc-detail-panel"
import { SubmissionOWCFormDialog } from "@/modules/camp-management/components/submissions/page/submission-owc-form-dialog"
import { SubmissionOWCsPanel } from "@/modules/camp-management/components/submissions/page/submission-owcs-panel"
import { SubmissionROPlantDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-ro-plant-detail-panel"
import { SubmissionROPlantFormDialog } from "@/modules/camp-management/components/submissions/page/submission-ro-plant-form-dialog"
import { SubmissionROPlantsPanel } from "@/modules/camp-management/components/submissions/page/submission-ro-plants-panel"
import { SubmissionSTPDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-stp-detail-panel"
import { SubmissionSTPFormDialog } from "@/modules/camp-management/components/submissions/page/submission-stp-form-dialog"
import { SubmissionSTPsPanel } from "@/modules/camp-management/components/submissions/page/submission-stps-panel"
import { SubmissionSectionNav } from "@/modules/camp-management/components/submissions/page/submission-section-nav"
import { SubmissionSecurityRoomFormDialog } from "@/modules/camp-management/components/submissions/page/submission-security-room-form-dialog"
import { SubmissionToiletDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-toilet-detail-panel"
import { SubmissionToiletFormDialog } from "@/modules/camp-management/components/submissions/page/submission-toilet-form-dialog"
import { SubmissionToiletsPanel } from "@/modules/camp-management/components/submissions/page/submission-toilets-panel"
import { SubmissionWashingAreaDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-washing-area-detail-panel"
import { SubmissionWashingAreaFormDialog } from "@/modules/camp-management/components/submissions/page/submission-washing-area-form-dialog"
import { SubmissionWashingAreasPanel } from "@/modules/camp-management/components/submissions/page/submission-washing-areas-panel"
import { SubmissionWasteFormDialog } from "@/modules/camp-management/components/submissions/page/submission-waste-form-dialog"
import { getMockSubmissionDetailsPageData } from "@/modules/camp-management/data/mock-submission-details-page-data"
import {
  createFreshAmbulanceRecord,
  createFreshGeneratorRoomRecord,
  createFreshCctvCameraRecord,
  createFreshCrecheRecord,
  createFreshDoctorRecord,
  createFreshFirstAiderRecord,
  createFreshMedicalRoomRecord,
  createFreshMusterRollRecord,
  createFreshNurseRecord,
  createFreshOWCRecord,
  createFreshPestControlRecord,
  createFreshROPlantRecord,
  createFreshAlertSystemRecord,
  createFreshAssemblyPointRecord,
  createFreshBoardRecord,
  createFreshBathroomRecord,
  canCreateFreshSubmissionSection,
  createFreshCookingRecord,
  createFreshDiningAreaRecord,
  createFreshFirePointRecord,
  createFreshFencingRecord,
  createFreshRoomRecord,
  createFreshSecurityRoomRecord,
  createFreshSTPRecord,
  createFreshToiletRecord,
  createFreshWashingAreaRecord,
  createFreshSubmissionSectionRecord,
  createFreshWasteRecord,
  getFreshSubmissionCreateLabel,
  isFreshDraftSectionEnabled,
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

function formatAreaLabel(area: SubmissionBlockSchemaValues["area"]) {
  const parts = [area.length, area.width].filter(
    (value): value is number => typeof value === "number",
  )

  if (parts.length === 2) {
    return `${parts[0]} x ${parts[1]} ${area.unit ?? "sqft"}`
  }

  if (typeof area.totalAreaSqFt === "number") {
    return `${area.totalAreaSqFt} ${area.unit ?? "sqft"}`
  }

  return ""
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
  const location = useLocation()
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
    isFresh &&
    canCreateFreshSubmissionSection(activeSectionId) &&
    (activeSectionId !== ROOMS_SECTION_ID || data.blocks.length > 0)
  const createSectionLabel = getFreshSubmissionCreateLabel(activeSectionId)
  const [alertSystemDialogOpen, setAlertSystemDialogOpen] = useState(false)
  const [assemblyPointDialogOpen, setAssemblyPointDialogOpen] = useState(false)
  const [boardDialogOpen, setBoardDialogOpen] = useState(false)
  const [bathroomDialogOpen, setBathroomDialogOpen] = useState(false)
  const [blockDialogOpen, setBlockDialogOpen] = useState(false)
  const [cookingDialogOpen, setCookingDialogOpen] = useState(false)
  const [diningDialogOpen, setDiningDialogOpen] = useState(false)
  const [fencingDialogOpen, setFencingDialogOpen] = useState(false)
  const [firePointDialogOpen, setFirePointDialogOpen] = useState(false)
  const [generatorRoomDialogOpen, setGeneratorRoomDialogOpen] = useState(false)
  const [medicalRoomDialogOpen, setMedicalRoomDialogOpen] = useState(false)
  const [doctorDialogOpen, setDoctorDialogOpen] = useState(false)
  const [nurseDialogOpen, setNurseDialogOpen] = useState(false)
  const [firstAiderDialogOpen, setFirstAiderDialogOpen] = useState(false)
  const [ambulanceDialogOpen, setAmbulanceDialogOpen] = useState(false)
  const [cctvDialogOpen, setCctvDialogOpen] = useState(false)
  const [securityRoomDialogOpen, setSecurityRoomDialogOpen] = useState(false)
  const [crecheDialogOpen, setCrecheDialogOpen] = useState(false)
  const [pestControlDialogOpen, setPestControlDialogOpen] = useState(false)
  const [wasteDialogOpen, setWasteDialogOpen] = useState(false)
  const [musterRollDialogOpen, setMusterRollDialogOpen] = useState(false)
  const [owcDialogOpen, setOwcDialogOpen] = useState(false)
  const [roomDialogOpen, setRoomDialogOpen] = useState(false)
  const [roPlantDialogOpen, setRoPlantDialogOpen] = useState(false)
  const [stpDialogOpen, setStpDialogOpen] = useState(false)
  const [toiletDialogOpen, setToiletDialogOpen] = useState(false)
  const [washingDialogOpen, setWashingDialogOpen] = useState(false)

  const handleCreateSectionRecord = () => {
    if (activeSectionId === BLOCKS_SECTION_ID) {
      setBlockDialogOpen(true)
      return
    }

    if (activeSectionId === ROOMS_SECTION_ID) {
      setRoomDialogOpen(true)
      return
    }

    if (activeSectionId === BOARDS_SECTION_ID) {
      setBoardDialogOpen(true)
      return
    }

    if (activeSectionId === TOILETS_SECTION_ID) {
      setToiletDialogOpen(true)
      return
    }

    if (activeSectionId === BATHROOMS_SECTION_ID) {
      setBathroomDialogOpen(true)
      return
    }

    if (activeSectionId === WASHING_SECTION_ID) {
      setWashingDialogOpen(true)
      return
    }

    if (activeSectionId === COOKING_SECTION_ID) {
      setCookingDialogOpen(true)
      return
    }

    if (activeSectionId === DINING_SECTION_ID) {
      setDiningDialogOpen(true)
      return
    }

    if (activeSectionId === FIRE_POINTS_SECTION_ID) {
      setFirePointDialogOpen(true)
      return
    }

    if (activeSectionId === ASSEMBLY_POINTS_SECTION_ID) {
      setAssemblyPointDialogOpen(true)
      return
    }

    if (activeSectionId === ALERT_SYSTEM_SECTION_ID) {
      setAlertSystemDialogOpen(true)
      return
    }

    if (activeSectionId === FENCING_SECTION_ID) {
      setFencingDialogOpen(true)
      return
    }

    if (activeSectionId === RO_PLANT_SECTION_ID) {
      setRoPlantDialogOpen(true)
      return
    }

    if (activeSectionId === STP_SECTION_ID) {
      setStpDialogOpen(true)
      return
    }

    if (activeSectionId === OWC_SECTION_ID) {
      setOwcDialogOpen(true)
      return
    }

    if (activeSectionId === GENERATOR_SECTION_ID) {
      setGeneratorRoomDialogOpen(true)
      return
    }

    if (activeSectionId === MEDICAL_ROOM_SECTION_ID) {
      setMedicalRoomDialogOpen(true)
      return
    }

    if (activeSectionId === MEDICAL_DOCTOR_SECTION_ID) {
      setDoctorDialogOpen(true)
      return
    }

    if (activeSectionId === MEDICAL_NURSE_SECTION_ID) {
      setNurseDialogOpen(true)
      return
    }

    if (activeSectionId === MEDICAL_FIRST_AIDER_SECTION_ID) {
      setFirstAiderDialogOpen(true)
      return
    }

    if (activeSectionId === MEDICAL_AMBULANCE_SECTION_ID) {
      setAmbulanceDialogOpen(true)
      return
    }

    if (activeSectionId === CCTV_SECTION_ID) {
      setCctvDialogOpen(true)
      return
    }

    if (activeSectionId === SECURITY_ROOM_SECTION_ID) {
      setSecurityRoomDialogOpen(true)
      return
    }

    if (activeSectionId === CRECHE_SECTION_ID) {
      setCrecheDialogOpen(true)
      return
    }

    if (activeSectionId === PEST_CONTROL_SECTION_ID) {
      setPestControlDialogOpen(true)
      return
    }

    if (activeSectionId === WASTE_SECTION_ID) {
      setWasteDialogOpen(true)
      return
    }

    if (activeSectionId === MUSTER_ROLL_SECTION_ID) {
      setMusterRollDialogOpen(true)
      return
    }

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
    ? data.blocks.find((block) => block.id === selectedBlockId)
    : undefined

  const selectedRoom = selectedRoomId
    ? data.rooms.find((room) => room.id === selectedRoomId)
    : undefined

  const selectedToilet = selectedToiletId
    ? data.toilets.find((toilet) => toilet.id === selectedToiletId)
    : undefined

  const selectedBathroom = selectedBathroomId
    ? data.bathrooms.find((bathroom) => bathroom.id === selectedBathroomId)
    : undefined

  const selectedWashingArea = selectedWashingId
    ? data.washingAreas.find((washingArea) => washingArea.id === selectedWashingId)
    : undefined

  const selectedCookingArea = selectedCookingId
    ? data.cookingAreas.find((cookingArea) => cookingArea.id === selectedCookingId)
    : undefined

  const selectedDiningArea = selectedDiningId
    ? data.diningAreas.find((diningArea) => diningArea.id === selectedDiningId)
    : undefined

  const selectedFirePoint = selectedFirePointId
    ? data.firePoints.find((firePoint) => firePoint.id === selectedFirePointId)
    : undefined

  const selectedAssemblyPoint = selectedAssemblyPointId
    ? data.assemblyPoints.find((assemblyPoint) => assemblyPoint.id === selectedAssemblyPointId)
    : undefined

  const selectedAlertSystem = selectedAlertSystemId
    ? data.alertSystems.find((alertSystem) => alertSystem.id === selectedAlertSystemId)
    : undefined

  const selectedFencing = selectedFencingId
    ? data.fencings.find((fencing) => fencing.id === selectedFencingId)
    : undefined

  const selectedROPlant = selectedROPlantId
    ? data.roPlants.find((roPlant) => roPlant.id === selectedROPlantId)
    : undefined

  const selectedSTP = selectedSTPId
    ? data.stps.find((stp) => stp.id === selectedSTPId)
    : undefined

  const selectedOWC = selectedOWCId
    ? data.owcs.find((owc) => owc.id === selectedOWCId)
    : undefined

  const selectedGeneratorRoom = selectedGeneratorRoomId
    ? data.generatorRooms.find((generatorRoom) => generatorRoom.id === selectedGeneratorRoomId)
    : undefined

  const selectedBoard = selectedBoardId
    ? data.boards.find((board) => board.id === selectedBoardId)
    : undefined

  const selectedMedicalRoom = selectedMedicalRoomId
    ? data.medicalRooms.find((medicalRoom) => medicalRoom.id === selectedMedicalRoomId)
    : undefined

  const selectedDoctor = selectedDoctorId
    ? data.doctors.find((doctor) => doctor.id === selectedDoctorId)
    : undefined

  const selectedNurse = selectedNurseId
    ? data.nurses.find((nurse) => nurse.id === selectedNurseId)
    : undefined

  const selectedFirstAider = selectedFirstAiderId
    ? data.firstAiders.find((firstAider) => firstAider.id === selectedFirstAiderId)
    : undefined

  const selectedAmbulance = selectedAmbulanceId
    ? data.ambulances.find((ambulance) => ambulance.id === selectedAmbulanceId)
    : undefined

  const selectedCctvCamera = selectedCctvCameraId
    ? data.cctvCameras.find((camera) => camera.id === selectedCctvCameraId)
    : undefined

  const selectedSecurityRoom = selectedSecurityRoomId
    ? data.securityRooms.find((securityRoom) => securityRoom.id === selectedSecurityRoomId)
    : undefined

  const selectedCreche = selectedCrecheId
    ? data.creches.find((creche) => creche.id === selectedCrecheId)
    : undefined

  const selectedPestControl = selectedPestControlId
    ? data.pestControls.find((pestControl) => pestControl.id === selectedPestControlId)
    : undefined

  const selectedWaste = selectedWasteId
    ? data.wasteRecords.find((waste) => waste.id === selectedWasteId)
    : undefined

  const selectedMusterRoll = selectedMusterRollId
    ? data.musterRolls.find((musterRoll) => musterRoll.id === selectedMusterRollId)
    : undefined

  function openRoomsForBlock(blockId: string) {
    setRoomsBlockId(blockId)
    navigate(
      submissionDetailsSectionPath(
        campId,
        submissionId,
        SUBMISSION_SECTION_SLUG_BY_ID[ROOMS_SECTION_ID],
      ),
      { state: location.state },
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          toilets={data.toilets}
          onViewToilet={openToilet}
          onViewToiletIssues={isFresh ? undefined : openToiletIssues}
        />
      )
    }

    if (activeSectionId === BATHROOMS_SECTION_ID) {
      if (selectedBathroom) {
        return (
          <SubmissionBathroomDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          bathrooms={data.bathrooms}
          onViewBathroom={openBathroom}
          onViewBathroomIssues={isFresh ? undefined : openBathroomIssues}
        />
      )
    }

    if (activeSectionId === WASHING_SECTION_ID) {
      if (selectedWashingArea) {
        return (
          <SubmissionWashingAreaDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          washingAreas={data.washingAreas}
          onViewWashingArea={openWashingArea}
          onViewWashingAreaIssues={isFresh ? undefined : openWashingAreaIssues}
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewCooking={openCooking}
          onViewCookingIssues={isFresh ? undefined : openCookingIssues}
        />
      )
    }

    if (activeSectionId === DINING_SECTION_ID) {
      if (selectedDiningArea) {
        return (
          <SubmissionDiningDetailPanel
            diningArea={selectedDiningArea}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewDining={openDining}
          onViewDiningIssues={isFresh ? undefined : openDiningIssues}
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewFirePoint={openFirePoint}
          onViewFirePointIssues={isFresh ? undefined : openFirePointIssues}
        />
      )
    }

    if (activeSectionId === ASSEMBLY_POINTS_SECTION_ID) {
      if (selectedAssemblyPoint) {
        return (
          <SubmissionAssemblyPointDetailPanel
            assemblyPoint={selectedAssemblyPoint}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewAssemblyPoint={openAssemblyPoint}
          onViewAssemblyPointIssues={isFresh ? undefined : openAssemblyPointIssues}
        />
      )
    }

    if (activeSectionId === ALERT_SYSTEM_SECTION_ID) {
      if (selectedAlertSystem) {
        return (
          <SubmissionAlertSystemDetailPanel
            alertSystem={selectedAlertSystem}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewAlertSystem={openAlertSystem}
          onViewAlertSystemIssues={isFresh ? undefined : openAlertSystemIssues}
        />
      )
    }

    if (activeSectionId === FENCING_SECTION_ID) {
      if (selectedFencing) {
        return (
          <SubmissionFencingDetailPanel
            fencing={selectedFencing}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewFencing={openFencing}
          onViewFencingIssues={isFresh ? undefined : openFencingIssues}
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewROPlant={openROPlant}
          onViewROPlantIssues={isFresh ? undefined : openROPlantIssues}
        />
      )
    }

    if (activeSectionId === STP_SECTION_ID) {
      if (selectedSTP) {
        return (
          <SubmissionSTPDetailPanel
            stp={selectedSTP}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewSTP={openSTP}
          onViewSTPIssues={isFresh ? undefined : openSTPIssues}
        />
      )
    }

    if (activeSectionId === OWC_SECTION_ID) {
      if (selectedOWC) {
        return (
          <SubmissionOWCDetailPanel
            owc={selectedOWC}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewOWC={openOWC}
          onViewOWCIssues={isFresh ? undefined : openOWCIssues}
        />
      )
    }

    if (activeSectionId === GENERATOR_SECTION_ID) {
      if (selectedGeneratorRoom) {
        return (
          <SubmissionGeneratorRoomDetailPanel
            generatorRoom={selectedGeneratorRoom}
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          onViewGeneratorRoom={openGeneratorRoom}
          onViewGeneratorRoomIssues={isFresh ? undefined : openGeneratorRoomIssues}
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
          isFreshDraft={isFresh}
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
        isFreshDraft={isFresh}
        onViewBoard={openBoard}
        onViewBoardIssues={isFresh ? undefined : openBoardIssues}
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          cctvCameras={data.cctvCameras}
          onViewCctvCamera={openCctvCamera}
          onViewCctvCameraIssues={isFresh ? undefined : openCctvCameraIssues}
        />
      )
    }

    if (activeSectionId === SECURITY_ROOM_SECTION_ID) {
      if (selectedSecurityRoom) {
        return (
          <SubmissionSecurityRoomDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          securityRooms={data.securityRooms}
          onViewSecurityRoom={openSecurityRoom}
          onViewSecurityRoomIssues={isFresh ? undefined : openSecurityRoomIssues}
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          creches={data.creches}
          onViewCreche={openCreche}
          onViewCrecheIssues={isFresh ? undefined : openCrecheIssues}
        />
      )
    }

    if (activeSectionId === PEST_CONTROL_SECTION_ID) {
      if (selectedPestControl) {
        return (
          <SubmissionPestControlDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          pestControls={data.pestControls}
          onViewPestControl={openPestControl}
          onViewPestControlIssues={isFresh ? undefined : openPestControlIssues}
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
          isFreshDraft={isFresh}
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
        isFreshDraft={isFresh}
        wasteRecords={data.wasteRecords}
        onViewWaste={openWaste}
        onViewWasteIssues={isFresh ? undefined : openWasteIssues}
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
          isFreshDraft={isFresh}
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
        isFreshDraft={isFresh}
        musterRolls={data.musterRolls}
        onViewMusterRoll={openMusterRoll}
        onViewMusterRollIssues={isFresh ? undefined : openMusterRollIssues}
      />
    )
  }

  function renderMedicalContent() {
    if (activeSectionId === MEDICAL_ROOM_SECTION_ID) {
      if (selectedMedicalRoom) {
        return (
          <SubmissionMedicalRoomDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          medicalRooms={data.medicalRooms}
          onViewMedicalRoom={openMedicalRoom}
          onViewMedicalRoomIssues={isFresh ? undefined : openMedicalRoomIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_DOCTOR_SECTION_ID) {
      if (selectedDoctor) {
        return (
          <SubmissionDoctorDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          doctors={data.doctors}
          onViewDoctor={openDoctor}
          onViewDoctorIssues={isFresh ? undefined : openDoctorIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_NURSE_SECTION_ID) {
      if (selectedNurse) {
        return (
          <SubmissionNurseDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          nurses={data.nurses}
          onViewNurse={openNurse}
          onViewNurseIssues={isFresh ? undefined : openNurseIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_FIRST_AIDER_SECTION_ID) {
      if (selectedFirstAider) {
        return (
          <SubmissionFirstAiderDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          firstAiders={data.firstAiders}
          onViewFirstAider={openFirstAider}
          onViewFirstAiderIssues={isFresh ? undefined : openFirstAiderIssues}
        />
      )
    }

    if (activeSectionId === MEDICAL_AMBULANCE_SECTION_ID) {
      if (selectedAmbulance) {
        return (
          <SubmissionAmbulanceDetailPanel
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          ambulances={data.ambulances}
          onViewAmbulance={openAmbulance}
          onViewAmbulanceIssues={isFresh ? undefined : openAmbulanceIssues}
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
            isFreshDraft={isFresh}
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
          isFreshDraft={isFresh}
          rooms={data.rooms}
          selectedBlockId={roomsBlockId}
          onSelectedBlockIdChange={setRoomsBlockId}
          onViewRoom={openRoom}
          onViewRoomIssues={isFresh ? undefined : openRoomIssues}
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
            showIssues={!isFresh}
            onBack={() => {
              setSelectedBlockId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
            onViewRooms={
              isFresh && !isFreshDraftSectionEnabled(ROOMS_SECTION_ID)
                ? undefined
                : openRoomsForBlock
            }
          />
        )
      }

      return (
        <SubmissionBlocksPanel
          blocks={data.blocks}
          onViewBlock={openBlock}
          onViewBlockIssues={isFresh ? undefined : openBlockIssues}
          showIssues={!isFresh}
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

      <SubmissionBlockFormDialog
        open={blockDialogOpen}
        onOpenChange={setBlockDialogOpen}
        onSubmit={(values) => {
          createFreshSubmissionSectionRecord(
            data.submission.submissionNo,
            BLOCKS_SECTION_ID,
            {
              name: values.name,
              code: values.code,
              roomCount: values.rooms,
              capacity: values.capacity,
              occupancy: 0,
              occupancyPercent: 0,
              status: values.status,
              areaLabel: formatAreaLabel(values.area),
              remarks: values.remarks,
              images: values.photos.map((url, index) => ({
                id: `${values.code || "block"}-photo-${index + 1}`,
                url,
                caption: values.name,
              })),
              issueCount: 0,
              compliancePercent: 0,
            },
          )
          setBlockDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionBoardFormDialog
        open={boardDialogOpen}
        onOpenChange={setBoardDialogOpen}
        onSubmit={(values) => {
          createFreshBoardRecord(data.submission.submissionNo, {
            name: values.name,
            type: values.type,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.name || "board"}-photo-${index + 1}`,
              url,
              alt: `${values.name} photo ${index + 1}`,
            })),
          })
          setBoardDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionRoomFormDialog
        open={roomDialogOpen}
        onOpenChange={setRoomDialogOpen}
        blocks={data.blocks.map((block) => ({
          id: block.id,
          name: block.name,
        }))}
        onSubmit={(values) => {
          const block = data.blocks.find((entry) => entry.id === values.blockId)
          createFreshRoomRecord(data.submission.submissionNo, {
            blockId: values.blockId,
            blockName: block?.name ?? "",
            roomNo: values.name?.trim() || values.code,
            code: values.code,
            capacity: 0,
            occupancy: 0,
            roomSizeSubmitted: formatAreaLabel(values.area),
            wallType: values.wallType,
            issueCount: 0,
            reviewStatus: "under_review",
            status: values.status,
            images: [],
            remarks: undefined,
          })
          setRoomsBlockId(values.blockId)
          setRoomDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionToiletFormDialog
        open={toiletDialogOpen}
        onOpenChange={setToiletDialogOpen}
        onSubmit={(values) => {
          createFreshToiletRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "toilet"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setToiletDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionBathroomFormDialog
        open={bathroomDialogOpen}
        onOpenChange={setBathroomDialogOpen}
        onSubmit={(values) => {
          createFreshBathroomRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "bathroom"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setBathroomDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionWashingAreaFormDialog
        open={washingDialogOpen}
        onOpenChange={setWashingDialogOpen}
        onSubmit={(values) => {
          createFreshWashingAreaRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "washing"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setWashingDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionCookingFormDialog
        open={cookingDialogOpen}
        onOpenChange={setCookingDialogOpen}
        onSubmit={(values) => {
          createFreshCookingRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "cooking"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setCookingDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionDiningFormDialog
        open={diningDialogOpen}
        onOpenChange={setDiningDialogOpen}
        onSubmit={(values) => {
          createFreshDiningAreaRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            areaLabel: formatAreaLabel(values.area),
            capacity: values.capacity,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "dining"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setDiningDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionFirePointFormDialog
        open={firePointDialogOpen}
        onOpenChange={setFirePointDialogOpen}
        onSubmit={(values) => {
          createFreshFirePointRecord(data.submission.submissionNo, {
            code: values.code,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "fire"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setFirePointDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionAssemblyPointFormDialog
        open={assemblyPointDialogOpen}
        onOpenChange={setAssemblyPointDialogOpen}
        onSubmit={(values) => {
          createFreshAssemblyPointRecord(data.submission.submissionNo, {
            code: values.code,
            locationLabel: `${values.latitude}, ${values.longitude}`,
            capacity: values.capacity,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "assembly"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setAssemblyPointDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionAlertSystemFormDialog
        open={alertSystemDialogOpen}
        onOpenChange={setAlertSystemDialogOpen}
        onSubmit={(values) => {
          createFreshAlertSystemRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "alert"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setAlertSystemDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionFencingFormDialog
        open={fencingDialogOpen}
        onOpenChange={setFencingDialogOpen}
        onSubmit={(values) => {
          createFreshFencingRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            lengthMeters: values.lengthMeters,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "fencing"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setFencingDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionROPlantFormDialog
        open={roPlantDialogOpen}
        onOpenChange={setRoPlantDialogOpen}
        onSubmit={(values) => {
          createFreshROPlantRecord(data.submission.submissionNo, {
            code: values.code,
            areaLabel: formatAreaLabel(values.area),
            capacityKL: values.capacityKL,
            rejectWaterKL: values.rejectWaterKL,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "ro"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setRoPlantDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionSTPFormDialog
        open={stpDialogOpen}
        onOpenChange={setStpDialogOpen}
        onSubmit={(values) => {
          createFreshSTPRecord(data.submission.submissionNo, {
            code: values.code,
            areaLabel: formatAreaLabel(values.area),
            capacityKL: values.capacityKL,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "stp"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setStpDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionOWCFormDialog
        open={owcDialogOpen}
        onOpenChange={setOwcDialogOpen}
        onSubmit={(values) => {
          createFreshOWCRecord(data.submission.submissionNo, {
            code: values.code,
            capacityKG: values.capacityKG,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "owc"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setOwcDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionGeneratorRoomFormDialog
        open={generatorRoomDialogOpen}
        onOpenChange={setGeneratorRoomDialogOpen}
        onSubmit={(values) => {
          createFreshGeneratorRoomRecord(data.submission.submissionNo, {
            code: values.code,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "generator"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setGeneratorRoomDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionMedicalRoomFormDialog
        open={medicalRoomDialogOpen}
        onOpenChange={setMedicalRoomDialogOpen}
        onSubmit={(values) => {
          createFreshMedicalRoomRecord(data.submission.submissionNo, {
            code: values.code,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "medical-room"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setMedicalRoomDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionDoctorFormDialog
        open={doctorDialogOpen}
        onOpenChange={setDoctorDialogOpen}
        onSubmit={(values) => {
          createFreshDoctorRecord(data.submission.submissionNo, {
            name: values.name,
            mobileNumber: values.mobileNumber,
            qualification: values.qualification,
            specialization: values.specialization,
            registrationNumber: values.registrationNumber,
            visitSchedule: values.visitSchedule,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.name || "doctor"}-photo-${index + 1}`,
              url,
              alt: `${values.name} photo ${index + 1}`,
            })),
          })
          setDoctorDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionNurseFormDialog
        open={nurseDialogOpen}
        onOpenChange={setNurseDialogOpen}
        onSubmit={(values) => {
          createFreshNurseRecord(data.submission.submissionNo, {
            name: values.name,
            mobileNumber: values.mobileNumber,
            qualification: values.qualification,
            registrationNumber: values.registrationNumber,
            visitSchedule: values.visitSchedule,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.name || "nurse"}-photo-${index + 1}`,
              url,
              alt: `${values.name} photo ${index + 1}`,
            })),
          })
          setNurseDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionFirstAiderFormDialog
        open={firstAiderDialogOpen}
        onOpenChange={setFirstAiderDialogOpen}
        onSubmit={(values) => {
          createFreshFirstAiderRecord(data.submission.submissionNo, {
            name: values.name,
            mobileNumber: values.mobileNumber,
            qualification: values.qualification,
            certificationNumber: values.certificationNumber,
            certificationExpiryLabel: values.certificationExpiryLabel,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.name || "first-aider"}-photo-${index + 1}`,
              url,
              alt: `${values.name} photo ${index + 1}`,
            })),
          })
          setFirstAiderDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionAmbulanceFormDialog
        open={ambulanceDialogOpen}
        onOpenChange={setAmbulanceDialogOpen}
        onSubmit={(values) => {
          createFreshAmbulanceRecord(data.submission.submissionNo, {
            code: values.code,
            vehicleNumber: values.vehicleNumber,
            driverName: values.driverName,
            driverMobile: values.driverMobile,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "ambulance"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setAmbulanceDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionCctvCameraFormDialog
        open={cctvDialogOpen}
        onOpenChange={setCctvDialogOpen}
        onSubmit={(values) => {
          createFreshCctvCameraRecord(data.submission.submissionNo, {
            code: values.code,
            location: values.location,
            type: values.type,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "cctv"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setCctvDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionSecurityRoomFormDialog
        open={securityRoomDialogOpen}
        onOpenChange={setSecurityRoomDialogOpen}
        onSubmit={(values) => {
          createFreshSecurityRoomRecord(data.submission.submissionNo, {
            code: values.code,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "security-room"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setSecurityRoomDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionCrecheFormDialog
        open={crecheDialogOpen}
        onOpenChange={setCrecheDialogOpen}
        onSubmit={(values) => {
          createFreshCrecheRecord(data.submission.submissionNo, {
            code: values.code,
            areaLabel: formatAreaLabel(values.area),
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "creche"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setCrecheDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionPestControlFormDialog
        open={pestControlDialogOpen}
        onOpenChange={setPestControlDialogOpen}
        onSubmit={(values) => {
          createFreshPestControlRecord(data.submission.submissionNo, {
            code: values.code,
            type: values.type,
            scheduledDateLabel: values.scheduledDateLabel,
            conductedDateLabel: values.conductedDateLabel,
            conductedBy: values.conductedBy,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "pest"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setPestControlDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionWasteFormDialog
        open={wasteDialogOpen}
        onOpenChange={setWasteDialogOpen}
        blocks={data.blocks.map((block) => ({ id: block.id, name: block.name }))}
        onSubmit={(values) => {
          const block = data.blocks.find((entry) => entry.id === values.blockId)
          createFreshWasteRecord(data.submission.submissionNo, {
            blockId: values.blockId,
            blockCode: block?.code ?? "",
            blockName: block?.name ?? "",
            status: values.status,
            issueCount: 0,
            blue: {
              count: values.blue.count,
              remark: values.blue.remark,
              images: values.blue.images.map((url, index) => ({
                id: `${block?.id || "block"}-blue-${index + 1}`,
                url,
                alt: `${block?.name ?? "Block"} blue bin ${index + 1}`,
              })),
            },
            green: {
              count: values.green.count,
              remark: values.green.remark,
              images: values.green.images.map((url, index) => ({
                id: `${block?.id || "block"}-green-${index + 1}`,
                url,
                alt: `${block?.name ?? "Block"} green bin ${index + 1}`,
              })),
            },
            yellow: {
              count: values.yellow.count,
              remark: values.yellow.remark,
              images: values.yellow.images.map((url, index) => ({
                id: `${block?.id || "block"}-yellow-${index + 1}`,
                url,
                alt: `${block?.name ?? "Block"} yellow bin ${index + 1}`,
              })),
            },
          })
          setWasteDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionMusterRollFormDialog
        open={musterRollDialogOpen}
        onOpenChange={setMusterRollDialogOpen}
        onSubmit={(values) => {
          createFreshMusterRollRecord(data.submission.submissionNo, {
            code: values.code,
            dateLabel: values.dateLabel,
            shift: values.shift,
            presentCount: values.presentCount,
            absentCount: values.absentCount,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "muster"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          })
          setMusterRollDialogOpen(false)
          setFreshRevision((revision) => revision + 1)
        }}
      />
    </div>
  )
}
