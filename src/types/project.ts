export const PROJECT_STATUSES = ["active", "inactive", "planning"] as const

export type ProjectStatus = (typeof PROJECT_STATUSES)[number]

export type Project = {
  id: string
  name: string
  code: string
  description?: string
  zone?: string
  status: ProjectStatus
  createdAt: string
  updatedAt: string
}
