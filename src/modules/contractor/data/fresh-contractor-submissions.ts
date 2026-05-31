import {
  registerFreshSubmission,
  resetFreshSubmissionRegistry,
} from "@/modules/camp-management/data/fresh-submission-registry"
import {
  resetFreshSubmissionDataStore,
  seedFreshSubmissionBlocks,
} from "@/modules/camp-management/data/fresh-submission-data-store"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"

const FRESH_CONTRACTOR_SUBMISSIONS_KEY = "contractor-fresh-submissions"

type CreateFreshContractorSubmissionOptions = {
  campId: string
  contractorName: string
  visibleSubmissions: CampSubmission[]
}

const freshSubmissionsByCampId = new Map<string, CampSubmission[]>()
let didHydrateFreshContractorSubmissions = false

function parseSubmissionNumber(submissionNo: string) {
  const value = Number(submissionNo.replace(/^SUB-0*/i, ""))
  return Number.isFinite(value) ? value : 0
}

function getNextSubmissionNumber(visibleSubmissions: CampSubmission[]) {
  const maxNumber = visibleSubmissions.reduce((max, submission) => {
    return Math.max(max, parseSubmissionNumber(submission.submissionNo))
  }, 0)

  return `SUB-${String(maxNumber + 1).padStart(4, "0")}`
}

function readFreshContractorSubmissions() {
  if (typeof window === "undefined") {
    return undefined
  }

  const raw = window.sessionStorage.getItem(FRESH_CONTRACTOR_SUBMISSIONS_KEY)
  if (!raw) {
    return undefined
  }

  try {
    const parsed = JSON.parse(raw) as Record<string, CampSubmission[]>
    if (!parsed || typeof parsed !== "object") {
      return undefined
    }
    return parsed
  } catch {
    return undefined
  }
}

function persistFreshContractorSubmissions() {
  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.setItem(
    FRESH_CONTRACTOR_SUBMISSIONS_KEY,
    JSON.stringify(Object.fromEntries(freshSubmissionsByCampId.entries())),
  )
}

function ensureFreshContractorSubmissionsHydrated() {
  if (didHydrateFreshContractorSubmissions) {
    return
  }

  didHydrateFreshContractorSubmissions = true
  const storedSubmissions = readFreshContractorSubmissions()
  if (!storedSubmissions) {
    return
  }

  for (const [campId, submissions] of Object.entries(storedSubmissions)) {
    const normalizedSubmissions = Array.isArray(submissions) ? submissions : []
    freshSubmissionsByCampId.set(campId, normalizedSubmissions)

    for (const submission of normalizedSubmissions) {
      registerFreshSubmission(submission.submissionNo, campId, submission.id)
      seedFreshSubmissionBlocks(submission.submissionNo)
    }
  }
}

export function createFreshContractorSubmission(
  options: CreateFreshContractorSubmissionOptions,
): CampSubmission {
  ensureFreshContractorSubmissionsHydrated()

  const submissionNo = getNextSubmissionNumber(options.visibleSubmissions)
  const draft: CampSubmission = {
    id: `sub-${crypto.randomUUID().slice(0, 8)}`,
    submissionNo,
    version: "V1",
    submittedByName: options.contractorName,
    submittedByRole: "Contractor",
    submittedAt: new Date().toISOString(),
    status: "draft",
    issueCount: 0,
  }

  const freshSubmissions = freshSubmissionsByCampId.get(options.campId) ?? []
  freshSubmissionsByCampId.set(options.campId, [draft, ...freshSubmissions])

  registerFreshSubmission(submissionNo, options.campId, draft.id)
  seedFreshSubmissionBlocks(submissionNo)
  persistFreshContractorSubmissions()

  return draft
}

export function getFreshContractorSubmissions(campId: string) {
  ensureFreshContractorSubmissionsHydrated()
  return freshSubmissionsByCampId.get(campId) ?? []
}

export function resetFreshContractorSubmissions() {
  freshSubmissionsByCampId.clear()
  resetFreshSubmissionRegistry()
  resetFreshSubmissionDataStore()
  didHydrateFreshContractorSubmissions = false

  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.removeItem(FRESH_CONTRACTOR_SUBMISSIONS_KEY)
}
