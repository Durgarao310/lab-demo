import type {
  AreaDimensions,
  BorderSide,
  ContactPerson,
  GeoPoint,
  Landmark,
} from "@/types/shared"

export const CAMP_STATUSES = [
  "active",
  "inactive",
  "under_construction",
] as const

export type CampStatus = (typeof CAMP_STATUSES)[number]

export interface Camp {
  id: string
  name: string
  code?: string
  location: GeoPoint
  zone: string
  village: string
  contractor: string
  pmc: string[]
  pgmc: string[]
  contactPerson: ContactPerson
  isAuthorised: boolean
  documentURL?: string
  area: AreaDimensions
  borders: BorderSide[]
  landmarks?: Landmark[]
  status?: CampStatus
  createdBy?: string
  updatedBy?: string
  createdAt?: string
  updatedAt?: string
}

export type CampListRow = {
  id: string
  name: string
  code?: string
  zone: string
  village: string
  contractorName: string
  activeIssues: number
  isAuthorised: boolean
  status?: CampStatus
  updatedAt?: string
}

export function toCampListRow(
  camp: Camp,
  contractorNames: Record<string, string>,
  activeIssues = 0,
): CampListRow {
  return {
    id: camp.id,
    name: camp.name,
    code: camp.code,
    zone: camp.zone,
    village: camp.village,
    contractorName: contractorNames[camp.contractor] ?? camp.contractor,
    activeIssues,
    isAuthorised: camp.isAuthorised,
    status: camp.status,
    updatedAt: camp.updatedAt,
  }
}

export function formatGeoPoint(location: GeoPoint): string {
  return `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
}

export const DEFAULT_CAMP_BORDERS: BorderSide[] = [
  { direction: "north", description: "Not specified" },
  { direction: "south", description: "Not specified" },
  { direction: "east", description: "Not specified" },
  { direction: "west", description: "Not specified" },
]
