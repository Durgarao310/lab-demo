export type OrganizationOption = {
  id: string
  name: string
}

export const MOCK_CONTRACTORS: OrganizationOption[] = [
  { id: "ctr-lt", name: "L&T Construction" },
  { id: "ctr-gvk", name: "GVK Infra" },
  { id: "ctr-sp", name: "Shapoorji Pallonji" },
  { id: "ctr-meil", name: "Megha Engineering" },
  { id: "ctr-ncc", name: "NCC Limited" },
]

export const MOCK_PMCS: OrganizationOption[] = [
  { id: "pmc-apcrda", name: "APCRDA PMC" },
  { id: "pmc-infra", name: "Infra Solutions PMC" },
  { id: "pmc-urban", name: "Urban Development PMC" },
]

export const MOCK_PGMCS: OrganizationOption[] = [
  { id: "pgmc-alpha", name: "Alpha PGMC" },
  { id: "pgmc-beta", name: "Beta PGMC" },
  { id: "pgmc-gamma", name: "Gamma PGMC" },
]

export const CONTRACTOR_NAME_BY_ID = Object.fromEntries(
  MOCK_CONTRACTORS.map((item) => [item.id, item.name]),
) as Record<string, string>

export const PMC_NAME_BY_ID = Object.fromEntries(
  MOCK_PMCS.map((item) => [item.id, item.name]),
) as Record<string, string>

export const PGMC_NAME_BY_ID = Object.fromEntries(
  MOCK_PGMCS.map((item) => [item.id, item.name]),
) as Record<string, string>

export function toSelectOptions(items: OrganizationOption[]) {
  return items.map((item) => ({ label: item.name, value: item.id }))
}
