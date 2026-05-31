import type { CampRoutePaths } from "@/modules/camp-management/routes"
import { DEFAULT_SUBMISSION_SECTION_SLUG } from "@/modules/camp-management/config/submission-section-routes.config"

export const CONTRACTOR_ROOT = "/contractor"
export const CONTRACTOR_DASHBOARD_PATH = `${CONTRACTOR_ROOT}/dashboard`
export const CONTRACTOR_CAMPS_BASE_PATH = `${CONTRACTOR_ROOT}/camps`

/** Mock contractor org id for John Contractor (L&T). */
export const MOCK_CONTRACTOR_ORG_ID = "ctr-lt"

const CONTRACTOR_SUBMISSION_ENTRY_PATH = (
  campId: string,
  submissionId: string,
) => `${CONTRACTOR_CAMPS_BASE_PATH}/${campId}/submissions/${submissionId}`

export const CONTRACTOR_CAMP_ROUTE_PATHS: CampRoutePaths = {
  campsListPath: CONTRACTOR_DASHBOARD_PATH,
  campDetailsPath: (campId) => `${CONTRACTOR_CAMPS_BASE_PATH}/${campId}`,
  submissionDetailsSectionPath: (campId, submissionId, sectionSlug) =>
    `${CONTRACTOR_CAMPS_BASE_PATH}/${campId}/submissions/${submissionId}/${sectionSlug ?? DEFAULT_SUBMISSION_SECTION_SLUG}`,
  submissionDetailsPath: (campId, submissionId) =>
    CONTRACTOR_SUBMISSION_ENTRY_PATH(campId, submissionId),
}

export function contractorCampDetailsPath(campId: string) {
  return CONTRACTOR_CAMP_ROUTE_PATHS.campDetailsPath(campId)
}

export function contractorSubmissionDetailsPath(
  campId: string,
  submissionId: string,
) {
  return CONTRACTOR_CAMP_ROUTE_PATHS.submissionDetailsPath(campId, submissionId)
}
