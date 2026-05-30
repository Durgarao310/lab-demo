/** Mock per-camp active issue counts until issue APIs are wired. */
export const MOCK_ACTIVE_ISSUES_BY_CAMP_ID: Record<string, number> = {
  "camp-1": 3,
  "camp-2": 7,
  "camp-3": 0,
  "camp-4": 12,
  "camp-5": 1,
  "camp-6": 5,
}

export function getMockActiveIssues(campId: string): number {
  return MOCK_ACTIVE_ISSUES_BY_CAMP_ID[campId] ?? 0
}
