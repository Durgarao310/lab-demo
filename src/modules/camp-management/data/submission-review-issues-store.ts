import type { CampIssue, IssueRaisedBy } from "@/modules/camp-management/types/camp-issues"

const REVIEW_ISSUES_STORE_KEY = "submission-review-issues-store"

type ReviewIssuesState = Record<string, CampIssue[]>

const reviewIssuesBySubmissionNo = new Map<string, CampIssue[]>()
let didHydrateReviewIssues = false
let nextIssueSequence = 1000

function readReviewIssuesStore(): ReviewIssuesState | undefined {
  if (typeof window === "undefined") {
    return undefined
  }

  const raw = window.sessionStorage.getItem(REVIEW_ISSUES_STORE_KEY)
  if (!raw) {
    return undefined
  }

  try {
    const parsed = JSON.parse(raw) as ReviewIssuesState
    if (!parsed || typeof parsed !== "object") {
      return undefined
    }
    return parsed
  } catch {
    return undefined
  }
}

function persistReviewIssuesStore() {
  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.setItem(
    REVIEW_ISSUES_STORE_KEY,
    JSON.stringify(Object.fromEntries(reviewIssuesBySubmissionNo.entries())),
  )
}

function ensureReviewIssuesHydrated() {
  if (didHydrateReviewIssues) {
    return
  }

  didHydrateReviewIssues = true
  const stored = readReviewIssuesStore()
  if (!stored) {
    return
  }

  for (const [submissionNo, issues] of Object.entries(stored)) {
    reviewIssuesBySubmissionNo.set(
      submissionNo,
      Array.isArray(issues) ? issues : [],
    )
  }

  const maxSequence = Array.from(reviewIssuesBySubmissionNo.values())
    .flat()
    .reduce((max, issue) => {
      const value = Number(issue.issueId.replace(/^ISS-0*/i, ""))
      return Number.isFinite(value) ? Math.max(max, value) : max
    }, 0)

  if (maxSequence >= nextIssueSequence) {
    nextIssueSequence = maxSequence + 1
  }
}

export function buildFieldSection(
  sectionGroup: string,
  recordName: string,
  fieldLabel: string,
) {
  return `${sectionGroup} / ${recordName} / ${fieldLabel}`
}

export function mergeReviewIssues(
  fallbackIssues: CampIssue[],
  submissionNo: string,
  fieldSection?: string,
): CampIssue[] {
  ensureReviewIssuesHydrated()
  const reviewIssues = reviewIssuesBySubmissionNo.get(submissionNo) ?? []
  const merged = [...fallbackIssues, ...reviewIssues]

  if (!fieldSection) {
    return merged
  }

  return merged.filter((issue) => issue.fieldSection === fieldSection)
}

export function mergeRecordReviewIssues(
  fallbackIssues: CampIssue[],
  submissionNo: string,
  recordPrefix?: string,
): CampIssue[] {
  ensureReviewIssuesHydrated()
  const reviewIssues = reviewIssuesBySubmissionNo.get(submissionNo) ?? []
  const scopedReview = recordPrefix
    ? reviewIssues.filter((issue) => issue.fieldSection.startsWith(recordPrefix))
    : reviewIssues

  return [...fallbackIssues, ...scopedReview]
}

export function getReviewIssues(submissionNo: string, fieldSection?: string) {
  return mergeReviewIssues([], submissionNo, fieldSection)
}

export type CreateReviewIssueInput = {
  submissionNo: string
  submissionVersion: string
  fieldSection: string
  description: string
  priority: CampIssue["priority"]
  raisedBy: IssueRaisedBy
}

export function addReviewIssue(input: CreateReviewIssueInput): CampIssue {
  ensureReviewIssuesHydrated()

  const now = new Date().toISOString()
  const issue: CampIssue = {
    id: `review-issue-${crypto.randomUUID().slice(0, 8)}`,
    issueId: `ISS-${String(nextIssueSequence++).padStart(4, "0")}`,
    submissionNo: input.submissionNo,
    submissionVersion: input.submissionVersion,
    fieldSection: input.fieldSection,
    description: input.description,
    raisedBy: input.raisedBy,
    raisedAt: now,
    status: "OPEN",
    priority: input.priority,
    section: input.fieldSection.split("/")[0]?.trim(),
    field: input.fieldSection.split("/").at(-1)?.trim(),
    comments: [],
    attachments: [],
    contractorResponses: [],
    history: [
      {
        id: crypto.randomUUID(),
        type: "ISSUE_RAISED",
        createdAt: now,
        createdByRole:
          input.raisedBy === "PMC"
            ? "PMC"
            : input.raisedBy === "PGMC"
              ? "PGMC"
              : input.raisedBy === "Authority"
                ? "AUTHORITY"
                : "CONTRACTOR",
        toStatus: "OPEN",
      },
    ],
    verifications: {
      pmc: { stage: "PMC", status: "WAITING" },
      pgmc: { stage: "PGMC", status: "WAITING" },
      authority: { stage: "AUTHORITY", status: "WAITING" },
    },
  }

  const existing = reviewIssuesBySubmissionNo.get(input.submissionNo) ?? []
  reviewIssuesBySubmissionNo.set(input.submissionNo, [...existing, issue])
  persistReviewIssuesStore()

  return issue
}

export function resetReviewIssuesStore() {
  reviewIssuesBySubmissionNo.clear()
  didHydrateReviewIssues = false
  nextIssueSequence = 1000

  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.removeItem(REVIEW_ISSUES_STORE_KEY)
}

export type FieldIssueContext = {
  fieldLabel: string
  fieldSection: string
  sectionGroup: string
  recordName: string
}
