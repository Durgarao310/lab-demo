import {
  MEDICAL_AMBULANCE_PHOTO,
  MEDICAL_ROOM_PHOTO,
  MEDICAL_STAFF_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import type {
  SubmissionAmbulanceComponents,
  SubmissionAmbulanceRow,
  SubmissionDoctorRow,
  SubmissionFirstAiderRow,
  SubmissionMedicalRoomComponents,
  SubmissionMedicalRoomRow,
  SubmissionNurseRow,
} from "@/modules/camp-management/types/submission-medical"

function roomImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [MEDICAL_ROOM_PHOTO, MEDICAL_ROOM_PHOTO],
    label,
  )
}

function staffImages(prefix: string, label: string) {
  return submissionImages(prefix, [MEDICAL_STAFF_PHOTO], label)
}

function ambulanceImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [MEDICAL_AMBULANCE_PHOTO, MEDICAL_AMBULANCE_PHOTO],
    label,
  )
}

function componentImages(prefix: string, photo: string, label: string) {
  return submissionImages(prefix, [photo], label)
}

function buildMedicalRoomComponents(
  medicalRoomId: string,
  prefix: string,
  cotCount: number,
): SubmissionMedicalRoomComponents {
  const item = (key: string, label: string, remark: string) => ({
    medicalRoomId,
    available: true,
    remark,
    images: componentImages(`${prefix}-${key}`, MEDICAL_ROOM_PHOTO, label),
  })

  return {
    medicalRoomId,
    light: item("light", "Light", "Adequate lighting in treatment area."),
    fan: item("fan", "Fan", "Ceiling fan operational."),
    waterSupply: item(
      "water",
      "Water Supply",
      "Running water with wash basin.",
    ),
    floor: item("floor", "Floor", "Non-slip flooring maintained."),
    cot: {
      medicalRoomId,
      available: true,
      remark: "Examination cots with clean bedding.",
      count: cotCount,
      images: componentImages(`${prefix}-cot`, MEDICAL_ROOM_PHOTO, "Cot"),
    },
    toilet: item("toilet", "Toilet", "Attached toilet with hygiene supplies."),
  }
}

function buildAmbulanceComponents(
  ambulanceId: string,
  prefix: string,
): SubmissionAmbulanceComponents {
  const item = (key: string, label: string, remark: string) => ({
    ambulanceId,
    available: true,
    remark,
    images: componentImages(
      `${prefix}-${key}`,
      MEDICAL_AMBULANCE_PHOTO,
      label,
    ),
  })

  return {
    ambulanceId,
    firstAidKit: item(
      "first-aid",
      "First Aid Kit",
      "Stocked first aid kit with expiry checked.",
    ),
    stretcher: item("stretcher", "Stretcher", "Collapsible stretcher secured."),
    oxygen: item("oxygen", "Oxygen", "Portable oxygen cylinder available."),
  }
}

const SUB_0005_MEDICAL_ROOMS: SubmissionMedicalRoomRow[] = [
  {
    id: "med-room-001",
    code: "MR-001",
    areaLabel: "120 sq ft",
    status: "active",
    issueCount: 0,
    remark: "Primary camp medical room with basic treatment facilities.",
    images: roomImages("med-room-001", "Medical Room MR-001"),
  },
  {
    id: "med-room-002",
    code: "MR-002",
    areaLabel: "80 sq ft",
    status: "under_construction",
    issueCount: 1,
    remark: "Secondary room under setup.",
    images: roomImages("med-room-002", "Medical Room MR-002"),
  },
]

const SUB_0005_MEDICAL_ROOM_COMPONENTS: Record<
  string,
  SubmissionMedicalRoomComponents
> = {
  "med-room-001": buildMedicalRoomComponents("med-room-001", "mr-001", 2),
  "med-room-002": buildMedicalRoomComponents("med-room-002", "mr-002", 1),
}

const SUB_0005_DOCTORS: SubmissionDoctorRow[] = [
  {
    id: "doc-001",
    name: "Dr. Rajesh Kumar",
    mobileNumber: "+91 98765 43210",
    qualification: "MBBS",
    specialization: "General Medicine",
    registrationNumber: "MCI-123456",
    visitSchedule: "parttime",
    status: "active",
    issueCount: 0,
    remark: "Visits camp Mon, Wed, Fri mornings.",
    images: staffImages("doc-001", "Dr. Rajesh Kumar"),
  },
  {
    id: "doc-002",
    name: "Dr. Priya Sharma",
    mobileNumber: "+91 91234 56789",
    qualification: "MBBS, MD",
    specialization: "Emergency Medicine",
    registrationNumber: "MCI-789012",
    visitSchedule: "on-call",
    status: "active",
    issueCount: 1,
    images: staffImages("doc-002", "Dr. Priya Sharma"),
  },
]

const SUB_0005_NURSES: SubmissionNurseRow[] = [
  {
    id: "nurse-001",
    name: "Sunita Devi",
    mobileNumber: "+91 99887 76655",
    qualification: "GNM",
    registrationNumber: "NRS-445566",
    visitSchedule: "fulltime",
    status: "active",
    issueCount: 0,
    images: staffImages("nurse-001", "Sunita Devi"),
  },
  {
    id: "nurse-002",
    name: "Anita Verma",
    mobileNumber: "+91 88776 65544",
    qualification: "ANM",
    registrationNumber: "NRS-778899",
    visitSchedule: "parttime",
    status: "active",
    issueCount: 0,
    remark: "Evening shift coverage.",
    images: staffImages("nurse-002", "Anita Verma"),
  },
]

const SUB_0005_FIRST_AIDERS: SubmissionFirstAiderRow[] = [
  {
    id: "fa-001",
    name: "Mohammed Ali",
    mobileNumber: "+91 77665 54433",
    qualification: "Certified First Aider",
    certificationNumber: "FA-2024-001",
    certificationExpiryLabel: "Dec 2025",
    status: "active",
    issueCount: 0,
    images: staffImages("fa-001", "Mohammed Ali"),
  },
  {
    id: "fa-002",
    name: "Ramesh Patel",
    mobileNumber: "+91 66554 43322",
    qualification: "Basic First Aid",
    certificationNumber: "FA-2023-088",
    certificationExpiryLabel: "Mar 2024",
    status: "inactive",
    issueCount: 1,
    remark: "Certification renewal pending.",
    images: staffImages("fa-002", "Ramesh Patel"),
  },
]

const SUB_0005_AMBULANCES: SubmissionAmbulanceRow[] = [
  {
    id: "amb-001",
    code: "AMB-001",
    vehicleNumber: "GJ-01-AB-1234",
    driverName: "Suresh Yadav",
    driverMobile: "+91 99001 12233",
    status: "active",
    issueCount: 0,
    remark: "24x7 standby ambulance on camp premises.",
    images: ambulanceImages("amb-001", "Ambulance AMB-001"),
  },
  {
    id: "amb-002",
    code: "AMB-002",
    vehicleNumber: "GJ-01-CD-5678",
    driverName: "Vikram Singh",
    driverMobile: "+91 88002 23344",
    status: "under_maintenance",
    issueCount: 1,
    images: ambulanceImages("amb-002", "Ambulance AMB-002"),
  },
]

const SUB_0005_AMBULANCE_COMPONENTS: Record<
  string,
  SubmissionAmbulanceComponents
> = {
  "amb-001": buildAmbulanceComponents("amb-001", "amb-001"),
  "amb-002": buildAmbulanceComponents("amb-002", "amb-002"),
}

function emptyIfNotSub0005<T>(submissionNo: string, data: T): T | [] {
  return submissionNo === "SUB-0005" ? data : []
}

export function getSubmissionMedicalRooms(
  submissionNo: string,
): SubmissionMedicalRoomRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_MEDICAL_ROOMS)
  return mergeFreshSubmissionSectionItems(submissionNo, "medical-room", fallbackItems)
}

export function getSubmissionMedicalRoomById(
  submissionNo: string,
  medicalRoomId: string,
): SubmissionMedicalRoomRow | undefined {
  return getSubmissionMedicalRooms(submissionNo).find(
    (item) => item.id === medicalRoomId,
  )
}

export function getSubmissionMedicalRoomComponents(
  submissionNo: string,
  medicalRoomId: string,
): SubmissionMedicalRoomComponents | undefined {
  if (submissionNo !== "SUB-0005") {
    return undefined
  }
  return SUB_0005_MEDICAL_ROOM_COMPONENTS[medicalRoomId]
}

export function getSubmissionDoctors(
  submissionNo: string,
): SubmissionDoctorRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_DOCTORS)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "medical-doctor",
    fallbackItems,
  )
}

export function getSubmissionDoctorById(
  submissionNo: string,
  doctorId: string,
): SubmissionDoctorRow | undefined {
  return getSubmissionDoctors(submissionNo).find((item) => item.id === doctorId)
}

export function getSubmissionNurses(
  submissionNo: string,
): SubmissionNurseRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_NURSES)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "medical-nurse",
    fallbackItems,
  )
}

export function getSubmissionNurseById(
  submissionNo: string,
  nurseId: string,
): SubmissionNurseRow | undefined {
  return getSubmissionNurses(submissionNo).find((item) => item.id === nurseId)
}

export function getSubmissionFirstAiders(
  submissionNo: string,
): SubmissionFirstAiderRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_FIRST_AIDERS)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "medical-first-aider",
    fallbackItems,
  )
}

export function getSubmissionFirstAiderById(
  submissionNo: string,
  firstAiderId: string,
): SubmissionFirstAiderRow | undefined {
  return getSubmissionFirstAiders(submissionNo).find(
    (item) => item.id === firstAiderId,
  )
}

export function getSubmissionAmbulances(
  submissionNo: string,
): SubmissionAmbulanceRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_AMBULANCES)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "medical-ambulance",
    fallbackItems,
  )
}

export function createEmptySubmissionMedicalRoom(
  sequence: number,
): SubmissionMedicalRoomRow {
  return {
    id: `med-room-${sequence}`,
    code: `MR-${sequence}`,
    areaLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionDoctor(sequence: number): SubmissionDoctorRow {
  return {
    id: `doc-${sequence}`,
    name: `Doctor ${sequence}`,
    mobileNumber: "",
    qualification: "",
    specialization: "",
    registrationNumber: "",
    visitSchedule: "fulltime",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionNurse(sequence: number): SubmissionNurseRow {
  return {
    id: `nurse-${sequence}`,
    name: `Nurse ${sequence}`,
    mobileNumber: "",
    qualification: "",
    registrationNumber: "",
    visitSchedule: "fulltime",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionFirstAider(
  sequence: number,
): SubmissionFirstAiderRow {
  return {
    id: `first-aider-${sequence}`,
    name: `First Aider ${sequence}`,
    mobileNumber: "",
    qualification: "",
    certificationNumber: "",
    certificationExpiryLabel: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function createEmptySubmissionAmbulance(
  sequence: number,
): SubmissionAmbulanceRow {
  return {
    id: `ambulance-${sequence}`,
    code: `AMB-${sequence}`,
    vehicleNumber: "",
    driverName: "",
    driverMobile: "",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionAmbulanceById(
  submissionNo: string,
  ambulanceId: string,
): SubmissionAmbulanceRow | undefined {
  return getSubmissionAmbulances(submissionNo).find(
    (item) => item.id === ambulanceId,
  )
}

export function getSubmissionAmbulanceComponents(
  submissionNo: string,
  ambulanceId: string,
): SubmissionAmbulanceComponents | undefined {
  if (submissionNo !== "SUB-0005") {
    return undefined
  }
  return SUB_0005_AMBULANCE_COMPONENTS[ambulanceId]
}
