import type { AppUser } from "@/types/app-user"
import type { OrganizationKind } from "@/types/organization"
import type { AppUserFormValues } from "@/modules/admin/config/user-form.config"

function normalizeOrganizationKind(
  value: AppUserFormValues["organizationKind"],
): OrganizationKind | undefined {
  if (!value) return undefined
  return value
}

function createId() {
  return `usr-${crypto.randomUUID().slice(0, 8)}`
}

function timestamp() {
  return new Date().toISOString()
}

export function createAppUserRecord(values: AppUserFormValues): AppUser {
  const now = timestamp()

  return {
    id: createId(),
    name: values.name,
    email: values.email,
    mobileNumber: values.mobileNumber,
    role: values.role,
    status: values.status,
    organizationId: values.organizationId || undefined,
    organizationKind: normalizeOrganizationKind(values.organizationKind),
    createdAt: now,
    updatedAt: now,
  }
}

export function updateAppUserRecord(
  existing: AppUser,
  values: AppUserFormValues,
): AppUser {
  return {
    ...existing,
    name: values.name,
    email: values.email,
    mobileNumber: values.mobileNumber,
    role: values.role,
    status: values.status,
    organizationId: values.organizationId || undefined,
    organizationKind: normalizeOrganizationKind(values.organizationKind),
    updatedAt: timestamp(),
  }
}

export function appUserToFormValues(user: AppUser): AppUserFormValues {
  return {
    name: user.name,
    email: user.email,
    mobileNumber: user.mobileNumber,
    role: user.role,
    status: user.status,
    organizationId: user.organizationId ?? "",
    organizationKind: user.organizationKind ?? "",
  }
}
