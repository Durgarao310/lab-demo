import { DEFAULT_SUBMISSION_SECTION_SLUG } from "@/modules/camp-management/config/submission-section-routes.config"

export type CampRoutePaths = {
  campsListPath: string
  campDetailsPath: (campId: string) => string
  submissionDetailsSectionPath: (
    campId: string,
    submissionId: string,
    sectionSlug?: string,
  ) => string
  submissionDetailsPath: (campId: string, submissionId: string) => string
}

export const CAMP_MANAGEMENT_PATH = "/camp-management"

export const CAMP_MANAGEMENT_ROUTE_PATHS: CampRoutePaths = {
  campsListPath: CAMP_MANAGEMENT_PATH,
  campDetailsPath: (campId) => `${CAMP_MANAGEMENT_PATH}/${campId}`,
  submissionDetailsSectionPath: (campId, submissionId, sectionSlug) =>
    `${CAMP_MANAGEMENT_PATH}/${campId}/submissions/${submissionId}/${sectionSlug ?? DEFAULT_SUBMISSION_SECTION_SLUG}`,
  submissionDetailsPath: (campId, submissionId) =>
    `${CAMP_MANAGEMENT_PATH}/${campId}/submissions/${submissionId}/${DEFAULT_SUBMISSION_SECTION_SLUG}`,
}

export function campDetailsPath(campId: string) {
  return CAMP_MANAGEMENT_ROUTE_PATHS.campDetailsPath(campId)
}

export function submissionDetailsSectionPath(
  campId: string,
  submissionId: string,
  sectionSlug: string = DEFAULT_SUBMISSION_SECTION_SLUG,
) {
  return CAMP_MANAGEMENT_ROUTE_PATHS.submissionDetailsSectionPath(
    campId,
    submissionId,
    sectionSlug,
  )
}

/** @deprecated Use submissionDetailsSectionPath with an explicit section slug. */
export function submissionDetailsPath(campId: string, submissionId: string) {
  return CAMP_MANAGEMENT_ROUTE_PATHS.submissionDetailsPath(campId, submissionId)
}
