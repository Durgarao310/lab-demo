export const CAMP_MANAGEMENT_PATH = "/camp-management"

export function campDetailsPath(campId: string) {
  return `${CAMP_MANAGEMENT_PATH}/${campId}`
}

export function submissionDetailsPath(campId: string, submissionId: string) {
  return `${campDetailsPath(campId)}/submissions/${submissionId}`
}
