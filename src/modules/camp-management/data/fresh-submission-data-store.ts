import { createEmptySubmissionBlock } from "@/modules/camp-management/data/mock-submission-blocks-data"
import { createEmptySubmissionBoard } from "@/modules/camp-management/data/mock-submission-boards-data"
import {
  createEmptySubmissionCooking,
  createEmptySubmissionDiningArea,
} from "@/modules/camp-management/data/mock-submission-food-data"
import { createEmptySubmissionRoom } from "@/modules/camp-management/data/mock-submission-rooms-data"
import {
  createEmptySubmissionAlertSystem,
  createEmptySubmissionAssemblyPoint,
  createEmptySubmissionFencing,
  createEmptySubmissionFirePoint,
} from "@/modules/camp-management/data/mock-submission-safety-data"
import {
  createEmptySubmissionBathroom,
  createEmptySubmissionToilet,
  createEmptySubmissionWashingArea,
} from "@/modules/camp-management/data/mock-submission-sanitation-data"
import {
  createEmptySubmissionGeneratorRoom,
  createEmptySubmissionOWC,
  createEmptySubmissionROPlant,
  createEmptySubmissionSTP,
} from "@/modules/camp-management/data/mock-submission-utilities-data"
import {
  createEmptySubmissionAmbulance,
  createEmptySubmissionDoctor,
  createEmptySubmissionFirstAider,
  createEmptySubmissionMedicalRoom,
  createEmptySubmissionNurse,
} from "@/modules/camp-management/data/mock-submission-medical-data"
import {
  createEmptySubmissionCctvCamera,
  createEmptySubmissionSecurityRoom,
} from "@/modules/camp-management/data/mock-submission-security-data"
import {
  createEmptySubmissionCreche,
  createEmptySubmissionPestControl,
} from "@/modules/camp-management/data/mock-submission-other-facilities-data"
import { createEmptySubmissionWaste } from "@/modules/camp-management/data/mock-submission-waste-data"
import { createEmptySubmissionMusterRoll } from "@/modules/camp-management/data/mock-submission-muster-roll-data"
import type {
  SubmissionCookingRow,
  SubmissionDiningAreaRow,
} from "@/modules/camp-management/types/submission-food"
import type { SubmissionBoardRow } from "@/modules/camp-management/types/submission-boards"
import type { SubmissionBlockRow } from "@/modules/camp-management/types/submission-blocks"
import type { SubmissionRoomAmenities } from "@/modules/camp-management/types/submission-room-amenities"
import type { SubmissionRoomMemberRow } from "@/modules/camp-management/types/submission-room-members"
import type { SubmissionRoomRow } from "@/modules/camp-management/types/submission-rooms"
import type {
  SubmissionAlertSystemRow,
  SubmissionAssemblyPointRow,
  SubmissionFencingRow,
  SubmissionFirePointRow,
} from "@/modules/camp-management/types/submission-safety"
import type {
  SubmissionBathroomRow,
  SubmissionToiletRow,
  SubmissionWashingAreaRow,
} from "@/modules/camp-management/types/submission-sanitation"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"
import type {
  SubmissionGeneratorRoomRow,
  SubmissionOWCRow,
  SubmissionROPlantRow,
  SubmissionSTPRow,
} from "@/modules/camp-management/types/submission-utilities"
import type {
  SubmissionAmbulanceRow,
  SubmissionDoctorRow,
  SubmissionFirstAiderRow,
  SubmissionMedicalRoomRow,
  SubmissionNurseRow,
} from "@/modules/camp-management/types/submission-medical"
import type {
  SubmissionCctvCameraRow,
  SubmissionSecurityRoomRow,
} from "@/modules/camp-management/types/submission-security"
import type {
  SubmissionCrecheRow,
  SubmissionPestControlRow,
} from "@/modules/camp-management/types/submission-other-facilities"
import type { SubmissionWasteRow } from "@/modules/camp-management/types/submission-waste"
import type { SubmissionMusterRollRow } from "@/modules/camp-management/types/submission-muster-roll"

const FRESH_SUBMISSION_DATA_STORE_KEY = "contractor-fresh-submission-data-store"

const CREATE_LABELS: Record<string, string> = {
  "accommodation-blocks": "block",
  "accommodation-rooms": "room",
  boards: "board",
  "sanitation-toilets": "toilet",
  "sanitation-bathrooms": "bathroom",
  "sanitation-washing": "washing area",
  "food-cooking": "cooking area",
  "food-dining": "dining area",
  "safety-fire-points": "fire point",
  "safety-assembly-points": "assembly point",
  "safety-alert-system": "alert system",
  "safety-fencing": "fencing record",
  "utilities-ro-plant": "RO plant",
  "utilities-stp": "STP",
  "utilities-owc": "OWC",
  "utilities-generator": "generator room",
  "medical-room": "medical room",
  "medical-doctor": "doctor",
  "medical-nurse": "nurse",
  "medical-first-aider": "first aider",
  "medical-ambulance": "ambulance",
  "security-cctv": "CCTV camera",
  "security-room": "security room",
  "other-creche": "creche",
  "other-pest-control": "pest control record",
  "waste-waste": "waste record",
  "muster-roll-records": "muster roll",
}

type FreshSubmissionState = {
  blocks: SubmissionBlockRow[]
  rooms: SubmissionDetailsPageViewModel["rooms"]
  roomMembers: Record<string, SubmissionRoomMemberRow[]>
  roomAmenities: Record<string, SubmissionRoomAmenities | null>
  boards: SubmissionDetailsPageViewModel["boards"]
  toilets: SubmissionDetailsPageViewModel["toilets"]
  bathrooms: SubmissionDetailsPageViewModel["bathrooms"]
  washingAreas: SubmissionDetailsPageViewModel["washingAreas"]
  cookingAreas: SubmissionDetailsPageViewModel["cookingAreas"]
  diningAreas: SubmissionDetailsPageViewModel["diningAreas"]
  firePoints: SubmissionDetailsPageViewModel["firePoints"]
  assemblyPoints: SubmissionDetailsPageViewModel["assemblyPoints"]
  alertSystems: SubmissionDetailsPageViewModel["alertSystems"]
  fencings: SubmissionDetailsPageViewModel["fencings"]
  roPlants: SubmissionDetailsPageViewModel["roPlants"]
  stps: SubmissionDetailsPageViewModel["stps"]
  owcs: SubmissionDetailsPageViewModel["owcs"]
  generatorRooms: SubmissionDetailsPageViewModel["generatorRooms"]
  medicalRooms: SubmissionDetailsPageViewModel["medicalRooms"]
  doctors: SubmissionDetailsPageViewModel["doctors"]
  nurses: SubmissionDetailsPageViewModel["nurses"]
  firstAiders: SubmissionDetailsPageViewModel["firstAiders"]
  ambulances: SubmissionDetailsPageViewModel["ambulances"]
  cctvCameras: SubmissionDetailsPageViewModel["cctvCameras"]
  securityRooms: SubmissionDetailsPageViewModel["securityRooms"]
  creches: SubmissionDetailsPageViewModel["creches"]
  pestControls: SubmissionDetailsPageViewModel["pestControls"]
  wasteRecords: SubmissionDetailsPageViewModel["wasteRecords"]
  musterRolls: SubmissionDetailsPageViewModel["musterRolls"]
}

const FRESH_SECTION_KEYS = {
  "accommodation-blocks": "blocks",
  "accommodation-rooms": "rooms",
  boards: "boards",
  "sanitation-toilets": "toilets",
  "sanitation-bathrooms": "bathrooms",
  "sanitation-washing": "washingAreas",
  "food-cooking": "cookingAreas",
  "food-dining": "diningAreas",
  "safety-fire-points": "firePoints",
  "safety-assembly-points": "assemblyPoints",
  "safety-alert-system": "alertSystems",
  "safety-fencing": "fencings",
  "utilities-ro-plant": "roPlants",
  "utilities-stp": "stps",
  "utilities-owc": "owcs",
  "utilities-generator": "generatorRooms",
  "medical-room": "medicalRooms",
  "medical-doctor": "doctors",
  "medical-nurse": "nurses",
  "medical-first-aider": "firstAiders",
  "medical-ambulance": "ambulances",
  "security-cctv": "cctvCameras",
  "security-room": "securityRooms",
  "other-creche": "creches",
  "other-pest-control": "pestControls",
  "waste-waste": "wasteRecords",
  "muster-roll-records": "musterRolls",
} as const

type FreshSectionId = keyof typeof FRESH_SECTION_KEYS
type FreshSubmissionStateKey = (typeof FRESH_SECTION_KEYS)[FreshSectionId]

const IMPLEMENTED_FRESH_DRAFT_SECTIONS = new Set<FreshSectionId>([
  "accommodation-blocks",
  "accommodation-rooms",
  "boards",
  "sanitation-toilets",
  "sanitation-bathrooms",
  "sanitation-washing",
  "food-cooking",
  "food-dining",
  "safety-fire-points",
  "safety-assembly-points",
  "safety-alert-system",
  "safety-fencing",
  "utilities-ro-plant",
  "utilities-stp",
  "utilities-owc",
  "utilities-generator",
  "medical-room",
  "medical-doctor",
  "medical-nurse",
  "medical-first-aider",
  "medical-ambulance",
  "security-cctv",
  "security-room",
  "other-creche",
  "other-pest-control",
  "waste-waste",
  "muster-roll-records",
])

const freshSubmissionStateByNo = new Map<string, FreshSubmissionState>()
let didHydrateFreshSubmissionState = false

function createEmptyFreshSubmissionState(): FreshSubmissionState {
  return {
    blocks: [],
    rooms: [],
    roomMembers: {},
    roomAmenities: {},
    boards: [],
    toilets: [],
    bathrooms: [],
    washingAreas: [],
    cookingAreas: [],
    diningAreas: [],
    firePoints: [],
    assemblyPoints: [],
    alertSystems: [],
    fencings: [],
    roPlants: [],
    stps: [],
    owcs: [],
    generatorRooms: [],
    medicalRooms: [],
    doctors: [],
    nurses: [],
    firstAiders: [],
    ambulances: [],
    cctvCameras: [],
    securityRooms: [],
    creches: [],
    pestControls: [],
    wasteRecords: [],
    musterRolls: [],
  }
}

function isFreshSectionId(sectionId: string): sectionId is FreshSectionId {
  return Object.hasOwn(FRESH_SECTION_KEYS, sectionId)
}

function getFreshSubmissionStateKey(
  sectionId: string,
): FreshSubmissionStateKey | undefined {
  if (!isFreshSectionId(sectionId)) {
    return undefined
  }

  return FRESH_SECTION_KEYS[sectionId]
}

function readFreshSubmissionDataStore() {
  if (typeof window === "undefined") {
    return undefined
  }

  const raw = window.sessionStorage.getItem(FRESH_SUBMISSION_DATA_STORE_KEY)
  if (!raw) {
    return undefined
  }

  try {
    const parsed = JSON.parse(raw) as Record<string, FreshSubmissionState>
    if (!parsed || typeof parsed !== "object") {
      return undefined
    }
    return parsed
  } catch {
    return undefined
  }
}

function persistFreshSubmissionDataStore() {
  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.setItem(
    FRESH_SUBMISSION_DATA_STORE_KEY,
    JSON.stringify(Object.fromEntries(freshSubmissionStateByNo.entries())),
  )
}

function ensureFreshSubmissionStateHydrated() {
  if (didHydrateFreshSubmissionState) {
    return
  }

  didHydrateFreshSubmissionState = true
  const storedState = readFreshSubmissionDataStore()
  if (!storedState) {
    return
  }

  for (const [submissionNo, state] of Object.entries(storedState)) {
    freshSubmissionStateByNo.set(submissionNo, {
      blocks: Array.isArray(state?.blocks) ? state.blocks : [],
      rooms: Array.isArray(state?.rooms) ? state.rooms : [],
      roomMembers:
        state?.roomMembers && typeof state.roomMembers === "object"
          ? state.roomMembers
          : {},
      roomAmenities:
        state?.roomAmenities && typeof state.roomAmenities === "object"
          ? state.roomAmenities
          : {},
      boards: Array.isArray(state?.boards) ? state.boards : [],
      toilets: Array.isArray(state?.toilets) ? state.toilets : [],
      bathrooms: Array.isArray(state?.bathrooms) ? state.bathrooms : [],
      washingAreas: Array.isArray(state?.washingAreas) ? state.washingAreas : [],
      cookingAreas: Array.isArray(state?.cookingAreas) ? state.cookingAreas : [],
      diningAreas: Array.isArray(state?.diningAreas) ? state.diningAreas : [],
      firePoints: Array.isArray(state?.firePoints) ? state.firePoints : [],
      assemblyPoints: Array.isArray(state?.assemblyPoints)
        ? state.assemblyPoints
        : [],
      alertSystems: Array.isArray(state?.alertSystems) ? state.alertSystems : [],
      fencings: Array.isArray(state?.fencings) ? state.fencings : [],
      roPlants: Array.isArray(state?.roPlants) ? state.roPlants : [],
      stps: Array.isArray(state?.stps) ? state.stps : [],
      owcs: Array.isArray(state?.owcs) ? state.owcs : [],
      generatorRooms: Array.isArray(state?.generatorRooms)
        ? state.generatorRooms
        : [],
      medicalRooms: Array.isArray(state?.medicalRooms) ? state.medicalRooms : [],
      doctors: Array.isArray(state?.doctors) ? state.doctors : [],
      nurses: Array.isArray(state?.nurses) ? state.nurses : [],
      firstAiders: Array.isArray(state?.firstAiders) ? state.firstAiders : [],
      ambulances: Array.isArray(state?.ambulances) ? state.ambulances : [],
      cctvCameras: Array.isArray(state?.cctvCameras) ? state.cctvCameras : [],
      securityRooms: Array.isArray(state?.securityRooms) ? state.securityRooms : [],
      creches: Array.isArray(state?.creches) ? state.creches : [],
      pestControls: Array.isArray(state?.pestControls) ? state.pestControls : [],
      wasteRecords: Array.isArray(state?.wasteRecords) ? state.wasteRecords : [],
      musterRolls: Array.isArray(state?.musterRolls) ? state.musterRolls : [],
    })
  }
}

function getFreshSubmissionState(submissionNo: string) {
  ensureFreshSubmissionStateHydrated()
  return freshSubmissionStateByNo.get(submissionNo)
}

function getOrCreateFreshSubmissionState(submissionNo: string): FreshSubmissionState {
  const existing = getFreshSubmissionState(submissionNo)
  if (existing) {
    return existing
  }

  const created = createEmptyFreshSubmissionState()
  freshSubmissionStateByNo.set(submissionNo, created)
  persistFreshSubmissionDataStore()

  return created
}

export function seedFreshSubmissionBlocks(submissionNo: string) {
  getOrCreateFreshSubmissionState(submissionNo)
}

export function getFreshSubmissionSectionItems<T>(
  submissionNo: string,
  sectionId: string,
): T[] {
  const key = getFreshSubmissionStateKey(sectionId)
  if (!key || !isFreshDraftSectionEnabled(sectionId)) {
    return []
  }

  const state = getFreshSubmissionState(submissionNo)
  return (state?.[key] ?? getOrCreateFreshSubmissionState(submissionNo)[key]) as T[]
}

export function getFreshSubmissionCreateLabel(sectionId: string) {
  return CREATE_LABELS[sectionId] ?? "record"
}

export function canCreateFreshSubmissionSection(sectionId: string) {
  return isFreshDraftSectionEnabled(sectionId)
}

export function isFreshDraftSectionEnabled(sectionId: string) {
  return isFreshSectionId(sectionId) && IMPLEMENTED_FRESH_DRAFT_SECTIONS.has(sectionId)
}

export function createFreshSubmissionSectionRecord(
  submissionNo: string,
  sectionId: string,
  blockOverrides?: Partial<SubmissionBlockRow>,
) {
  if (!isFreshDraftSectionEnabled(sectionId) || sectionId !== "accommodation-blocks") {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextBlock = {
    ...createEmptySubmissionBlock(state.blocks.length + 1),
    ...blockOverrides,
  }
  state.blocks = [...state.blocks, nextBlock]
  persistFreshSubmissionDataStore()
}

export function updateFreshSubmissionSectionRecord(
  submissionNo: string,
  sectionId: string,
  recordId: string,
  overrides: Record<string, unknown>,
) {
  const key = getFreshSubmissionStateKey(sectionId)
  if (!key || !isFreshDraftSectionEnabled(sectionId)) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const items = state[key] as unknown as Array<Record<string, unknown>>
  const nextItems = items.map((item) =>
    item.id === recordId ? { ...item, ...overrides } : item,
  )
  ;(state as Record<string, unknown>)[key] = nextItems
  persistFreshSubmissionDataStore()
}

export function createFreshRoomRecord(
  submissionNo: string,
  roomOverrides: Partial<SubmissionRoomRow>,
) {
  if (!isFreshDraftSectionEnabled("accommodation-rooms")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextRoom = {
    ...createEmptySubmissionRoom(state.rooms.length + 1),
    ...roomOverrides,
  }
  state.rooms = [...state.rooms, nextRoom]
  persistFreshSubmissionDataStore()
}

export function getFreshSubmissionRoomMembers(
  submissionNo: string,
  roomId: string,
) {
  const state = getFreshSubmissionState(submissionNo)
  return state?.roomMembers[roomId] ?? []
}

export function createFreshRoomMemberRecord(
  submissionNo: string,
  roomId: string,
  member: SubmissionRoomMemberRow,
) {
  const state = getOrCreateFreshSubmissionState(submissionNo)
  const existing = state.roomMembers[roomId] ?? []
  state.roomMembers = {
    ...state.roomMembers,
    [roomId]: [...existing, member],
  }
  persistFreshSubmissionDataStore()
}

export function getFreshSubmissionRoomAmenities(
  submissionNo: string,
  roomId: string,
) {
  const state = getFreshSubmissionState(submissionNo)
  return state?.roomAmenities[roomId] ?? null
}

export function saveFreshSubmissionRoomAmenities(
  submissionNo: string,
  roomId: string,
  amenities: SubmissionRoomAmenities,
) {
  const state = getOrCreateFreshSubmissionState(submissionNo)
  state.roomAmenities = {
    ...state.roomAmenities,
    [roomId]: amenities,
  }
  persistFreshSubmissionDataStore()
}

export function createFreshBoardRecord(
  submissionNo: string,
  boardOverrides: Partial<SubmissionBoardRow>,
) {
  if (!isFreshDraftSectionEnabled("boards")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextBoard = {
    ...createEmptySubmissionBoard(state.boards.length + 1),
    ...boardOverrides,
  }
  state.boards = [...state.boards, nextBoard]
  persistFreshSubmissionDataStore()
}

export function createFreshToiletRecord(
  submissionNo: string,
  toiletOverrides: Partial<SubmissionToiletRow>,
) {
  if (!isFreshDraftSectionEnabled("sanitation-toilets")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextToilet = {
    ...createEmptySubmissionToilet(state.toilets.length + 1),
    ...toiletOverrides,
  }
  state.toilets = [...state.toilets, nextToilet]
  persistFreshSubmissionDataStore()
}

export function createFreshBathroomRecord(
  submissionNo: string,
  bathroomOverrides: Partial<SubmissionBathroomRow>,
) {
  if (!isFreshDraftSectionEnabled("sanitation-bathrooms")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextBathroom = {
    ...createEmptySubmissionBathroom(state.bathrooms.length + 1),
    ...bathroomOverrides,
  }
  state.bathrooms = [...state.bathrooms, nextBathroom]
  persistFreshSubmissionDataStore()
}

export function createFreshWashingAreaRecord(
  submissionNo: string,
  washingOverrides: Partial<SubmissionWashingAreaRow>,
) {
  if (!isFreshDraftSectionEnabled("sanitation-washing")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextWashingArea = {
    ...createEmptySubmissionWashingArea(state.washingAreas.length + 1),
    ...washingOverrides,
  }
  state.washingAreas = [...state.washingAreas, nextWashingArea]
  persistFreshSubmissionDataStore()
}

export function createFreshCookingRecord(
  submissionNo: string,
  cookingOverrides: Partial<SubmissionCookingRow>,
) {
  if (!isFreshDraftSectionEnabled("food-cooking")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextCooking = {
    ...createEmptySubmissionCooking(state.cookingAreas.length + 1),
    ...cookingOverrides,
  }
  state.cookingAreas = [...state.cookingAreas, nextCooking]
  persistFreshSubmissionDataStore()
}

export function createFreshDiningAreaRecord(
  submissionNo: string,
  diningOverrides: Partial<SubmissionDiningAreaRow>,
) {
  if (!isFreshDraftSectionEnabled("food-dining")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextDining = {
    ...createEmptySubmissionDiningArea(state.diningAreas.length + 1),
    ...diningOverrides,
  }
  state.diningAreas = [...state.diningAreas, nextDining]
  persistFreshSubmissionDataStore()
}

export function createFreshFirePointRecord(
  submissionNo: string,
  firePointOverrides: Partial<SubmissionFirePointRow>,
) {
  if (!isFreshDraftSectionEnabled("safety-fire-points")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextFirePoint = {
    ...createEmptySubmissionFirePoint(state.firePoints.length + 1),
    ...firePointOverrides,
  }
  state.firePoints = [...state.firePoints, nextFirePoint]
  persistFreshSubmissionDataStore()
}

export function createFreshAssemblyPointRecord(
  submissionNo: string,
  assemblyPointOverrides: Partial<SubmissionAssemblyPointRow>,
) {
  if (!isFreshDraftSectionEnabled("safety-assembly-points")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextAssemblyPoint = {
    ...createEmptySubmissionAssemblyPoint(state.assemblyPoints.length + 1),
    ...assemblyPointOverrides,
  }
  state.assemblyPoints = [...state.assemblyPoints, nextAssemblyPoint]
  persistFreshSubmissionDataStore()
}

export function createFreshAlertSystemRecord(
  submissionNo: string,
  alertOverrides: Partial<SubmissionAlertSystemRow>,
) {
  if (!isFreshDraftSectionEnabled("safety-alert-system")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextAlertSystem = {
    ...createEmptySubmissionAlertSystem(state.alertSystems.length + 1),
    ...alertOverrides,
  }
  state.alertSystems = [...state.alertSystems, nextAlertSystem]
  persistFreshSubmissionDataStore()
}

export function createFreshFencingRecord(
  submissionNo: string,
  fencingOverrides: Partial<SubmissionFencingRow>,
) {
  if (!isFreshDraftSectionEnabled("safety-fencing")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextFencing = {
    ...createEmptySubmissionFencing(state.fencings.length + 1),
    ...fencingOverrides,
  }
  state.fencings = [...state.fencings, nextFencing]
  persistFreshSubmissionDataStore()
}

export function createFreshROPlantRecord(
  submissionNo: string,
  roPlantOverrides: Partial<SubmissionROPlantRow>,
) {
  if (!isFreshDraftSectionEnabled("utilities-ro-plant")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextROPlant = {
    ...createEmptySubmissionROPlant(state.roPlants.length + 1),
    ...roPlantOverrides,
  }
  state.roPlants = [...state.roPlants, nextROPlant]
  persistFreshSubmissionDataStore()
}

export function createFreshSTPRecord(
  submissionNo: string,
  stpOverrides: Partial<SubmissionSTPRow>,
) {
  if (!isFreshDraftSectionEnabled("utilities-stp")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextSTP = {
    ...createEmptySubmissionSTP(state.stps.length + 1),
    ...stpOverrides,
  }
  state.stps = [...state.stps, nextSTP]
  persistFreshSubmissionDataStore()
}

export function createFreshOWCRecord(
  submissionNo: string,
  owcOverrides: Partial<SubmissionOWCRow>,
) {
  if (!isFreshDraftSectionEnabled("utilities-owc")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextOWC = {
    ...createEmptySubmissionOWC(state.owcs.length + 1),
    ...owcOverrides,
  }
  state.owcs = [...state.owcs, nextOWC]
  persistFreshSubmissionDataStore()
}

export function createFreshGeneratorRoomRecord(
  submissionNo: string,
  generatorOverrides: Partial<SubmissionGeneratorRoomRow>,
) {
  if (!isFreshDraftSectionEnabled("utilities-generator")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextGeneratorRoom = {
    ...createEmptySubmissionGeneratorRoom(state.generatorRooms.length + 1),
    ...generatorOverrides,
  }
  state.generatorRooms = [...state.generatorRooms, nextGeneratorRoom]
  persistFreshSubmissionDataStore()
}

export function createFreshMedicalRoomRecord(
  submissionNo: string,
  medicalRoomOverrides: Partial<SubmissionMedicalRoomRow>,
) {
  if (!isFreshDraftSectionEnabled("medical-room")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextMedicalRoom = {
    ...createEmptySubmissionMedicalRoom(state.medicalRooms.length + 1),
    ...medicalRoomOverrides,
  }
  state.medicalRooms = [...state.medicalRooms, nextMedicalRoom]
  persistFreshSubmissionDataStore()
}

export function createFreshDoctorRecord(
  submissionNo: string,
  doctorOverrides: Partial<SubmissionDoctorRow>,
) {
  if (!isFreshDraftSectionEnabled("medical-doctor")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextDoctor = {
    ...createEmptySubmissionDoctor(state.doctors.length + 1),
    ...doctorOverrides,
  }
  state.doctors = [...state.doctors, nextDoctor]
  persistFreshSubmissionDataStore()
}

export function createFreshNurseRecord(
  submissionNo: string,
  nurseOverrides: Partial<SubmissionNurseRow>,
) {
  if (!isFreshDraftSectionEnabled("medical-nurse")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextNurse = {
    ...createEmptySubmissionNurse(state.nurses.length + 1),
    ...nurseOverrides,
  }
  state.nurses = [...state.nurses, nextNurse]
  persistFreshSubmissionDataStore()
}

export function createFreshFirstAiderRecord(
  submissionNo: string,
  firstAiderOverrides: Partial<SubmissionFirstAiderRow>,
) {
  if (!isFreshDraftSectionEnabled("medical-first-aider")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextFirstAider = {
    ...createEmptySubmissionFirstAider(state.firstAiders.length + 1),
    ...firstAiderOverrides,
  }
  state.firstAiders = [...state.firstAiders, nextFirstAider]
  persistFreshSubmissionDataStore()
}

export function createFreshAmbulanceRecord(
  submissionNo: string,
  ambulanceOverrides: Partial<SubmissionAmbulanceRow>,
) {
  if (!isFreshDraftSectionEnabled("medical-ambulance")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextAmbulance = {
    ...createEmptySubmissionAmbulance(state.ambulances.length + 1),
    ...ambulanceOverrides,
  }
  state.ambulances = [...state.ambulances, nextAmbulance]
  persistFreshSubmissionDataStore()
}

export function createFreshCctvCameraRecord(
  submissionNo: string,
  cctvOverrides: Partial<SubmissionCctvCameraRow>,
) {
  if (!isFreshDraftSectionEnabled("security-cctv")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextCctv = {
    ...createEmptySubmissionCctvCamera(state.cctvCameras.length + 1),
    ...cctvOverrides,
  }
  state.cctvCameras = [...state.cctvCameras, nextCctv]
  persistFreshSubmissionDataStore()
}

export function createFreshSecurityRoomRecord(
  submissionNo: string,
  securityRoomOverrides: Partial<SubmissionSecurityRoomRow>,
) {
  if (!isFreshDraftSectionEnabled("security-room")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextSecurityRoom = {
    ...createEmptySubmissionSecurityRoom(state.securityRooms.length + 1),
    ...securityRoomOverrides,
  }
  state.securityRooms = [...state.securityRooms, nextSecurityRoom]
  persistFreshSubmissionDataStore()
}

export function createFreshCrecheRecord(
  submissionNo: string,
  crecheOverrides: Partial<SubmissionCrecheRow>,
) {
  if (!isFreshDraftSectionEnabled("other-creche")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextCreche = {
    ...createEmptySubmissionCreche(state.creches.length + 1),
    ...crecheOverrides,
  }
  state.creches = [...state.creches, nextCreche]
  persistFreshSubmissionDataStore()
}

export function createFreshPestControlRecord(
  submissionNo: string,
  pestControlOverrides: Partial<SubmissionPestControlRow>,
) {
  if (!isFreshDraftSectionEnabled("other-pest-control")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextPestControl = {
    ...createEmptySubmissionPestControl(state.pestControls.length + 1),
    ...pestControlOverrides,
  }
  state.pestControls = [...state.pestControls, nextPestControl]
  persistFreshSubmissionDataStore()
}

export function createFreshWasteRecord(
  submissionNo: string,
  wasteOverrides: Partial<SubmissionWasteRow>,
) {
  if (!isFreshDraftSectionEnabled("waste-waste")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextWaste = {
    ...createEmptySubmissionWaste(state.wasteRecords.length + 1),
    ...wasteOverrides,
  }
  state.wasteRecords = [...state.wasteRecords, nextWaste]
  persistFreshSubmissionDataStore()
}

export function createFreshMusterRollRecord(
  submissionNo: string,
  musterRollOverrides: Partial<SubmissionMusterRollRow>,
) {
  if (!isFreshDraftSectionEnabled("muster-roll-records")) {
    return
  }

  const state = getOrCreateFreshSubmissionState(submissionNo)
  const nextMusterRoll = {
    ...createEmptySubmissionMusterRoll(state.musterRolls.length + 1),
    ...musterRollOverrides,
  }
  state.musterRolls = [...state.musterRolls, nextMusterRoll]
  persistFreshSubmissionDataStore()
}

export function mergeFreshSubmissionSectionItems<T>(
  submissionNo: string,
  sectionId: string,
  fallbackItems: T[],
) {
  const state = getFreshSubmissionState(submissionNo)
  if (!state) {
    return fallbackItems
  }

  const key = getFreshSubmissionStateKey(sectionId)
  if (!key || !isFreshDraftSectionEnabled(sectionId)) {
    return []
  }

  return state[key] as T[]
}

export function resetFreshSubmissionDataStore() {
  freshSubmissionStateByNo.clear()
  didHydrateFreshSubmissionState = false

  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.removeItem(FRESH_SUBMISSION_DATA_STORE_KEY)
}
