import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import {
  BOARD_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import type { SubmissionBoardRow } from "@/modules/camp-management/types/submission-boards"

function boardImages(prefix: string, label: string) {
  return submissionImages(prefix, [BOARD_PHOTO, BOARD_PHOTO], label)
}

const SUB_0005_BOARDS: SubmissionBoardRow[] = [
  {
    id: "board-001",
    name: "Camp Entry Sign Board",
    type: "sign",
    status: "active",
    issueCount: 0,
    remark: "Main entrance directional sign with camp rules.",
    images: boardImages("board-001", "Entry Sign"),
  },
  {
    id: "board-002",
    name: "Safety Instructions Display",
    type: "display",
    status: "active",
    issueCount: 1,
    remark: "Safety and emergency procedures display near dining area.",
    images: boardImages("board-002", "Safety Display"),
  },
  {
    id: "board-003",
    name: "Labour Welfare Notice Board",
    type: "display",
    status: "inactive",
    issueCount: 1,
    images: boardImages("board-003", "Welfare Board"),
  },
  {
    id: "board-004",
    name: "Emergency Contact Sign",
    type: "sign",
    status: "active",
    issueCount: 0,
    images: boardImages("board-004", "Emergency Sign"),
  },
]

export function createEmptySubmissionBoard(sequence: number): SubmissionBoardRow {
  return {
    id: `board-${sequence}`,
    name: `Board ${sequence}`,
    type: "sign",
    status: "inactive",
    issueCount: 0,
    remark: "",
    images: [],
  }
}

export function getSubmissionBoards(submissionNo: string): SubmissionBoardRow[] {
  const fallbackItems = submissionNo === "SUB-0005" ? SUB_0005_BOARDS : []
  return mergeFreshSubmissionSectionItems(submissionNo, "boards-boards", fallbackItems)
}

export function getSubmissionBoardById(
  submissionNo: string,
  boardId: string,
): SubmissionBoardRow | undefined {
  return getSubmissionBoards(submissionNo).find((item) => item.id === boardId)
}
