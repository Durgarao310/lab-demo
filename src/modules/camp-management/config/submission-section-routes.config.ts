import type { SubmissionSectionNavItem } from "@/modules/camp-management/types/submission-details-page"

/** URL slug for each leaf section (single source of truth for routing). */
export const SUBMISSION_SECTION_SLUG_BY_ID: Record<string, string> = {
  "camp-details-camp": "camp-details",
  "accommodation-blocks": "blocks",
  "accommodation-rooms": "rooms",
  boards: "boards",
  "sanitation-toilets": "toilets",
  "sanitation-bathrooms": "bathrooms",
  "sanitation-washing": "washing-areas",
  "food-cooking": "cooking",
  "food-dining": "dining",
  "safety-fire-points": "fire-points",
  "safety-assembly-points": "assembly-points",
  "safety-alert-system": "alert-system",
  "safety-fencing": "fencing",
  utilities: "utilities",
  "utilities-ro-plant": "ro-plant",
  "utilities-stp": "stp",
  "utilities-owc": "owc",
  "utilities-generator": "generator",
  medical: "medical",
  "medical-room": "medical-room",
  "medical-doctor": "doctor",
  "medical-nurse": "nurse",
  "medical-first-aider": "first-aider",
  "medical-ambulance": "ambulance",
  "security-cctv": "cctv",
  "security-room": "security-room",
  "other-facilities": "other-facilities",
  "other-creche": "creche",
  "other-pest-control": "pest-control",
  "waste-waste": "waste",
  "muster-roll-records": "muster-roll",
}

export const SUBMISSION_SECTION_ID_BY_SLUG: Record<string, string> =
  Object.fromEntries(
    Object.entries(SUBMISSION_SECTION_SLUG_BY_ID).map(([id, slug]) => [
      slug,
      id,
    ]),
  )

export const DEFAULT_SUBMISSION_SECTION_SLUG = "blocks"

export const SUBMISSION_SECTION_SLUGS = Object.values(
  SUBMISSION_SECTION_SLUG_BY_ID,
)

export function isValidSubmissionSectionSlug(
  slug: string | undefined,
): slug is string {
  return Boolean(slug && slug in SUBMISSION_SECTION_ID_BY_SLUG)
}

export function submissionSectionSlugToId(slug: string): string | undefined {
  return SUBMISSION_SECTION_ID_BY_SLUG[slug]
}

export function submissionSectionIdToSlug(sectionId: string): string | undefined {
  return SUBMISSION_SECTION_SLUG_BY_ID[sectionId]
}

export function findParentSectionId(
  items: SubmissionSectionNavItem[],
  leafSectionId: string,
): string | undefined {
  for (const item of items) {
    if (item.children?.some((child) => child.id === leafSectionId)) {
      return item.id
    }
  }
  return undefined
}

export function findParentSectionIdFromSlug(
  items: SubmissionSectionNavItem[],
  slug: string,
): string | undefined {
  const sectionId = submissionSectionSlugToId(slug)
  if (!sectionId) {
    return undefined
  }
  return findParentSectionId(items, sectionId)
}

export function attachSectionSlugs(
  items: SubmissionSectionNavItem[],
): SubmissionSectionNavItem[] {
  return items.map((item) => ({
    ...item,
    slug: item.slug ?? submissionSectionIdToSlug(item.id),
    children: item.children?.map((child) => ({
      ...child,
      slug: submissionSectionIdToSlug(child.id) ?? child.slug,
    })),
  }))
}
