export const ACTIVITY_CATEGORIES = [
  "all",
  "submissions",
  "issues",
  "reviews_approvals",
  "updates",
  "system_events",
] as const

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number]

export type ActivityEventType =
  | "submission"
  | "issue"
  | "approval"
  | "rejection"
  | "update"
  | "system"

export type CampActivityEvent = {
  id: string
  category: Exclude<ActivityCategory, "all">
  type: ActivityEventType
  title: string
  actor: string
  timestamp: string
}

export type CampActivityData = {
  events: CampActivityEvent[]
}
