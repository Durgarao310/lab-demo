import {
  registerFreshSubmission,
  resetFreshSubmissionRegistry,
} from "@/modules/camp-management/data/fresh-submission-registry"
import {
  resetFreshSubmissionDataStore,
  seedFreshSubmissionBlocks,
} from "@/modules/camp-management/data/fresh-submission-data-store"
import type { CampSubmission } from "@/modules/camp-management/types/camp-submissions"
import { mockCamps } from "@/modules/camp/data/mock-camps"
import { CONTRACTOR_NAME_BY_ID } from "@/modules/camp/data/organizations"
import { MOCK_CONTRACTOR_ORG_ID } from "@/modules/contractor/routes"

const FRESH_CONTRACTOR_SUBMISSIONS_KEY = "contractor-fresh-submissions"
const DEFAULT_SEED_CAMP_ID = "camp-1"

/** Keep in sync with mock-camp-submissions-data SUBMISSION_COUNT_BY_CAMP. */
const BASE_SUBMISSION_COUNT_BY_CAMP: Record<string, number> = {
  "camp-1": 5,
  "camp-2": 3,
  "camp-3": 9,
  "camp-4": 11,
  "camp-5": 2,
  "camp-6": 6,
}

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

function getVisibleBaseSubmissions(contractorId = MOCK_CONTRACTOR_ORG_ID) {
  return mockCamps
    .filter((camp) => camp.contractor === contractorId)
    .flatMap((camp) => {
      const count = BASE_SUBMISSION_COUNT_BY_CAMP[camp.id] ?? 3
      return Array.from({ length: count }, (_, index) => ({
        submissionNo: `SUB-${String(count - index).padStart(4, "0")}`,
      })) as CampSubmission[]
    })
}

function hasStoredFreshSubmissions() {
  return Array.from(freshSubmissionsByCampId.values()).some(
    (submissions) => submissions.length > 0,
  )
}

function seedDefaultFreshContractorSubmission() {
  const camp =
    mockCamps.find(
      (item) => item.id === DEFAULT_SEED_CAMP_ID && item.contractor === MOCK_CONTRACTOR_ORG_ID,
    ) ?? mockCamps.find((item) => item.contractor === MOCK_CONTRACTOR_ORG_ID)

  if (!camp) {
    return null
  }

  const contractorName =
    CONTRACTOR_NAME_BY_ID[camp.contractor] ?? camp.contractor

  return createFreshContractorSubmission({
    campId: camp.id,
    contractorName,
    visibleSubmissions: getVisibleBaseSubmissions(camp.contractor),
  })
}

function ensureFreshContractorSubmissionsHydrated() {
  if (didHydrateFreshContractorSubmissions) {
    return
  }

  didHydrateFreshContractorSubmissions = true
  const storedSubmissions = readFreshContractorSubmissions()
  if (storedSubmissions) {
    for (const [campId, submissions] of Object.entries(storedSubmissions)) {
      const normalizedSubmissions = Array.isArray(submissions) ? submissions : []
      freshSubmissionsByCampId.set(campId, normalizedSubmissions)

      for (const submission of normalizedSubmissions) {
        registerFreshSubmission(submission.submissionNo, campId, submission.id)
        seedFreshSubmissionBlocks(submission.submissionNo)
      }
    }
    return
  }

  seedDefaultFreshContractorSubmission()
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

/** Creates one default draft when no fresh submissions exist in session storage. */
export function seedFreshContractorSubmissionIfEmpty(): CampSubmission | null {
  ensureFreshContractorSubmissionsHydrated()
  if (hasStoredFreshSubmissions()) {
    return null
  }
  return seedDefaultFreshContractorSubmission()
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
