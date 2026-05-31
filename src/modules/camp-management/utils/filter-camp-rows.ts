import type { CampListRow } from "@/types/camp"

export function filterCampRows(
  rows: CampListRow[],
  query: string,
): CampListRow[] {
  const normalized = query.trim().toLowerCase()

  if (!normalized) {
    return rows
  }

  return rows.filter((row) =>
    [
      row.name,
      row.code,
      row.zone,
      row.village,
      row.contractorName,
      row.status,
    ].some((value) => value?.toLowerCase().includes(normalized)),
  )
}
