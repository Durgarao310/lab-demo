export type SubmissionRoomMemberRow = {
  id: string
  roomId: string
  name: string
  gender: string
  age: string
  origin: "local" | "migrated"
  skillLevel: "skilled" | "semi-skilled" | "unskilled"
  aadhaarUrl?: string
}
