import {
  SECURITY_CCTV_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import type {
  SubmissionCctvCameraComponents,
  SubmissionCctvCameraRow,
  SubmissionSecurityRoomComponents,
  SubmissionSecurityRoomRow,
} from "@/modules/camp-management/types/submission-security"

function cctvImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [SECURITY_CCTV_PHOTO, SECURITY_CCTV_PHOTO],
    label,
  )
}

function securityRoomImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [SECURITY_CCTV_PHOTO, SECURITY_CCTV_PHOTO],
    label,
  )
}

function componentImages(prefix: string, label: string) {
  return submissionImages(prefix, [SECURITY_CCTV_PHOTO], label)
}

function buildCctvComponents(
  cameraId: string,
  prefix: string,
): SubmissionCctvCameraComponents {
  const item = (key: string, label: string, remark: string) => ({
    cameraId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    cameraId,
    device: item("device", "Device", "IP camera mounted and operational."),
    monitor: item("monitor", "Monitor", "Live feed visible on local monitor."),
    dvr: item("dvr", "DVR", "DVR recording with 30-day retention."),
    power: item("power", "Power", "UPS backup for camera power supply."),
  }
}

function buildSecurityRoomComponents(
  securityRoomId: string,
  prefix: string,
): SubmissionSecurityRoomComponents {
  const item = (key: string, label: string, remark: string) => ({
    securityRoomId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, label),
  })

  return {
    securityRoomId,
    light: item("light", "Light", "Adequate lighting in security cabin."),
    fan: item("fan", "Fan", "Ceiling fan operational."),
    cctvMonitor: item(
      "cctv-monitor",
      "CCTV Monitor",
      "Multi-view monitor for gate cameras.",
    ),
    communicationDevice: item(
      "communication",
      "Communication Device",
      "Two-way radio and intercom available.",
    ),
    floor: item("floor", "Floor", "Non-slip flooring maintained."),
    toilet: item("toilet", "Toilet", "Attached toilet with water supply."),
  }
}

const SUB_0005_CCTV_CAMERAS: SubmissionCctvCameraRow[] = [
  {
    id: "cctv-001",
    code: "CCTV-001",
    location: "Main Gate Entry",
    type: "outdoor",
    status: "active",
    issueCount: 0,
    remark: "Covers main gate and visitor parking area.",
    images: cctvImages("cctv-001", "CCTV CCTV-001"),
  },
  {
    id: "cctv-002",
    code: "CCTV-002",
    location: "Block C Corridor",
    type: "indoor",
    status: "active",
    issueCount: 1,
    remark: "Indoor corridor surveillance for Block C.",
    images: cctvImages("cctv-002", "CCTV CCTV-002"),
  },
  {
    id: "cctv-003",
    code: "CCTV-003",
    location: "Perimeter West Wall",
    type: "outdoor",
    status: "inactive",
    issueCount: 1,
    images: cctvImages("cctv-003", "CCTV CCTV-003"),
  },
]

const SUB_0005_CCTV_COMPONENTS: Record<string, SubmissionCctvCameraComponents> =
  {
    "cctv-001": buildCctvComponents("cctv-001", "cctv-001"),
    "cctv-002": buildCctvComponents("cctv-002", "cctv-002"),
    "cctv-003": buildCctvComponents("cctv-003", "cctv-003"),
  }

const SUB_0005_SECURITY_ROOMS: SubmissionSecurityRoomRow[] = [
  {
    id: "sec-room-001",
    code: "SR-001",
    areaLabel: "100 sq ft",
    status: "active",
    issueCount: 0,
    remark: "Primary security room at main gate.",
    images: securityRoomImages("sec-room-001", "Security Room SR-001"),
  },
  {
    id: "sec-room-002",
    code: "SR-002",
    areaLabel: "80 sq ft",
    status: "under_construction",
    issueCount: 1,
    remark: "Secondary security post near west perimeter.",
    images: securityRoomImages("sec-room-002", "Security Room SR-002"),
  },
]

const SUB_0005_SECURITY_ROOM_COMPONENTS: Record<
  string,
  SubmissionSecurityRoomComponents
> = {
  "sec-room-001": buildSecurityRoomComponents("sec-room-001", "sr-001"),
  "sec-room-002": buildSecurityRoomComponents("sec-room-002", "sr-002"),
}

function emptyIfNotSub0005<T>(submissionNo: string, data: T): T | [] {
  return submissionNo === "SUB-0005" ? data : []
}

export function getSubmissionCctvCameras(
  submissionNo: string,
): SubmissionCctvCameraRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_CCTV_CAMERAS)
  return mergeFreshSubmissionSectionItems(submissionNo, "security-cctv", fallbackItems)
}

export function getSubmissionCctvCameraById(
  submissionNo: string,
  cameraId: string,
): SubmissionCctvCameraRow | undefined {
  return getSubmissionCctvCameras(submissionNo).find(
    (item) => item.id === cameraId,
  )
}

export function getSubmissionCctvCameraComponents(
  submissionNo: string,
  cameraId: string,
): SubmissionCctvCameraComponents | undefined {
  if (submissionNo !== "SUB-0005") {
    return undefined
  }
  return SUB_0005_CCTV_COMPONENTS[cameraId]
}

export function getSubmissionSecurityRooms(
  submissionNo: string,
): SubmissionSecurityRoomRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_SECURITY_ROOMS)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "security-room",
    fallbackItems,
  )
}

export function createEmptySubmissionCctvCamera(
  sequence: number,
): SubmissionCctvCameraRow {
  return {
    id: `cctv-${sequence}`,
    code: `CCTV-${sequence}`,
    location: "",
    type: "indoor",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionSecurityRoom(
  sequence: number,
): SubmissionSecurityRoomRow {
  return {
    id: `security-room-${sequence}`,
    code: `SR-${sequence}`,
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionSecurityRoomById(
  submissionNo: string,
  securityRoomId: string,
): SubmissionSecurityRoomRow | undefined {
  return getSubmissionSecurityRooms(submissionNo).find(
    (item) => item.id === securityRoomId,
  )
}

export function getSubmissionSecurityRoomComponents(
  submissionNo: string,
  securityRoomId: string,
): SubmissionSecurityRoomComponents | undefined {
  if (submissionNo !== "SUB-0005") {
    return undefined
  }
  return SUB_0005_SECURITY_ROOM_COMPONENTS[securityRoomId]
}
