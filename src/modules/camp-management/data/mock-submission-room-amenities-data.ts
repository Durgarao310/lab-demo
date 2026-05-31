import { getFreshSubmissionRoomAmenities } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  ROOM_BUNK_PHOTO,
  ROOM_INTERIOR_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type { SubmissionRoomAmenities } from "@/modules/camp-management/types/submission-room-amenities"

function amenityImages(prefix: string, label: string) {
  return submissionImages(prefix, [ROOM_INTERIOR_PHOTO], label)
}

function buildStandardAmenities(
  roomId: string,
  prefix: string,
): SubmissionRoomAmenities {
  return {
    roomId,
    fan: {
      roomId,
      available: true,
      remark: "Working condition verified.",
      images: amenityImages(`${prefix}-fan`, "Fan"),
    },
    light: {
      roomId,
      type: "LED tube",
      available: true,
      remark: "LED tube light installed.",
      images: amenityImages(`${prefix}-light`, "Light"),
    },
    ceiling: {
      roomId,
      type: "Plaster",
      available: true,
      remark: "Plaster finish with no visible cracks.",
      images: amenityImages(`${prefix}-ceiling`, "Ceiling"),
    },
    floor: {
      roomId,
      type: "Concrete",
      available: true,
      remark: "Concrete finish.",
      images: amenityImages(`${prefix}-floor`, "Floor"),
    },
    cot: {
      roomId,
      available: true,
      remark: "4 cots provided as per capacity.",
      images: submissionImages(`${prefix}-cot`, [ROOM_BUNK_PHOTO], "Cot"),
    },
    bed: {
      roomId,
      available: true,
      remark: "Mattress provided for each cot.",
      images: submissionImages(`${prefix}-bed`, [ROOM_BUNK_PHOTO], "Bed"),
    },
    ventilation: {
      roomId,
      available: true,
      remark: "Cross ventilation through window and door opening.",
      images: amenityImages(`${prefix}-ventilation`, "Ventilation"),
    },
    window: {
      roomId,
      available: true,
      remark: "Single window with metal grill.",
      images: amenityImages(`${prefix}-window`, "Window"),
    },
    blanket: {
      roomId,
      available: true,
      remark: "One blanket per occupant.",
      images: submissionImages(`${prefix}-blanket`, [ROOM_BUNK_PHOTO], "Blanket"),
    },
    bedSheet: {
      roomId,
      available: true,
      remark: "Clean bed sheets replaced weekly.",
      images: submissionImages(`${prefix}-bedsheet`, [ROOM_BUNK_PHOTO], "Bed Sheet"),
    },
    pillow: {
      roomId,
      available: true,
      remark: "One pillow per cot.",
      images: submissionImages(`${prefix}-pillow`, [ROOM_BUNK_PHOTO], "Pillow"),
    },
  }
}

const SUB_0005_ROOM_AMENITIES: Record<string, SubmissionRoomAmenities> = {
  "room-a-001": buildStandardAmenities("room-a-001", "a001"),
  "room-a-002": {
    ...buildStandardAmenities("room-a-002", "a002"),
    window: {
      roomId: "room-a-002",
      available: true,
      remark: "Single window — under review for ventilation compliance.",
      images: submissionImages("a002-window", [ROOM_INTERIOR_PHOTO], "Window"),
    },
  },
  "room-a-003": buildStandardAmenities("room-a-003", "a003"),
  "room-a-004": buildStandardAmenities("room-a-004", "a004"),
  "room-a-005": buildStandardAmenities("room-a-005", "a005"),
  "room-b-001": buildStandardAmenities("room-b-001", "b001"),
  "room-b-002": buildStandardAmenities("room-b-002", "b012"),
}

export function getSubmissionRoomAmenities(
  submissionNo: string,
  roomId: string,
): SubmissionRoomAmenities | null {
  const freshAmenities = getFreshSubmissionRoomAmenities(submissionNo, roomId)
  if (freshAmenities) {
    return freshAmenities
  }

  if (submissionNo !== "SUB-0005") {
    return null
  }

  return SUB_0005_ROOM_AMENITIES[roomId] ?? null
}

export function createEmptySubmissionRoomAmenities(
  roomId: string,
): SubmissionRoomAmenities {
  const component = { roomId, available: false, remark: "", images: [] }
  return {
    roomId,
    fan: { ...component },
    light: { ...component, type: "" },
    ceiling: { ...component, type: "" },
    floor: { ...component, type: "" },
    cot: { ...component },
    bed: { ...component },
    ventilation: { ...component },
    window: { ...component },
    blanket: { ...component },
    bedSheet: { ...component },
    pillow: { ...component },
  }
}
