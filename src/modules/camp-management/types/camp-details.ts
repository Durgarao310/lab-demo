import type { Camp } from "@/types/camp"

export type CampDetailsSummary = {
  totalSubmissions: number
  openIssues: number
  resolvedIssues: number
  pendingReviews: number
}

export type CampOrganizationContact = {
  name: string
  contactPerson: string
  phone: string
  email: string
}

export type CampProjectDetails = {
  name: string
  code: string
  location: string
}

export type CampExtendedProfile = {
  fullAddress: string
  establishedDate: string
  capacity: number
  currentOccupancy: number
  description: string
}

export type CampAuditMetadata = {
  createdByName: string
  createdAtLabel: string
  updatedByName: string
  updatedAtLabel: string
}

export type CampDetailsEnrichment = {
  summary: CampDetailsSummary
  project: CampProjectDetails
  contractor: CampOrganizationContact
  pmc: CampOrganizationContact
  pgmc: CampOrganizationContact
  profile: CampExtendedProfile
  audit: CampAuditMetadata
}

export type CampDetailsViewModel = {
  camp: Camp
  contractorName: string
  projectName: string
  summary: CampDetailsSummary
  project: CampProjectDetails
  contractor: CampOrganizationContact
  pmc: CampOrganizationContact
  pgmc: CampOrganizationContact
  profile: CampExtendedProfile
  audit: CampAuditMetadata
}

export function buildCampDetailsViewModel(
  camp: Camp,
  enrichment: CampDetailsEnrichment,
): CampDetailsViewModel {
  return {
    camp,
    contractorName: enrichment.contractor.name,
    projectName: enrichment.project.name,
    summary: enrichment.summary,
    project: enrichment.project,
    contractor: enrichment.contractor,
    pmc: enrichment.pmc,
    pgmc: enrichment.pgmc,
    profile: enrichment.profile,
    audit: enrichment.audit,
  }
}
