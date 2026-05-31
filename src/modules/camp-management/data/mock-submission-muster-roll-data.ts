import {
  MUSTER_ROLL_PHOTO,
  submissionImages,
} from "@/modules/camp-management/data/mock-submission-images"
import { mergeFreshSubmissionSectionItems } from "@/modules/camp-management/data/fresh-submission-data-store"
import type {
  SubmissionMusterRollEntryRow,
  SubmissionMusterRollRow,
} from "@/modules/camp-management/types/submission-muster-roll"

function musterRollImages(prefix: string, label: string) {
  return submissionImages(
    prefix,
    [MUSTER_ROLL_PHOTO, MUSTER_ROLL_PHOTO],
    label,
  )
}

const SUB_0005_MUSTER_ROLLS: SubmissionMusterRollRow[] = [
  {
    id: "muster-001",
    code: "MR-001",
    dateLabel: "14 May 2024",
    shift: "morning",
    presentCount: 842,
    absentCount: 18,
    issueCount: 0,
    remark: "Morning shift attendance for all blocks.",
    images: musterRollImages("muster-001", "Muster Roll MR-001"),
  },
  {
    id: "muster-002",
    code: "MR-002",
    dateLabel: "14 May 2024",
    shift: "evening",
    presentCount: 820,
    absentCount: 40,
    issueCount: 1,
    remark: "Evening shift with higher absenteeism.",
    images: musterRollImages("muster-002", "Muster Roll MR-002"),
  },
  {
    id: "muster-003",
    code: "MR-003",
    dateLabel: "15 May 2024",
    shift: "night",
    presentCount: 156,
    absentCount: 4,
    issueCount: 1,
    images: musterRollImages("muster-003", "Muster Roll MR-003"),
  },
]

const SUB_0005_MUSTER_ROLL_ENTRIES: Record<string, SubmissionMusterRollEntryRow[]> =
  {
    "muster-001": [
      { id: "entry-m001-1", memberName: "Suresh Kumar", present: true },
      { id: "entry-m001-2", memberName: "Anil Mehta", present: true },
      { id: "entry-m001-3", memberName: "Ramesh Patel", present: false, remark: "On leave" },
      { id: "entry-m001-4", memberName: "Vikram Singh", present: true },
      { id: "entry-m001-5", memberName: "Mohammed Ali", present: true },
    ],
    "muster-002": [
      { id: "entry-m002-1", memberName: "Suresh Kumar", present: true },
      { id: "entry-m002-2", memberName: "Anil Mehta", present: false, remark: "Medical leave" },
      { id: "entry-m002-3", memberName: "Ramesh Patel", present: true },
      { id: "entry-m002-4", memberName: "Vikram Singh", present: true },
      { id: "entry-m002-5", memberName: "Sunita Devi", present: true },
    ],
    "muster-003": [
      { id: "entry-m003-1", memberName: "Night Guard A", present: true },
      { id: "entry-m003-2", memberName: "Night Guard B", present: true },
      { id: "entry-m003-3", memberName: "Kitchen Staff C", present: false, remark: "Shift swap pending" },
      { id: "entry-m003-4", memberName: "Maintenance D", present: true },
    ],
  }

function emptyIfNotSub0005<T>(submissionNo: string, data: T): T | [] {
  return submissionNo === "SUB-0005" ? data : []
}

export function getSubmissionMusterRolls(
  submissionNo: string,
): SubmissionMusterRollRow[] {
  const fallbackItems = emptyIfNotSub0005(submissionNo, SUB_0005_MUSTER_ROLLS)
  return mergeFreshSubmissionSectionItems(
    submissionNo,
    "muster-roll-records",
    fallbackItems,
  )
}

export function getSubmissionMusterRollById(
  submissionNo: string,
  musterRollId: string,
): SubmissionMusterRollRow | undefined {
  return getSubmissionMusterRolls(submissionNo).find(
    (item) => item.id === musterRollId,
  )
}

export function getSubmissionMusterRollEntries(
  submissionNo: string,
  musterRollId: string,
): SubmissionMusterRollEntryRow[] {
  if (submissionNo !== "SUB-0005") {
    return []
  }
  return SUB_0005_MUSTER_ROLL_ENTRIES[musterRollId] ?? []
}

export function createEmptySubmissionMusterRoll(
  sequence: number,
): SubmissionMusterRollRow {
  return {
    id: `muster-${sequence}`,
    code: `MR-${sequence}`,
    dateLabel: "",
    shift: "morning",
    presentCount: 0,
    absentCount: 0,
    issueCount: 0,
    remark: "",
    images: [],
  }
}
