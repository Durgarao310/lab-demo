import { getFreshSubmissionRoomMembers } from "@/modules/camp-management/data/fresh-submission-data-store"
import type { SubmissionRoomMemberRow } from "@/modules/camp-management/types/submission-room-members"

const SUB_0005_ROOM_MEMBERS: Record<string, SubmissionRoomMemberRow[]> = {
  "room-a-001": [
    member("m-a001-1", "room-a-001", "Rajesh Kumar", "Male", "32", "migrated", "skilled"),
    member("m-a001-2", "room-a-001", "Sunil Patil", "Male", "28", "local", "semi-skilled"),
    member("m-a001-3", "room-a-001", "Amir Khan", "Male", "35", "migrated", "skilled"),
    member("m-a001-4", "room-a-001", "Vikram Singh", "Male", "41", "migrated", "unskilled"),
  ],
  "room-a-002": [
    member("m-a002-1", "room-a-002", "Mohammed Ali", "Male", "29", "migrated", "skilled"),
    member("m-a002-2", "room-a-002", "Ramesh Yadav", "Male", "33", "local", "semi-skilled"),
    member("m-a002-3", "room-a-002", "Hassan Ibrahim", "Male", "27", "migrated", "skilled"),
    member("m-a002-4", "room-a-002", "Prakash Nair", "Male", "38", "local", "unskilled"),
  ],
  "room-a-003": [
    member("m-a003-1", "room-a-003", "Anil Sharma", "Male", "31", "local", "skilled"),
    member("m-a003-2", "room-a-003", "Farhan Qureshi", "Male", "26", "migrated", "semi-skilled"),
    member("m-a003-3", "room-a-003", "Deepak Gupta", "Male", "34", "local", "skilled"),
  ],
  "room-a-004": [
    member("m-a004-1", "room-a-004", "Salim Ahmed", "Male", "30", "migrated", "skilled"),
    member("m-a004-2", "room-a-004", "Kiran Joshi", "Male", "36", "local", "semi-skilled"),
    member("m-a004-3", "room-a-004", "Yusuf Malik", "Male", "28", "migrated", "skilled"),
    member("m-a004-4", "room-a-004", "Manoj Reddy", "Male", "40", "local", "unskilled"),
  ],
  "room-b-001": [
    member("m-b001-1", "room-b-001", "Arjun Mehta", "Male", "29", "local", "skilled"),
    member("m-b001-2", "room-b-001", "Imran Shaikh", "Male", "32", "migrated", "semi-skilled"),
    member("m-b001-3", "room-b-001", "Sanjay Verma", "Male", "27", "local", "skilled"),
    member("m-b001-4", "room-b-001", "Bilal Hussain", "Male", "35", "migrated", "unskilled"),
  ],
}

function member(
  id: string,
  roomId: string,
  name: string,
  gender: string,
  age: string,
  origin: SubmissionRoomMemberRow["origin"],
  skillLevel: SubmissionRoomMemberRow["skillLevel"],
): SubmissionRoomMemberRow {
  return {
    id,
    roomId,
    name,
    gender,
    age,
    origin,
    skillLevel,
    aadhaarUrl: "#",
  }
}

export function getSubmissionRoomMembers(
  submissionNo: string,
  roomId: string,
): SubmissionRoomMemberRow[] {
  const freshMembers = getFreshSubmissionRoomMembers(submissionNo, roomId)
  if (freshMembers.length > 0) {
    return freshMembers
  }

  if (submissionNo !== "SUB-0005") {
    return []
  }

  return SUB_0005_ROOM_MEMBERS[roomId] ?? []
}
