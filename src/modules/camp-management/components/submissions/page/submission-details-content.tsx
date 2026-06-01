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
import { SubmissionBoardDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-board-detail-panel"
import { SubmissionBoardFormDialog } from "@/modules/camp-management/components/submissions/page/submission-board-form-dialog"
import { SubmissionBoardsPanel } from "@/modules/camp-management/components/submissions/page/submission-boards-panel"
import { SubmissionCctvCameraFormDialog } from "@/modules/camp-management/components/submissions/page/submission-cctv-camera-form-dialog"
import { SubmissionDoctorDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-doctor-detail-panel"
import { SubmissionDoctorFormDialog } from "@/modules/camp-management/components/submissions/page/submission-doctor-form-dialog"
import { SubmissionCrecheFormDialog } from "@/modules/camp-management/components/submissions/page/submission-creche-form-dialog"
import { SubmissionFirstAiderDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-first-aider-detail-panel"
import { SubmissionFirstAiderFormDialog } from "@/modules/camp-management/components/submissions/page/submission-first-aider-form-dialog"
import { SubmissionMedicalRoomDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-medical-room-detail-panel"
import { SubmissionMedicalRoomFormDialog } from "@/modules/camp-management/components/submissions/page/submission-medical-room-form-dialog"
import { SubmissionMusterRollFormDialog } from "@/modules/camp-management/components/submissions/page/submission-muster-roll-form-dialog"
import { SubmissionNurseDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-nurse-detail-panel"
import { SubmissionNurseFormDialog } from "@/modules/camp-management/components/submissions/page/submission-nurse-form-dialog"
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
import { SubmissionOWCDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-owc-detail-panel"
import { SubmissionOWCFormDialog } from "@/modules/camp-management/components/submissions/page/submission-owc-form-dialog"
import { SubmissionROPlantDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-ro-plant-detail-panel"
import { SubmissionROPlantFormDialog } from "@/modules/camp-management/components/submissions/page/submission-ro-plant-form-dialog"
import { SubmissionSTPDetailPanel } from "@/modules/camp-management/components/submissions/page/submission-stp-detail-panel"
import { SubmissionSTPFormDialog } from "@/modules/camp-management/components/submissions/page/submission-stp-form-dialog"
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
  updateFreshSubmissionSectionRecord,
} from "@/modules/camp-management/data/fresh-submission-data-store"
import { isFreshSubmission } from "@/modules/camp-management/data/fresh-submission-registry"
import {
  addReviewIssue,
  type FieldIssueContext,
} from "@/modules/camp-management/data/submission-review-issues-store"
import { SubmissionFieldIssuesDialog } from "@/modules/camp-management/components/submissions/page/submission-field-issues-dialog"
import {
  SubmissionRaiseIssueFormDialog,
  type SubmissionRaiseIssueFormValues,
} from "@/modules/camp-management/components/submissions/page/submission-raise-issue-form-dialog"
import {
  canRaiseFieldIssues,
  canViewFieldIssues,
  userRoleToIssueRaisedBy,
} from "@/modules/camp-management/components/submissions/page/submission-reviewer-field-helpers"
import type { CampIssue } from "@/modules/camp-management/types/camp-issues"
import type { UserRole } from "@/types/auth"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"

const BLOCKS_SECTION_ID = "accommodation-blocks"
const ROOMS_SECTION_ID = "accommodation-rooms"
const CAMP_DETAILS_SECTION_ID = "camp-details-camp"
const BOARDS_SECTION_ID = "boards"
const TOILETS_SECTION_ID = "sanitation-toilets"
const BATHROOMS_SECTION_ID = "sanitation-bathrooms"
const WASHING_SECTION_ID = "sanitation-washing"
const COOKING_SECTION_ID = "food-cooking"
const DINING_SECTION_ID = "food-dining"
const FIRE_POINTS_SECTION_ID = "safety-fire-points"
const ASSEMBLY_POINTS_SECTION_ID = "safety-assembly-points"
const ALERT_SYSTEM_SECTION_ID = "safety-alert-system"
const FENCING_SECTION_ID = "safety-fencing"
const UTILITIES_SECTION_ID = "utilities"
const RO_PLANT_SECTION_ID = "utilities-ro-plant"
const STP_SECTION_ID = "utilities-stp"
const OWC_SECTION_ID = "utilities-owc"
const GENERATOR_SECTION_ID = "utilities-generator"
const MEDICAL_SECTION_ID = "medical"
const MEDICAL_ROOM_SECTION_ID = "medical-room"
const MEDICAL_DOCTOR_SECTION_ID = "medical-doctor"
const MEDICAL_NURSE_SECTION_ID = "medical-nurse"
const MEDICAL_FIRST_AIDER_SECTION_ID = "medical-first-aider"
const MEDICAL_AMBULANCE_SECTION_ID = "medical-ambulance"
const CCTV_SECTION_ID = "security-cctv"
const SECURITY_ROOM_SECTION_ID = "security-room"
const OTHER_FACILITIES_SECTION_ID = "other-facilities"
const CRECHE_SECTION_ID = "other-creche"
const PEST_CONTROL_SECTION_ID = "other-pest-control"
const WASTE_SECTION_ID = "waste-waste"
const MUSTER_ROLL_SECTION_ID = "muster-roll-records"
const SINGLE_ITEM_UTILITY_SECTION_IDS = new Set([
  RO_PLANT_SECTION_ID,
  STP_SECTION_ID,
  OWC_SECTION_ID,
  GENERATOR_SECTION_ID,
])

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

function parseAreaLabel(areaLabel: string): SubmissionBlockSchemaValues["area"] {
  const parts = areaLabel.trim().split(/\s+/)
  if (parts.length >= 4 && parts[1].toLowerCase() === "x") {
    return {
      length: Number(parts[0]) || undefined,
      width: Number(parts[2]) || undefined,
      unit: (parts[3] as SubmissionBlockSchemaValues["area"]["unit"]) || "sqft",
    }
  }

  if (parts.length >= 2) {
    return {
      totalAreaSqFt: Number(parts[0]) || undefined,
      unit: (parts[1] as SubmissionBlockSchemaValues["area"]["unit"]) || "sqft",
    }
  }

  return { unit: "sqft" }
}

function parseLocationLabel(locationLabel: string) {
  const [latitudeRaw, longitudeRaw] = locationLabel.split(",")
  return {
    latitude: Number(latitudeRaw?.trim()) || 0,
    longitude: Number(longitudeRaw?.trim()) || 0,
  }
}

export function SubmissionDetailsContent({
  data: initialData,
  campId,
  submissionId,
  activeSectionSlug,
  activeSectionId,
  isReviewerMode = false,
  userRole,
  onViewIssue,
}: {
  data: SubmissionDetailsPageViewModel
  campId: string
  submissionId: string
  activeSectionSlug: string
  activeSectionId: string
  isReviewerMode?: boolean
  userRole?: UserRole
  onViewIssue?: (issue: CampIssue) => void
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { submissionDetailsSectionPath } = useCampRoutes()
  const [freshRevision, setFreshRevision] = useState(0)
  const [issueRevision, setIssueRevision] = useState(0)
  const [raiseIssueOpen, setRaiseIssueOpen] = useState(false)
  const [raiseIssueContext, setRaiseIssueContext] = useState<FieldIssueContext | null>(null)
  const [fieldIssuesOpen, setFieldIssuesOpen] = useState(false)
  const [fieldIssuesSection, setFieldIssuesSection] = useState("")
  const [fieldIssuesLabel, setFieldIssuesLabel] = useState("")
  const [fieldIssuesList, setFieldIssuesList] = useState<CampIssue[]>([])
  const isFresh = isFreshSubmission(initialData.submission.submissionNo)
  const showIssues = !isFresh || isReviewerMode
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
  const isSingleItemUtilitySection =
    SINGLE_ITEM_UTILITY_SECTION_IDS.has(activeSectionId)
  const singleItemUtilityHasRecord =
    (activeSectionId === RO_PLANT_SECTION_ID && data.roPlants.length > 0) ||
    (activeSectionId === STP_SECTION_ID && data.stps.length > 0) ||
    (activeSectionId === OWC_SECTION_ID && data.owcs.length > 0) ||
    (activeSectionId === GENERATOR_SECTION_ID && data.generatorRooms.length > 0)
  const canCreateSection =
    !isReviewerMode &&
    isFresh &&
    canCreateFreshSubmissionSection(activeSectionId) &&
    (activeSectionId !== ROOMS_SECTION_ID || data.blocks.length > 0) &&
    (!isSingleItemUtilitySection || !singleItemUtilityHasRecord)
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
  const [editingROPlant, setEditingROPlant] =
    useState<SubmissionDetailsPageViewModel["roPlants"][number] | null>(null)
  const [editingSTP, setEditingSTP] =
    useState<SubmissionDetailsPageViewModel["stps"][number] | null>(null)
  const [editingOWC, setEditingOWC] =
    useState<SubmissionDetailsPageViewModel["owcs"][number] | null>(null)
  const [editingGeneratorRoom, setEditingGeneratorRoom] =
    useState<SubmissionDetailsPageViewModel["generatorRooms"][number] | null>(null)
  const [editingMedicalRoom, setEditingMedicalRoom] =
    useState<SubmissionDetailsPageViewModel["medicalRooms"][number] | null>(null)
  const [editingDoctor, setEditingDoctor] =
    useState<SubmissionDetailsPageViewModel["doctors"][number] | null>(null)
  const [editingNurse, setEditingNurse] =
    useState<SubmissionDetailsPageViewModel["nurses"][number] | null>(null)
  const [editingFirstAider, setEditingFirstAider] =
    useState<SubmissionDetailsPageViewModel["firstAiders"][number] | null>(null)
  const [editingAmbulance, setEditingAmbulance] =
    useState<SubmissionDetailsPageViewModel["ambulances"][number] | null>(null)
  const [editingCreche, setEditingCreche] =
    useState<SubmissionDetailsPageViewModel["creches"][number] | null>(null)
  const [editingPestControl, setEditingPestControl] =
    useState<SubmissionDetailsPageViewModel["pestControls"][number] | null>(null)
  const [editingBlock, setEditingBlock] =
    useState<SubmissionDetailsPageViewModel["blocks"][number] | null>(null)
  const [editingBoard, setEditingBoard] =
    useState<SubmissionDetailsPageViewModel["boards"][number] | null>(null)
  const [editingRoom, setEditingRoom] =
    useState<SubmissionDetailsPageViewModel["rooms"][number] | null>(null)
  const [editingToilet, setEditingToilet] =
    useState<SubmissionDetailsPageViewModel["toilets"][number] | null>(null)
  const [editingBathroom, setEditingBathroom] =
    useState<SubmissionDetailsPageViewModel["bathrooms"][number] | null>(null)
  const [editingWashingArea, setEditingWashingArea] =
    useState<SubmissionDetailsPageViewModel["washingAreas"][number] | null>(null)
  const [editingCookingArea, setEditingCookingArea] =
    useState<SubmissionDetailsPageViewModel["cookingAreas"][number] | null>(null)
  const [editingDiningArea, setEditingDiningArea] =
    useState<SubmissionDetailsPageViewModel["diningAreas"][number] | null>(null)
  const [editingFirePoint, setEditingFirePoint] =
    useState<SubmissionDetailsPageViewModel["firePoints"][number] | null>(null)
  const [editingAssemblyPoint, setEditingAssemblyPoint] =
    useState<SubmissionDetailsPageViewModel["assemblyPoints"][number] | null>(null)
  const [editingAlertSystem, setEditingAlertSystem] =
    useState<SubmissionDetailsPageViewModel["alertSystems"][number] | null>(null)
  const [editingFencing, setEditingFencing] =
    useState<SubmissionDetailsPageViewModel["fencings"][number] | null>(null)

  const submissionNo = data.submission.submissionNo
  const submissionVersion = data.submission.version

  const openRaiseIssue = (context: FieldIssueContext) => {
    setRaiseIssueContext(context)
    setRaiseIssueOpen(true)
  }

  const openFieldIssues = (
    fieldSection: string,
    fieldLabel: string,
    issues: CampIssue[],
  ) => {
    if (issues.length === 1 && onViewIssue) {
      onViewIssue(issues[0])
      return
    }

    setFieldIssuesSection(fieldSection)
    setFieldIssuesLabel(fieldLabel)
    setFieldIssuesList(issues)
    setFieldIssuesOpen(true)
  }

  const reviewerFieldHandlers = {
    userRole,
    onRaiseIssue: canRaiseFieldIssues(userRole) ? openRaiseIssue : undefined,
    onViewFieldIssues: canViewFieldIssues(userRole) ? openFieldIssues : undefined,
  }

  const handleSubmitRaiseIssue = (values: SubmissionRaiseIssueFormValues) => {
    const raisedBy = userRoleToIssueRaisedBy(userRole)
    if (!raiseIssueContext || !raisedBy) {
      return
    }

    addReviewIssue({
      submissionNo,
      submissionVersion,
      fieldSection: raiseIssueContext.fieldSection,
      description: values.remark
        ? `${values.description}\n\nRemark: ${values.remark}`
        : values.description,
      priority: values.priority,
      raisedBy,
    })
    setRaiseIssueOpen(false)
    setRaiseIssueContext(null)
    setIssueRevision((revision) => revision + 1)
  }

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
  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null)
  const [selectedPestControlId, setSelectedPestControlId] = useState<string | null>(
    null,
  )
  const [selectedCctvCameraId, setSelectedCctvCameraId] = useState<string | null>(
    null,
  )
  const [selectedSecurityRoomId, setSelectedSecurityRoomId] = useState<
    string | null
  >(null)
  const [selectedWasteId, setSelectedWasteId] = useState<string | null>(null)
  const [selectedMusterRollId, setSelectedMusterRollId] = useState<string | null>(
    null,
  )
  const [roomsBlockId, setRoomsBlockId] = useState(data.blocks[0]?.id ?? "blk-a")
  const [focusIssues, setFocusIssues] = useState(false)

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
    setSelectedBoardId(null)
    setSelectedPestControlId(null)
    setSelectedCctvCameraId(null)
    setSelectedSecurityRoomId(null)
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

  const selectedBoard = selectedBoardId
    ? data.boards.find((board) => board.id === selectedBoardId)
    : undefined

  const selectedPestControl = selectedPestControlId
    ? data.pestControls.find((pestControl) => pestControl.id === selectedPestControlId)
    : undefined

  const selectedCctvCamera = selectedCctvCameraId
    ? data.cctvCameras.find((camera) => camera.id === selectedCctvCameraId)
    : undefined

  const selectedSecurityRoom = selectedSecurityRoomId
    ? data.securityRooms.find((securityRoom) => securityRoom.id === selectedSecurityRoomId)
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

  function openBoard(boardId: string) {
    setSelectedBoardId(boardId)
    setFocusIssues(false)
  }

  function openBoardIssues(boardId: string) {
    setSelectedBoardId(boardId)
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

  function openEditBlock(blockId: string) {
    const block = data.blocks.find((item) => item.id === blockId)
    if (!block) return
    setEditingBlock(block)
    setBlockDialogOpen(true)
  }

  function openEditRoom(roomId: string) {
    const room = data.rooms.find((item) => item.id === roomId)
    if (!room) return
    setEditingRoom(room)
    setRoomDialogOpen(true)
  }

  function openEditBoard(boardId: string) {
    const board = data.boards.find((item) => item.id === boardId)
    if (!board) return
    setEditingBoard(board)
    setBoardDialogOpen(true)
  }

  function openEditToilet(toiletId: string) {
    const toilet = data.toilets.find((item) => item.id === toiletId)
    if (!toilet) return
    setEditingToilet(toilet)
    setToiletDialogOpen(true)
  }

  function openEditBathroom(bathroomId: string) {
    const bathroom = data.bathrooms.find((item) => item.id === bathroomId)
    if (!bathroom) return
    setEditingBathroom(bathroom)
    setBathroomDialogOpen(true)
  }

  function openEditWashingArea(washingAreaId: string) {
    const washingArea = data.washingAreas.find((item) => item.id === washingAreaId)
    if (!washingArea) return
    setEditingWashingArea(washingArea)
    setWashingDialogOpen(true)
  }

  function openEditCookingArea(cookingAreaId: string) {
    const cookingArea = data.cookingAreas.find((item) => item.id === cookingAreaId)
    if (!cookingArea) return
    setEditingCookingArea(cookingArea)
    setCookingDialogOpen(true)
  }

  function openEditDiningArea(diningAreaId: string) {
    const diningArea = data.diningAreas.find((item) => item.id === diningAreaId)
    if (!diningArea) return
    setEditingDiningArea(diningArea)
    setDiningDialogOpen(true)
  }

  function openEditFirePoint(firePointId: string) {
    const firePoint = data.firePoints.find((item) => item.id === firePointId)
    if (!firePoint) return
    setEditingFirePoint(firePoint)
    setFirePointDialogOpen(true)
  }

  function openEditAssemblyPoint(assemblyPointId: string) {
    const assemblyPoint = data.assemblyPoints.find((item) => item.id === assemblyPointId)
    if (!assemblyPoint) return
    setEditingAssemblyPoint(assemblyPoint)
    setAssemblyPointDialogOpen(true)
  }

  function openEditAlertSystem(alertSystemId: string) {
    const alertSystem = data.alertSystems.find((item) => item.id === alertSystemId)
    if (!alertSystem) return
    setEditingAlertSystem(alertSystem)
    setAlertSystemDialogOpen(true)
  }

  function openEditFencing(fencingId: string) {
    const fencing = data.fencings.find((item) => item.id === fencingId)
    if (!fencing) return
    setEditingFencing(fencing)
    setFencingDialogOpen(true)
  }

  function openEditPestControl(pestControlId: string) {
    const pestControl = data.pestControls.find((item) => item.id === pestControlId)
    if (!pestControl) return
    setEditingPestControl(pestControl)
    setPestControlDialogOpen(true)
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
          {...reviewerFieldHandlers}
          />
        )
      }

      return (
        <SubmissionToiletsPanel
          isFreshDraft={isFresh}
          toilets={data.toilets}
          onEditToilet={isFresh && !isReviewerMode ? openEditToilet : undefined}
          onViewToilet={openToilet}
          onViewToiletIssues={showIssues ? openToiletIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }

      return (
        <SubmissionBathroomsPanel
          isFreshDraft={isFresh}
          bathrooms={data.bathrooms}
          onEditBathroom={isFresh && !isReviewerMode ? openEditBathroom : undefined}
          onViewBathroom={openBathroom}
          onViewBathroomIssues={showIssues ? openBathroomIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }

      return (
        <SubmissionWashingAreasPanel
          isFreshDraft={isFresh}
          washingAreas={data.washingAreas}
          onEditWashingArea={isFresh && !isReviewerMode ? openEditWashingArea : undefined}
          onViewWashingArea={openWashingArea}
          onViewWashingAreaIssues={showIssues ? openWashingAreaIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }

      return (
        <SubmissionCookingPanel
          cookingAreas={data.cookingAreas}
          isFreshDraft={isFresh}
          onEditCooking={isFresh && !isReviewerMode ? openEditCookingArea : undefined}
          onViewCooking={openCooking}
          onViewCookingIssues={showIssues ? openCookingIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }

      return (
        <SubmissionDiningPanel
          diningAreas={data.diningAreas}
          isFreshDraft={isFresh}
          onEditDining={isFresh && !isReviewerMode ? openEditDiningArea : undefined}
          onViewDining={openDining}
          onViewDiningIssues={showIssues ? openDiningIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }
      return (
        <SubmissionFirePointsPanel
          firePoints={data.firePoints}
          isFreshDraft={isFresh}
          onEditFirePoint={isFresh && !isReviewerMode ? openEditFirePoint : undefined}
          onViewFirePoint={openFirePoint}
          onViewFirePointIssues={showIssues ? openFirePointIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }
      return (
        <SubmissionAssemblyPointsPanel
          assemblyPoints={data.assemblyPoints}
          isFreshDraft={isFresh}
          onEditAssemblyPoint={isFresh && !isReviewerMode ? openEditAssemblyPoint : undefined}
          onViewAssemblyPoint={openAssemblyPoint}
          onViewAssemblyPointIssues={showIssues ? openAssemblyPointIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }
      return (
        <SubmissionAlertSystemsPanel
          alertSystems={data.alertSystems}
          isFreshDraft={isFresh}
          onEditAlertSystem={isFresh && !isReviewerMode ? openEditAlertSystem : undefined}
          onViewAlertSystem={openAlertSystem}
          onViewAlertSystemIssues={showIssues ? openAlertSystemIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }
      return (
        <SubmissionFencingPanel
          fencings={data.fencings}
          isFreshDraft={isFresh}
          onEditFencing={isFresh && !isReviewerMode ? openEditFencing : undefined}
          onViewFencing={openFencing}
          onViewFencingIssues={showIssues ? openFencingIssues : undefined}
        />
      )
    }

    return null
  }

  function renderDraftEditButton(label: string, onClick: () => void) {
    return isFresh && !isReviewerMode ? (
      <div className="flex justify-end">
        <Button type="button" variant="outline" size="sm" onClick={onClick}>
          Edit {label}
        </Button>
      </div>
    ) : null
  }

  function renderUtilitiesContent() {
    if (activeSectionId !== UTILITIES_SECTION_ID) {
      return null
    }

    const renderUtilityEmptyState = (
      title: string,
      description: string,
      onCreate: () => void,
    ) => (
      <div className="rounded-xl border border-dashed bg-muted/10 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
          {isFresh && !isReviewerMode ? (
            <Button type="button" onClick={onCreate}>
              <PlusIcon />
              Create {title}
            </Button>
          ) : null}
        </div>
      </div>
    )

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold">Utilities</h2>
          <p className="text-sm text-muted-foreground">
            Combined view for RO plant, STP, OWC, and generator details.
          </p>
        </div>

        {data.roPlants[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("RO Plant", () => {
              setEditingROPlant(data.roPlants[0])
              setRoPlantDialogOpen(true)
            })}
            <SubmissionROPlantDetailPanel
              roPlant={data.roPlants[0]}
              isFreshDraft={isFresh}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderUtilityEmptyState(
            "RO Plant",
            "Add the RO plant details for this submission.",
            () => setRoPlantDialogOpen(true),
          )
        )}

        {data.stps[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("STP", () => {
              setEditingSTP(data.stps[0])
              setStpDialogOpen(true)
            })}
            <SubmissionSTPDetailPanel
              stp={data.stps[0]}
              isFreshDraft={isFresh}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderUtilityEmptyState(
            "STP",
            "Add the STP details for this submission.",
            () => setStpDialogOpen(true),
          )
        )}

        {data.owcs[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("OWC", () => {
              setEditingOWC(data.owcs[0])
              setOwcDialogOpen(true)
            })}
            <SubmissionOWCDetailPanel
              owc={data.owcs[0]}
              isFreshDraft={isFresh}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderUtilityEmptyState(
            "OWC",
            "Add the OWC details for this submission.",
            () => setOwcDialogOpen(true),
          )
        )}

        {data.generatorRooms[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("Generator Room", () => {
              setEditingGeneratorRoom(data.generatorRooms[0])
              setGeneratorRoomDialogOpen(true)
            })}
            <SubmissionGeneratorRoomDetailPanel
              generatorRoom={data.generatorRooms[0]}
              isFreshDraft={isFresh}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderUtilityEmptyState(
            "Generator Room",
            "Add the generator room details for this submission.",
            () => setGeneratorRoomDialogOpen(true),
          )
        )}
      </div>
    )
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
        {...reviewerFieldHandlers}
        />
      )
    }

    return (
      <SubmissionBoardsPanel
        boards={data.boards}
        isFreshDraft={isFresh}
        onEditBoard={isFresh && !isReviewerMode ? openEditBoard : undefined}
        onViewBoard={openBoard}
        onViewBoardIssues={showIssues ? openBoardIssues : undefined}
      />
    )
  }

  function renderCampDetailsContent() {
    if (activeSectionId !== CAMP_DETAILS_SECTION_ID || !data.campDetails) {
      return null
    }

    return (
      <SubmissionCampDetailsPanel campDetails={data.campDetails} />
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
          {...reviewerFieldHandlers}
          />
        )
      }
      return (
        <SubmissionCctvCamerasPanel
          isFreshDraft={isFresh}
          cctvCameras={data.cctvCameras}
          onViewCctvCamera={openCctvCamera}
          onViewCctvCameraIssues={showIssues ? openCctvCameraIssues : undefined}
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
          {...reviewerFieldHandlers}
          />
        )
      }
      return (
        <SubmissionSecurityRoomsPanel
          isFreshDraft={isFresh}
          securityRooms={data.securityRooms}
          onViewSecurityRoom={openSecurityRoom}
          onViewSecurityRoomIssues={showIssues ? openSecurityRoomIssues : undefined}
        />
      )
    }

    return null
  }

  function renderOtherFacilitiesContent() {
    if (activeSectionId !== OTHER_FACILITIES_SECTION_ID) {
      return null
    }

    const renderOtherFacilitiesEmptyState = (
      title: string,
      description: string,
      onCreate: () => void,
    ) => (
      <div className="rounded-xl border border-dashed bg-muted/10 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
          {isFresh && !isReviewerMode ? (
            <Button type="button" onClick={onCreate}>
              <PlusIcon />
              Create {title}
            </Button>
          ) : null}
        </div>
      </div>
    )

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold">Other Facilities</h2>
          <p className="text-sm text-muted-foreground">
            Combined view for creche and pest control details.
          </p>
        </div>

        {data.creches[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("Creche", () => {
              setEditingCreche(data.creches[0])
              setCrecheDialogOpen(true)
            })}
            <SubmissionCrecheDetailPanel
              isFreshDraft={isFresh}
              creche={data.creches[0]}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderOtherFacilitiesEmptyState(
            "Creche",
            "Add the creche details for this submission.",
            () => setCrecheDialogOpen(true),
          )
        )}

        <div className="space-y-3">
          {isFresh && !isReviewerMode ? (
            <div className="flex justify-end">
              <Button type="button" onClick={() => setPestControlDialogOpen(true)}>
                <PlusIcon />
                Create Pest Control
              </Button>
            </div>
          ) : null}
          {selectedPestControl ? (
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
            {...reviewerFieldHandlers}
            />
          ) : (
            <SubmissionPestControlsPanel
              isFreshDraft={isFresh}
              pestControls={data.pestControls}
              onEditPestControl={isFresh && !isReviewerMode ? openEditPestControl : undefined}
              onViewPestControl={openPestControl}
              onViewPestControlIssues={showIssues ? openPestControlIssues : undefined}
            />
          )}
        </div>
      </div>
    )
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
        {...reviewerFieldHandlers}
        />
      )
    }

    return (
      <SubmissionWastePanel
        isFreshDraft={isFresh}
        wasteRecords={data.wasteRecords}
        onViewWaste={openWaste}
        onViewWasteIssues={showIssues ? openWasteIssues : undefined}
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
        {...reviewerFieldHandlers}
        />
      )
    }

    return (
      <SubmissionMusterRollsPanel
        isFreshDraft={isFresh}
        musterRolls={data.musterRolls}
        onViewMusterRoll={openMusterRoll}
        onViewMusterRollIssues={showIssues ? openMusterRollIssues : undefined}
      />
    )
  }

  function renderMedicalContent() {
    if (activeSectionId !== MEDICAL_SECTION_ID) {
      return null
    }

    const renderMedicalEmptyState = (
      title: string,
      description: string,
      onCreate: () => void,
    ) => (
      <div className="rounded-xl border border-dashed bg-muted/10 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          </div>
          {isFresh && !isReviewerMode ? (
            <Button type="button" onClick={onCreate}>
              <PlusIcon />
              Create {title}
            </Button>
          ) : null}
        </div>
      </div>
    )

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold">Medical</h2>
          <p className="text-sm text-muted-foreground">
            Combined view for medical room, doctor, nurse, first aider, and ambulance details.
          </p>
        </div>

        {data.medicalRooms[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("Medical Room", () => {
              setEditingMedicalRoom(data.medicalRooms[0])
              setMedicalRoomDialogOpen(true)
            })}
            <SubmissionMedicalRoomDetailPanel
              isFreshDraft={isFresh}
              medicalRoom={data.medicalRooms[0]}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderMedicalEmptyState(
            "Medical Room",
            "Add the medical room details for this submission.",
            () => setMedicalRoomDialogOpen(true),
          )
        )}

        {data.doctors[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("Doctor", () => {
              setEditingDoctor(data.doctors[0])
              setDoctorDialogOpen(true)
            })}
            <SubmissionDoctorDetailPanel
              isFreshDraft={isFresh}
              doctor={data.doctors[0]}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderMedicalEmptyState(
            "Doctor",
            "Add the doctor details for this submission.",
            () => setDoctorDialogOpen(true),
          )
        )}

        {data.nurses[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("Nurse", () => {
              setEditingNurse(data.nurses[0])
              setNurseDialogOpen(true)
            })}
            <SubmissionNurseDetailPanel
              isFreshDraft={isFresh}
              nurse={data.nurses[0]}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderMedicalEmptyState(
            "Nurse",
            "Add the nurse details for this submission.",
            () => setNurseDialogOpen(true),
          )
        )}

        {data.firstAiders[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("First Aider", () => {
              setEditingFirstAider(data.firstAiders[0])
              setFirstAiderDialogOpen(true)
            })}
            <SubmissionFirstAiderDetailPanel
              isFreshDraft={isFresh}
              firstAider={data.firstAiders[0]}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderMedicalEmptyState(
            "First Aider",
            "Add the first aider details for this submission.",
            () => setFirstAiderDialogOpen(true),
          )
        )}

        {data.ambulances[0] ? (
          <div className="space-y-3">
            {renderDraftEditButton("Ambulance", () => {
              setEditingAmbulance(data.ambulances[0])
              setAmbulanceDialogOpen(true)
            })}
            <SubmissionAmbulanceDetailPanel
              isFreshDraft={isFresh}
              ambulance={data.ambulances[0]}
              submissionNo={submissionNo}
              focusIssues={focusIssues}
              onViewIssue={onViewIssue}
            {...reviewerFieldHandlers}
            />
          </div>
        ) : (
          renderMedicalEmptyState(
            "Ambulance",
            "Add the ambulance details for this submission.",
            () => setAmbulanceDialogOpen(true),
          )
        )}
      </div>
    )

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
          {...reviewerFieldHandlers}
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
          onEditRoom={isFresh && !isReviewerMode ? openEditRoom : undefined}
          onViewRoom={openRoom}
          onViewRoomIssues={showIssues ? openRoomIssues : undefined}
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
            showIssues={showIssues}
            {...reviewerFieldHandlers}
            onBack={() => {
              setSelectedBlockId(null)
              setFocusIssues(false)
            }}
            onViewIssue={onViewIssue}
            onViewRooms={
              isFresh && !isReviewerMode && !isFreshDraftSectionEnabled(ROOMS_SECTION_ID)
                ? undefined
                : openRoomsForBlock
            }
          />
        )
      }

      return (
        <SubmissionBlocksPanel
          blocks={data.blocks}
          isFreshDraft={isFresh && !isReviewerMode}
          onEditBlock={isFresh && !isReviewerMode ? openEditBlock : undefined}
          onViewBlock={openBlock}
          onViewBlockIssues={showIssues ? openBlockIssues : undefined}
          showIssues={showIssues}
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

      <section className="min-w-0 rounded-xl border bg-card p-5 shadow-sm" key={issueRevision}>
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
        onOpenChange={(open) => {
          setBlockDialogOpen(open)
          if (!open) setEditingBlock(null)
        }}
        initialValues={
          editingBlock
            ? {
                name: editingBlock.name,
                code: editingBlock.code,
                rooms: editingBlock.roomCount,
                capacity: editingBlock.capacity,
                status: editingBlock.status,
                area: parseAreaLabel(editingBlock.areaLabel),
                photos: editingBlock.images.map((image) => image.url),
                remarks: editingBlock.remarks,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
            name: values.name,
            code: values.code,
            roomCount: values.rooms,
            capacity: values.capacity,
            status: values.status,
            areaLabel: formatAreaLabel(values.area),
            remarks: values.remarks,
            images: values.photos.map((url, index) => ({
              id: `${values.code || "block"}-photo-${index + 1}`,
              url,
              caption: values.name,
            })),
          }
          if (editingBlock) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              BLOCKS_SECTION_ID,
              editingBlock.id,
              nextRecord,
            )
          } else {
            createFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              BLOCKS_SECTION_ID,
              {
                ...nextRecord,
                occupancy: 0,
                occupancyPercent: 0,
                issueCount: 0,
                compliancePercent: 0,
              },
            )
          }
          setBlockDialogOpen(false)
          setEditingBlock(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionBoardFormDialog
        open={boardDialogOpen}
        onOpenChange={(open) => {
          setBoardDialogOpen(open)
          if (!open) setEditingBoard(null)
        }}
        initialValues={
          editingBoard
            ? {
                name: editingBoard.name,
                type: editingBoard.type,
                status: editingBoard.status,
                images: editingBoard.images.map((image) => image.url),
                remark: editingBoard.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingBoard) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              BOARDS_SECTION_ID,
              editingBoard.id,
              nextRecord,
            )
          } else {
            createFreshBoardRecord(data.submission.submissionNo, nextRecord)
          }
          setBoardDialogOpen(false)
          setEditingBoard(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionRoomFormDialog
        open={roomDialogOpen}
        onOpenChange={(open) => {
          setRoomDialogOpen(open)
          if (!open) setEditingRoom(null)
        }}
        blocks={data.blocks.map((block) => ({
          id: block.id,
          name: block.name,
        }))}
        initialValues={
          editingRoom
            ? {
                blockId: editingRoom.blockId,
                code: editingRoom.code,
                name: editingRoom.roomNo,
                wallType: editingRoom.wallType,
                status: editingRoom.status,
                area: parseAreaLabel(editingRoom.roomSizeSubmitted),
              }
            : null
        }
        onSubmit={(values) => {
          const block = data.blocks.find((entry) => entry.id === values.blockId)
          const nextRecord = {
            blockId: values.blockId,
            blockName: block?.name ?? "",
            roomNo: values.name?.trim() || values.code,
            code: values.code,
            roomSizeSubmitted: formatAreaLabel(values.area),
            wallType: values.wallType,
            status: values.status,
          }
          if (editingRoom) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              ROOMS_SECTION_ID,
              editingRoom.id,
              nextRecord,
            )
          } else {
            createFreshRoomRecord(data.submission.submissionNo, {
              ...nextRecord,
              capacity: 0,
              occupancy: 0,
              issueCount: 0,
              reviewStatus: "under_review",
              images: [],
              remarks: undefined,
            })
          }
          setRoomsBlockId(values.blockId)
          setRoomDialogOpen(false)
          setEditingRoom(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionToiletFormDialog
        open={toiletDialogOpen}
        onOpenChange={(open) => {
          setToiletDialogOpen(open)
          if (!open) setEditingToilet(null)
        }}
        initialValues={
          editingToilet
            ? {
                code: editingToilet.code,
                type: editingToilet.type,
                area: parseAreaLabel(editingToilet.areaLabel),
                status: editingToilet.status,
                images: editingToilet.images.map((image) => image.url),
                remark: editingToilet.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingToilet) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              TOILETS_SECTION_ID,
              editingToilet.id,
              nextRecord,
            )
          } else {
            createFreshToiletRecord(data.submission.submissionNo, nextRecord)
          }
          setToiletDialogOpen(false)
          setEditingToilet(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionBathroomFormDialog
        open={bathroomDialogOpen}
        onOpenChange={(open) => {
          setBathroomDialogOpen(open)
          if (!open) setEditingBathroom(null)
        }}
        initialValues={
          editingBathroom
            ? {
                code: editingBathroom.code,
                type: editingBathroom.type,
                area: parseAreaLabel(editingBathroom.areaLabel),
                status: editingBathroom.status,
                images: editingBathroom.images.map((image) => image.url),
                remark: editingBathroom.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingBathroom) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              BATHROOMS_SECTION_ID,
              editingBathroom.id,
              nextRecord,
            )
          } else {
            createFreshBathroomRecord(data.submission.submissionNo, nextRecord)
          }
          setBathroomDialogOpen(false)
          setEditingBathroom(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionWashingAreaFormDialog
        open={washingDialogOpen}
        onOpenChange={(open) => {
          setWashingDialogOpen(open)
          if (!open) setEditingWashingArea(null)
        }}
        initialValues={
          editingWashingArea
            ? {
                code: editingWashingArea.code,
                type: editingWashingArea.type,
                area: parseAreaLabel(editingWashingArea.areaLabel),
                status: editingWashingArea.status,
                images: editingWashingArea.images.map((image) => image.url),
                remark: editingWashingArea.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingWashingArea) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              WASHING_SECTION_ID,
              editingWashingArea.id,
              nextRecord,
            )
          } else {
            createFreshWashingAreaRecord(data.submission.submissionNo, nextRecord)
          }
          setWashingDialogOpen(false)
          setEditingWashingArea(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionCookingFormDialog
        open={cookingDialogOpen}
        onOpenChange={(open) => {
          setCookingDialogOpen(open)
          if (!open) setEditingCookingArea(null)
        }}
        initialValues={
          editingCookingArea
            ? {
                code: editingCookingArea.code,
                type: editingCookingArea.type,
                area: parseAreaLabel(editingCookingArea.areaLabel),
                status: editingCookingArea.status,
                images: editingCookingArea.images.map((image) => image.url),
                remark: editingCookingArea.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingCookingArea) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              COOKING_SECTION_ID,
              editingCookingArea.id,
              nextRecord,
            )
          } else {
            createFreshCookingRecord(data.submission.submissionNo, nextRecord)
          }
          setCookingDialogOpen(false)
          setEditingCookingArea(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionDiningFormDialog
        open={diningDialogOpen}
        onOpenChange={(open) => {
          setDiningDialogOpen(open)
          if (!open) setEditingDiningArea(null)
        }}
        initialValues={
          editingDiningArea
            ? {
                code: editingDiningArea.code,
                type: editingDiningArea.type,
                area: parseAreaLabel(editingDiningArea.areaLabel),
                capacity: editingDiningArea.capacity,
                status: editingDiningArea.status,
                images: editingDiningArea.images.map((image) => image.url),
                remark: editingDiningArea.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingDiningArea) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              DINING_SECTION_ID,
              editingDiningArea.id,
              nextRecord,
            )
          } else {
            createFreshDiningAreaRecord(data.submission.submissionNo, nextRecord)
          }
          setDiningDialogOpen(false)
          setEditingDiningArea(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionFirePointFormDialog
        open={firePointDialogOpen}
        onOpenChange={(open) => {
          setFirePointDialogOpen(open)
          if (!open) setEditingFirePoint(null)
        }}
        initialValues={
          editingFirePoint
            ? {
                code: editingFirePoint.code,
                status: editingFirePoint.status,
                images: editingFirePoint.images.map((image) => image.url),
                remark: editingFirePoint.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
            code: values.code,
            status: values.status,
            issueCount: 0,
            remark: values.remark,
            images: values.images.map((url, index) => ({
              id: `${values.code || "fire"}-photo-${index + 1}`,
              url,
              alt: `${values.code} photo ${index + 1}`,
            })),
          }
          if (editingFirePoint) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              FIRE_POINTS_SECTION_ID,
              editingFirePoint.id,
              nextRecord,
            )
          } else {
            createFreshFirePointRecord(data.submission.submissionNo, nextRecord)
          }
          setFirePointDialogOpen(false)
          setEditingFirePoint(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionAssemblyPointFormDialog
        open={assemblyPointDialogOpen}
        onOpenChange={(open) => {
          setAssemblyPointDialogOpen(open)
          if (!open) setEditingAssemblyPoint(null)
        }}
        initialValues={
          editingAssemblyPoint
            ? {
                code: editingAssemblyPoint.code,
                capacity: editingAssemblyPoint.capacity,
                ...parseLocationLabel(editingAssemblyPoint.locationLabel),
                status: editingAssemblyPoint.status,
                images: editingAssemblyPoint.images.map((image) => image.url),
                remark: editingAssemblyPoint.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingAssemblyPoint) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              ASSEMBLY_POINTS_SECTION_ID,
              editingAssemblyPoint.id,
              nextRecord,
            )
          } else {
            createFreshAssemblyPointRecord(data.submission.submissionNo, nextRecord)
          }
          setAssemblyPointDialogOpen(false)
          setEditingAssemblyPoint(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionAlertSystemFormDialog
        open={alertSystemDialogOpen}
        onOpenChange={(open) => {
          setAlertSystemDialogOpen(open)
          if (!open) setEditingAlertSystem(null)
        }}
        initialValues={
          editingAlertSystem
            ? {
                code: editingAlertSystem.code,
                type: editingAlertSystem.type,
                status: editingAlertSystem.status,
                images: editingAlertSystem.images.map((image) => image.url),
                remark: editingAlertSystem.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingAlertSystem) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              ALERT_SYSTEM_SECTION_ID,
              editingAlertSystem.id,
              nextRecord,
            )
          } else {
            createFreshAlertSystemRecord(data.submission.submissionNo, nextRecord)
          }
          setAlertSystemDialogOpen(false)
          setEditingAlertSystem(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionFencingFormDialog
        open={fencingDialogOpen}
        onOpenChange={(open) => {
          setFencingDialogOpen(open)
          if (!open) setEditingFencing(null)
        }}
        initialValues={
          editingFencing
            ? {
                code: editingFencing.code,
                type: editingFencing.type,
                lengthMeters: editingFencing.lengthMeters,
                status: editingFencing.status,
                images: editingFencing.images.map((image) => image.url),
                remark: editingFencing.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingFencing) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              FENCING_SECTION_ID,
              editingFencing.id,
              nextRecord,
            )
          } else {
            createFreshFencingRecord(data.submission.submissionNo, nextRecord)
          }
          setFencingDialogOpen(false)
          setEditingFencing(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionROPlantFormDialog
        open={roPlantDialogOpen}
        onOpenChange={(open) => {
          setRoPlantDialogOpen(open)
          if (!open) setEditingROPlant(null)
        }}
        initialValues={
          editingROPlant
            ? {
                code: editingROPlant.code,
                area: parseAreaLabel(editingROPlant.areaLabel),
                capacityKL: editingROPlant.capacityKL,
                rejectWaterKL: editingROPlant.rejectWaterKL,
                status: editingROPlant.status,
                images: editingROPlant.images.map((image) => image.url),
                remark: editingROPlant.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingROPlant) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              RO_PLANT_SECTION_ID,
              editingROPlant.id,
              nextRecord,
            )
          } else {
            createFreshROPlantRecord(data.submission.submissionNo, nextRecord)
          }
          setRoPlantDialogOpen(false)
          setEditingROPlant(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionSTPFormDialog
        open={stpDialogOpen}
        onOpenChange={(open) => {
          setStpDialogOpen(open)
          if (!open) setEditingSTP(null)
        }}
        initialValues={
          editingSTP
            ? {
                code: editingSTP.code,
                area: parseAreaLabel(editingSTP.areaLabel),
                capacityKL: editingSTP.capacityKL,
                status: editingSTP.status,
                images: editingSTP.images.map((image) => image.url),
                remark: editingSTP.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingSTP) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              STP_SECTION_ID,
              editingSTP.id,
              nextRecord,
            )
          } else {
            createFreshSTPRecord(data.submission.submissionNo, nextRecord)
          }
          setStpDialogOpen(false)
          setEditingSTP(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionOWCFormDialog
        open={owcDialogOpen}
        onOpenChange={(open) => {
          setOwcDialogOpen(open)
          if (!open) setEditingOWC(null)
        }}
        initialValues={
          editingOWC
            ? {
                code: editingOWC.code,
                capacityKG: editingOWC.capacityKG,
                status: editingOWC.status,
                images: editingOWC.images.map((image) => image.url),
                remark: editingOWC.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingOWC) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              OWC_SECTION_ID,
              editingOWC.id,
              nextRecord,
            )
          } else {
            createFreshOWCRecord(data.submission.submissionNo, nextRecord)
          }
          setOwcDialogOpen(false)
          setEditingOWC(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionGeneratorRoomFormDialog
        open={generatorRoomDialogOpen}
        onOpenChange={(open) => {
          setGeneratorRoomDialogOpen(open)
          if (!open) setEditingGeneratorRoom(null)
        }}
        initialValues={
          editingGeneratorRoom
            ? {
                code: editingGeneratorRoom.code,
                area: parseAreaLabel(editingGeneratorRoom.areaLabel),
                status: editingGeneratorRoom.status,
                images: editingGeneratorRoom.images.map((image) => image.url),
                remark: editingGeneratorRoom.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingGeneratorRoom) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              GENERATOR_SECTION_ID,
              editingGeneratorRoom.id,
              nextRecord,
            )
          } else {
            createFreshGeneratorRoomRecord(data.submission.submissionNo, nextRecord)
          }
          setGeneratorRoomDialogOpen(false)
          setEditingGeneratorRoom(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionMedicalRoomFormDialog
        open={medicalRoomDialogOpen}
        onOpenChange={(open) => {
          setMedicalRoomDialogOpen(open)
          if (!open) setEditingMedicalRoom(null)
        }}
        initialValues={
          editingMedicalRoom
            ? {
                code: editingMedicalRoom.code,
                area: parseAreaLabel(editingMedicalRoom.areaLabel),
                status: editingMedicalRoom.status,
                images: editingMedicalRoom.images.map((image) => image.url),
                remark: editingMedicalRoom.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingMedicalRoom) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              MEDICAL_ROOM_SECTION_ID,
              editingMedicalRoom.id,
              nextRecord,
            )
          } else {
            createFreshMedicalRoomRecord(data.submission.submissionNo, nextRecord)
          }
          setMedicalRoomDialogOpen(false)
          setEditingMedicalRoom(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionDoctorFormDialog
        open={doctorDialogOpen}
        onOpenChange={(open) => {
          setDoctorDialogOpen(open)
          if (!open) setEditingDoctor(null)
        }}
        initialValues={
          editingDoctor
            ? {
                name: editingDoctor.name,
                mobileNumber: editingDoctor.mobileNumber,
                qualification: editingDoctor.qualification,
                specialization: editingDoctor.specialization,
                registrationNumber: editingDoctor.registrationNumber,
                visitSchedule: editingDoctor.visitSchedule,
                status: editingDoctor.status,
                images: editingDoctor.images.map((image) => image.url),
                remark: editingDoctor.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingDoctor) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              MEDICAL_DOCTOR_SECTION_ID,
              editingDoctor.id,
              nextRecord,
            )
          } else {
            createFreshDoctorRecord(data.submission.submissionNo, nextRecord)
          }
          setDoctorDialogOpen(false)
          setEditingDoctor(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionNurseFormDialog
        open={nurseDialogOpen}
        onOpenChange={(open) => {
          setNurseDialogOpen(open)
          if (!open) setEditingNurse(null)
        }}
        initialValues={
          editingNurse
            ? {
                name: editingNurse.name,
                mobileNumber: editingNurse.mobileNumber,
                qualification: editingNurse.qualification,
                registrationNumber: editingNurse.registrationNumber,
                visitSchedule: editingNurse.visitSchedule,
                status: editingNurse.status,
                images: editingNurse.images.map((image) => image.url),
                remark: editingNurse.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingNurse) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              MEDICAL_NURSE_SECTION_ID,
              editingNurse.id,
              nextRecord,
            )
          } else {
            createFreshNurseRecord(data.submission.submissionNo, nextRecord)
          }
          setNurseDialogOpen(false)
          setEditingNurse(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionFirstAiderFormDialog
        open={firstAiderDialogOpen}
        onOpenChange={(open) => {
          setFirstAiderDialogOpen(open)
          if (!open) setEditingFirstAider(null)
        }}
        initialValues={
          editingFirstAider
            ? {
                name: editingFirstAider.name,
                mobileNumber: editingFirstAider.mobileNumber,
                qualification: editingFirstAider.qualification,
                certificationNumber: editingFirstAider.certificationNumber,
                certificationExpiryLabel: editingFirstAider.certificationExpiryLabel,
                status: editingFirstAider.status,
                images: editingFirstAider.images.map((image) => image.url),
                remark: editingFirstAider.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingFirstAider) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              MEDICAL_FIRST_AIDER_SECTION_ID,
              editingFirstAider.id,
              nextRecord,
            )
          } else {
            createFreshFirstAiderRecord(data.submission.submissionNo, nextRecord)
          }
          setFirstAiderDialogOpen(false)
          setEditingFirstAider(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionAmbulanceFormDialog
        open={ambulanceDialogOpen}
        onOpenChange={(open) => {
          setAmbulanceDialogOpen(open)
          if (!open) setEditingAmbulance(null)
        }}
        initialValues={
          editingAmbulance
            ? {
                code: editingAmbulance.code,
                vehicleNumber: editingAmbulance.vehicleNumber,
                driverName: editingAmbulance.driverName,
                driverMobile: editingAmbulance.driverMobile,
                status: editingAmbulance.status,
                images: editingAmbulance.images.map((image) => image.url),
                remark: editingAmbulance.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingAmbulance) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              MEDICAL_AMBULANCE_SECTION_ID,
              editingAmbulance.id,
              nextRecord,
            )
          } else {
            createFreshAmbulanceRecord(data.submission.submissionNo, nextRecord)
          }
          setAmbulanceDialogOpen(false)
          setEditingAmbulance(null)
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
        onOpenChange={(open) => {
          setCrecheDialogOpen(open)
          if (!open) setEditingCreche(null)
        }}
        initialValues={
          editingCreche
            ? {
                code: editingCreche.code,
                area: parseAreaLabel(editingCreche.areaLabel),
                status: editingCreche.status,
                images: editingCreche.images.map((image) => image.url),
                remark: editingCreche.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingCreche) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              CRECHE_SECTION_ID,
              editingCreche.id,
              nextRecord,
            )
          } else {
            createFreshCrecheRecord(data.submission.submissionNo, nextRecord)
          }
          setCrecheDialogOpen(false)
          setEditingCreche(null)
          setFreshRevision((revision) => revision + 1)
        }}
      />
      <SubmissionPestControlFormDialog
        open={pestControlDialogOpen}
        onOpenChange={(open) => {
          setPestControlDialogOpen(open)
          if (!open) setEditingPestControl(null)
        }}
        initialValues={
          editingPestControl
            ? {
                code: editingPestControl.code,
                type: editingPestControl.type,
                scheduledDateLabel: editingPestControl.scheduledDateLabel,
                conductedDateLabel: editingPestControl.conductedDateLabel,
                conductedBy: editingPestControl.conductedBy,
                status: editingPestControl.status,
                images: editingPestControl.images.map((image) => image.url),
                remark: editingPestControl.remark,
              }
            : null
        }
        onSubmit={(values) => {
          const nextRecord = {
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
          }
          if (editingPestControl) {
            updateFreshSubmissionSectionRecord(
              data.submission.submissionNo,
              PEST_CONTROL_SECTION_ID,
              editingPestControl.id,
              nextRecord,
            )
          } else {
            createFreshPestControlRecord(data.submission.submissionNo, nextRecord)
          }
          setPestControlDialogOpen(false)
          setEditingPestControl(null)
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

      {canRaiseFieldIssues(userRole) ? (
        <SubmissionRaiseIssueFormDialog
          open={raiseIssueOpen}
          onOpenChange={(open) => {
            setRaiseIssueOpen(open)
            if (!open) {
              setRaiseIssueContext(null)
            }
          }}
          context={raiseIssueContext}
          campName={data.campName}
          submissionNo={submissionNo}
          submissionVersion={submissionVersion}
          onSubmit={handleSubmitRaiseIssue}
        />
      ) : null}
      {canViewFieldIssues(userRole) ? (
        <SubmissionFieldIssuesDialog
          open={fieldIssuesOpen}
          onOpenChange={setFieldIssuesOpen}
          fieldLabel={fieldIssuesLabel}
          fieldSection={fieldIssuesSection}
          issues={fieldIssuesList}
          onViewIssue={onViewIssue}
        />
      ) : null}
    </div>
  )
}
