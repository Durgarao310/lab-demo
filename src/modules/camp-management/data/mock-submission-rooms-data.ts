import type { SubmissionRoomRow } from "@/modules/camp-management/types/submission-rooms"
import {
  ROOM_BUNK_PHOTO,
  ROOM_INTERIOR_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"

const defaultRoomImages = (prefix: string, roomNo: string) =>
  submissionImages(prefix, [ROOM_INTERIOR_PHOTO, ROOM_BUNK_PHOTO], `Room ${roomNo}`)

export const SUB_0005_ROOMS: SubmissionRoomRow[] = [
  {
    id: "room-a-001",
    blockId: "blk-a",
    blockName: "Block A",
    roomNo: "A-001",
    code: "A-001",
    capacity: 4,
    occupancy: 4,
    roomSizeSubmitted: "8 ft × 10 ft",
    wallType: "Pre-fabricated Panel",
    issueCount: 0,
    reviewStatus: "compliant",
    status: "active",
    images: defaultRoomImages("room-a-001", "A-001"),
  },
  {
    id: "room-a-002",
    blockId: "blk-a",
    blockName: "Block A",
    roomNo: "A-002",
    code: "A-002",
    capacity: 4,
    occupancy: 4,
    roomSizeSubmitted: "6 ft × 8 ft",
    wallType: "Pre-fabricated Panel",
    issueCount: 2,
    reviewStatus: "non_compliant",
    status: "active",
    remarks: "Room is ready for occupancy.",
    images: submissionImages(
      "room-a-002",
      [ROOM_INTERIOR_PHOTO, ROOM_INTERIOR_PHOTO, ROOM_BUNK_PHOTO],
      "Room A-002",
    ),
  },
  {
    id: "room-a-003",
    blockId: "blk-a",
    blockName: "Block A",
    roomNo: "A-003",
    code: "A-003",
    capacity: 4,
    occupancy: 3,
    roomSizeSubmitted: "8 ft × 10 ft",
    wallType: "Brick",
    issueCount: 0,
    reviewStatus: "compliant",
    status: "active",
    images: defaultRoomImages("room-a-003", "A-003"),
  },
  {
    id: "room-a-004",
    blockId: "blk-a",
    blockName: "Block A",
    roomNo: "A-004",
    code: "A-004",
    capacity: 4,
    occupancy: 4,
    roomSizeSubmitted: "8 ft × 10 ft",
    wallType: "Pre-fabricated Panel",
    issueCount: 1,
    reviewStatus: "under_review",
    status: "active",
    images: submissionImages(
      "room-a-004",
      [ROOM_INTERIOR_PHOTO, ROOM_BUNK_PHOTO],
      "Room A-004",
    ),
  },
  {
    id: "room-a-005",
    blockId: "blk-a",
    blockName: "Block A",
    roomNo: "A-005",
    code: "A-005",
    capacity: 4,
    occupancy: 4,
    roomSizeSubmitted: "8 ft × 10 ft",
    wallType: "Brick",
    issueCount: 0,
    reviewStatus: "compliant",
    status: "active",
    images: defaultRoomImages("room-a-005", "A-005"),
  },
  {
    id: "room-b-001",
    blockId: "blk-b",
    blockName: "Block B",
    roomNo: "B-001",
    code: "B-001",
    capacity: 4,
    occupancy: 4,
    roomSizeSubmitted: "8 ft × 10 ft",
    wallType: "Pre-fabricated Panel",
    issueCount: 0,
    reviewStatus: "compliant",
    status: "active",
    images: defaultRoomImages("room-b-001", "B-001"),
  },
  {
    id: "room-b-002",
    blockId: "blk-b",
    blockName: "Block B",
    roomNo: "B-012",
    code: "B-012",
    capacity: 4,
    occupancy: 4,
    roomSizeSubmitted: "8 ft × 10 ft",
    wallType: "Brick",
    issueCount: 1,
    reviewStatus: "under_review",
    status: "active",
    images: submissionImages(
      "room-b-012",
      [ROOM_INTERIOR_PHOTO, ROOM_BUNK_PHOTO],
      "Room B-012",
    ),
  },
]

export function getSubmissionRooms(submissionNo: string): SubmissionRoomRow[] {
  if (submissionNo === "SUB-0005") {
    return SUB_0005_ROOMS
  }

  return []
}

export function getSubmissionRoomsByBlock(
  submissionNo: string,
  blockId: string,
): SubmissionRoomRow[] {
  return getSubmissionRooms(submissionNo).filter(
    (room) => room.blockId === blockId,
  )
}

export function getSubmissionRoomById(
  submissionNo: string,
  roomId: string,
): SubmissionRoomRow | undefined {
  return getSubmissionRooms(submissionNo).find((room) => room.id === roomId)
}
