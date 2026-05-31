import {
  INITIAL_CONTRACTORS,
  INITIAL_PGMCS,
  INITIAL_PMCS,
} from "@/modules/admin/data/initial-admin-data"

export type OrganizationOption = {
  id: string
  name: string
}

export const MOCK_CONTRACTORS: OrganizationOption[] = INITIAL_CONTRACTORS.map(
  ({ id, name }) => ({ id, name }),
)

export const MOCK_PMCS: OrganizationOption[] = INITIAL_PMCS.map(({ id, name }) => ({
  id,
  name,
}))

export const MOCK_PGMCS: OrganizationOption[] = INITIAL_PGMCS.map(({ id, name }) => ({
  id,
  name,
}))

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

export function toOrganizationOptions(
  items: Array<{ id: string; name: string }>,
): OrganizationOption[] {
  return items.map(({ id, name }) => ({ id, name }))
}
