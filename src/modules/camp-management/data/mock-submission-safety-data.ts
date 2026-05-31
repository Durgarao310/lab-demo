import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  SAFETY_ASSEMBLY_PHOTO,
  SAFETY_FENCING_PHOTO,
  SAFETY_FIRE_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type {
  SubmissionAlertSystemComponents,
  SubmissionAlertSystemRow,
  SubmissionAssemblyPointComponents,
  SubmissionAssemblyPointRow,
  SubmissionFirePointComponents,
  SubmissionFirePointRow,
  SubmissionFencingComponents,
  SubmissionFencingRow,
} from "@/modules/camp-management/types/submission-safety"

function fireImages(prefix: string, label: string) {
  return submissionImages(prefix, [SAFETY_FIRE_PHOTO, SAFETY_FIRE_PHOTO], label)
}

function assemblyImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [SAFETY_ASSEMBLY_PHOTO, SAFETY_ASSEMBLY_PHOTO],
    label,
  )
}

function alertImages(prefix: string, label: string) {
  return submissionImages(prefix, [SAFETY_FIRE_PHOTO, SAFETY_ASSEMBLY_PHOTO], label)
}

function fencingImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [SAFETY_FENCING_PHOTO, SAFETY_FENCING_PHOTO],
    label,
  )
}

function componentImages(prefix: string, photo: string, label: string) {
  return submissionImages(prefix, [photo], label)
}

function buildFirePointComponents(
  firePointId: string,
  prefix: string,
  extCount: number,
  bucketCount: number,
  sandCount: number,
): SubmissionFirePointComponents {
  const withCount = (
    key: string,
    label: string,
    remark: string,
    count: number,
  ) => ({
    firePointId,
    available: true,
    remark,
    count,
    images: componentImages(`${prefix}-${key}`, SAFETY_FIRE_PHOTO, label),
  })

  return {
    firePointId,
    fireExtinguisher: withCount(
      "extinguisher",
      "Fire Extinguisher",
      "ABC type extinguishers serviced.",
      extCount,
    ),
    fireBucket: withCount(
      "fire-bucket",
      "Fire Bucket",
      "Sand-filled fire buckets.",
      bucketCount,
    ),
    sandBucket: withCount(
      "sand-bucket",
      "Sand Bucket",
      "Sand buckets at point.",
      sandCount,
    ),
    fireHose: {
      firePointId,
      available: true,
      remark: "Hose reel with adequate length.",
      images: componentImages(`${prefix}-hose`, SAFETY_FIRE_PHOTO, "Fire Hose"),
    },
  }
}

function buildAssemblyComponents(
  assemblyPointId: string,
  prefix: string,
): SubmissionAssemblyPointComponents {
  const item = (key: string, label: string, remark: string) => ({
    assemblyPointId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, SAFETY_ASSEMBLY_PHOTO, label),
  })

  return {
    assemblyPointId,
    signage: item("signage", "Signage", "Assembly point sign board visible."),
    light: item("light", "Light", "Flood light for night visibility."),
  }
}

function buildAlertComponents(
  alertSystemId: string,
  prefix: string,
): SubmissionAlertSystemComponents {
  const item = (key: string, label: string, remark: string) => ({
    alertSystemId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, SAFETY_FIRE_PHOTO, label),
  })

  return {
    alertSystemId,
    siren: item("siren", "Siren", "Manual siren operational."),
    speaker: item("speaker", "Speaker", "PA speakers across camp."),
    light: item("light", "Light", "Alert indicator light."),
    power: item("power", "Power", "Backup power for alert system."),
  }
}

function buildFencingComponents(
  fencingId: string,
  prefix: string,
  gateCount: number,
): SubmissionFencingComponents {
  return {
    fencingId,
    gate: {
      fencingId,
      available: true,
      count: gateCount,
      remark: `${gateCount} entry/exit gates with locks.`,
      images: componentImages(`${prefix}-gate`, SAFETY_FENCING_PHOTO, "Gate"),
    },
    light: {
      fencingId,
      available: true,
      remark: "Perimeter lighting at gates.",
      images: componentImages(`${prefix}-light`, SAFETY_FENCING_PHOTO, "Light"),
    },
  }
}

const SUB_0005_FIRE_POINTS: SubmissionFirePointRow[] = [
  {
    id: "fire-001",
    code: "FP-001",
    status: "active",
    issueCount: 1,
    remark: "Main gate fire point.",
    images: fireImages("fire-001", "Fire Point FP-001"),
  },
  {
    id: "fire-002",
    code: "FP-002",
    status: "active",
    issueCount: 0,
    images: fireImages("fire-002", "Fire Point FP-002"),
  },
  {
    id: "fire-003",
    code: "FP-003",
    status: "active",
    issueCount: 2,
    remark: "Block C corridor fire point.",
    images: fireImages("fire-003", "Fire Point FP-003"),
  },
  {
    id: "fire-004",
    code: "FP-004",
    status: "inactive",
    issueCount: 1,
    remark: "Kitchen area — pending reactivation.",
    images: fireImages("fire-004", "Fire Point FP-004"),
  },
]

const SUB_0005_ASSEMBLY_POINTS: SubmissionAssemblyPointRow[] = [
  {
    id: "assembly-001",
    code: "AP-001",
    locationLabel: "17.3850, 78.4867",
    capacity: 200,
    status: "active",
    issueCount: 0,
    remark: "Central open ground assembly point.",
    images: assemblyImages("assembly-001", "Assembly AP-001"),
  },
  {
    id: "assembly-002",
    code: "AP-002",
    locationLabel: "17.3855, 78.4872",
    capacity: 120,
    status: "active",
    issueCount: 1,
    images: assemblyImages("assembly-002", "Assembly AP-002"),
  },
]

const SUB_0005_ALERT_SYSTEMS: SubmissionAlertSystemRow[] = [
  {
    id: "alert-001",
    code: "ALR-001",
    type: "siren",
    status: "active",
    issueCount: 0,
    remark: "Camp-wide manual siren system.",
    images: alertImages("alert-001", "Alert ALR-001"),
  },
  {
    id: "alert-002",
    code: "ALR-002",
    type: "pa-system",
    status: "active",
    issueCount: 1,
    images: alertImages("alert-002", "Alert ALR-002"),
  },
]

const SUB_0005_FENCING: SubmissionFencingRow[] = [
  {
    id: "fencing-001",
    code: "FNC-001",
    type: "chain-link",
    lengthMeters: 480,
    status: "active",
    issueCount: 0,
    remark: "Perimeter fencing — north and east sides.",
    images: fencingImages("fencing-001", "Fencing FNC-001"),
  },
  {
    id: "fencing-002",
    code: "FNC-002",
    type: "barbed-wire",
    lengthMeters: 320,
    status: "active",
    issueCount: 1,
    images: fencingImages("fencing-002", "Fencing FNC-002"),
  },
  {
    id: "fencing-003",
    code: "FNC-003",
    type: "wall",
    lengthMeters: 150,
    status: "under_construction",
    issueCount: 2,
    remark: "South boundary wall extension.",
    images: fencingImages("fencing-003", "Fencing FNC-003"),
  },
]

const SUB_0005_FIRE_COMPONENTS: Record<string, SubmissionFirePointComponents> =
  {
    "fire-001": buildFirePointComponents("fire-001", "fp001", 4, 2, 2),
    "fire-002": buildFirePointComponents("fire-002", "fp002", 3, 2, 2),
    "fire-003": {
      ...buildFirePointComponents("fire-003", "fp003", 2, 2, 1),
      fireExtinguisher: {
        firePointId: "fire-003",
        available: false,
        count: 2,
        remark: "Two extinguishers expired — replacement pending.",
        images: componentImages(
          "fp003-extinguisher",
          SAFETY_FIRE_PHOTO,
          "Fire Extinguisher",
        ),
      },
    },
    "fire-004": buildFirePointComponents("fire-004", "fp004", 0, 0, 0),
  }

const SUB_0005_ASSEMBLY_COMPONENTS: Record<
  string,
  SubmissionAssemblyPointComponents
> = {
  "assembly-001": buildAssemblyComponents("assembly-001", "ap001"),
  "assembly-002": buildAssemblyComponents("assembly-002", "ap002"),
}

const SUB_0005_ALERT_COMPONENTS: Record<string, SubmissionAlertSystemComponents> =
  {
    "alert-001": buildAlertComponents("alert-001", "alr001"),
    "alert-002": {
      ...buildAlertComponents("alert-002", "alr002"),
      speaker: {
        alertSystemId: "alert-002",
        available: false,
        remark: "Two speakers not responding — under repair.",
        images: componentImages("alr002-speaker", SAFETY_FIRE_PHOTO, "Speaker"),
      },
    },
  }

const SUB_0005_FENCING_COMPONENTS: Record<string, SubmissionFencingComponents> =
  {
    "fencing-001": buildFencingComponents("fencing-001", "fnc001", 2),
    "fencing-002": buildFencingComponents("fencing-002", "fnc002", 1),
    "fencing-003": buildFencingComponents("fencing-003", "fnc003", 1),
  }

export function createEmptySubmissionFirePoint(
  sequence: number,
): SubmissionFirePointRow {
  return {
    id: `fire-${sequence}`,
    code: `FP-${sequence}`,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionAssemblyPoint(
  sequence: number,
): SubmissionAssemblyPointRow {
  return {
    id: `assembly-${sequence}`,
    code: `AP-${sequence}`,
    locationLabel: "",
    capacity: 0,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionAlertSystem(
  sequence: number,
): SubmissionAlertSystemRow {
  return {
    id: `alert-${sequence}`,
    code: `ALR-${sequence}`,
    type: "siren",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionFencing(sequence: number): SubmissionFencingRow {
  return {
    id: `fencing-${sequence}`,
    code: `FNC-${sequence}`,
    type: "chain-link",
    lengthMeters: 0,
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionFirePoints(
  submissionNo: string,
): SubmissionFirePointRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_FIRE_POINTS : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "safety-fire-points",
    fallbackItems,
  )
}

export function getSubmissionFirePointById(
  submissionNo: string,
  firePointId: string,
): SubmissionFirePointRow | undefined {
  return getSubmissionFirePoints(submissionNo).find(
    (item) => item.id === firePointId,
  )
}

export function getSubmissionFirePointComponents(
  submissionNo: string,
  firePointId: string,
): SubmissionFirePointComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_FIRE_COMPONENTS[firePointId] ?? null
}

export function getSubmissionAssemblyPoints(
  submissionNo: string,
): SubmissionAssemblyPointRow[] {
  const fallbackItems =
    submissionNo === "SUB-0005" ? SUB_0005_ASSEMBLY_POINTS : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "safety-assembly-points",
    fallbackItems,
  )
}

export function getSubmissionAssemblyPointById(
  submissionNo: string,
  assemblyPointId: string,
): SubmissionAssemblyPointRow | undefined {
  return getSubmissionAssemblyPoints(submissionNo).find(
    (item) => item.id === assemblyPointId,
  )
}

export function getSubmissionAssemblyPointComponents(
  submissionNo: string,
  assemblyPointId: string,
): SubmissionAssemblyPointComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_ASSEMBLY_COMPONENTS[assemblyPointId] ?? null
}

export function getSubmissionAlertSystems(
  submissionNo: string,
): SubmissionAlertSystemRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_ALERT_SYSTEMS : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "safety-alert-system",
    fallbackItems,
  )
}

export function getSubmissionAlertSystemById(
  submissionNo: string,
  alertSystemId: string,
): SubmissionAlertSystemRow | undefined {
  return getSubmissionAlertSystems(submissionNo).find(
    (item) => item.id === alertSystemId,
  )
}

export function getSubmissionAlertSystemComponents(
  submissionNo: string,
  alertSystemId: string,
): SubmissionAlertSystemComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_ALERT_COMPONENTS[alertSystemId] ?? null
}

export function getSubmissionFencings(
  submissionNo: string,
): SubmissionFencingRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_FENCING : []
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "safety-fencing",
    fallbackItems,
  )
}

export function getSubmissionFencingById(
  submissionNo: string,
  fencingId: string,
): SubmissionFencingRow | undefined {
  return getSubmissionFencings(submissionNo).find((item) => item.id === fencingId)
}

export function getSubmissionFencingComponents(
  submissionNo: string,
  fencingId: string,
): SubmissionFencingComponents | null {
  if (submissionNo !== "SUB-0005") return null
  return SUB_0005_FENCING_COMPONENTS[fencingId] ?? null
}
