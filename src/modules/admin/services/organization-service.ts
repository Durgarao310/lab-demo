import type { Organization, OrganizationKind } from "@/types/organization"
import type { OrganizationFormValues } from "@/modules/admin/config/organization-form.config"

function createId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
}

function timestamp() {
  return new Date().toISOString()
}

export function createOrganizationRecord(
  values: OrganizationFormValues,
): Organization {
  const now = timestamp()

  return {
    id: createId("org"),
    name: values.name,
    contactPerson: {
      name: values.contactPerson.name,
      mobileNumber: values.contactPerson.mobileNumber,
      email: values.contactPerson.email || undefined,
      designation: values.contactPerson.designation || undefined,
    },
    status: values.status,
    createdAt: now,
    updatedAt: now,
  }
}

export function updateOrganizationRecord(
  existing: Organization,
  values: OrganizationFormValues,
): Organization {
  return {
    ...existing,
    name: values.name,
    contactPerson: {
      name: values.contactPerson.name,
      mobileNumber: values.contactPerson.mobileNumber,
      email: values.contactPerson.email || undefined,
      designation: values.contactPerson.designation || undefined,
    },
    status: values.status,
    updatedAt: timestamp(),
  }
}

export function organizationToFormValues(
  org: Organization,
): OrganizationFormValues {
  return {
    name: org.name,
    status: org.status,
    contactPerson: {
      name: org.contactPerson.name,
      mobileNumber: org.contactPerson.mobileNumber,
      email: org.contactPerson.email ?? "",
      designation: org.contactPerson.designation ?? "",
    },
  }
}

export type OrganizationStore = Record<OrganizationKind, Organization[]>

export function getOrganizationsByKind(
  store: OrganizationStore,
  kind: OrganizationKind,
): Organization[] {
  return store[kind]
}

export function upsertOrganizationInStore(
  store: OrganizationStore,
  kind: OrganizationKind,
  org: Organization,
): OrganizationStore {
  const exists = store[kind].some((item) => item.id === org.id)

  return {
    ...store,
    [kind]: exists
      ? store[kind].map((item) => (item.id === org.id ? org : item))
      : [org, ...store[kind]],
  }
}

export function removeOrganizationFromStore(
  store: OrganizationStore,
  kind: OrganizationKind,
  orgId: string,
): OrganizationStore {
  return {
    ...store,
    [kind]: store[kind].filter((item) => item.id !== orgId),
  }
}

export function nameMapFromOrganizations(organizations: Organization[]) {
  return Object.fromEntries(
    organizations.map((item) => [item.id, item.name]),
  ) as Record<string, string>
}
