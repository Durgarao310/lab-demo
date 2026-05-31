import type { OrganizationKind } from "@/types/organization"

export const APP_USER_ROLES = [
  "SUPER_ADMIN",
  "AUTHORITY",
  "CONTRACTOR",
  "PMC",
  "PGMC",
] as const

export type AppUserRole = (typeof APP_USER_ROLES)[number]

export const APP_USER_STATUSES = ["active", "inactive", "pending"] as const

export type AppUserStatus = (typeof APP_USER_STATUSES)[number]

export type AppUser = {
  id: string
  name: string
  email: string
  mobileNumber: string
  role: AppUserRole
  status: AppUserStatus
  organizationId?: string
  organizationKind?: OrganizationKind
  createdAt: string
  updatedAt: string
}

export type AppUserListRow = AppUser & {
  organizationLabel: string
}
