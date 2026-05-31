import type { ContactPerson } from "@/types/shared"

export const ORGANIZATION_STATUSES = ["active", "inactive"] as const

export type OrganizationStatus = (typeof ORGANIZATION_STATUSES)[number]

export type OrganizationKind = "contractor" | "pmc" | "pgmc"

export type Organization = {
  id: string
  name: string
  contactPerson: ContactPerson
  status: OrganizationStatus
  createdAt: string
  updatedAt: string
}

export type OrganizationListRow = Organization & {
  contactName: string
  contactMobile: string
  contactEmail: string
}

export function toOrganizationListRow(org: Organization): OrganizationListRow {
  return {
    ...org,
    contactName: org.contactPerson.name,
    contactMobile: org.contactPerson.mobileNumber,
    contactEmail: org.contactPerson.email ?? "",
  }
}
