const CREATE_LABELS: Record<string, string> = {
  "accommodation-blocks": "block",
  "accommodation-rooms": "room",
  "boards-boards": "board",
  "sanitation-toilets": "toilet",
  "sanitation-bathrooms": "bathroom",
  "sanitation-washing": "washing area",
  "food-cooking": "cooking area",
  "food-dining": "dining area",
  "safety-fire-points": "fire point",
  "safety-assembly-points": "assembly point",
  "safety-alert-system": "alert system",
  "safety-fencing": "fencing record",
  "utilities-ro-plant": "RO plant",
  "utilities-stp": "STP",
  "utilities-owc": "OWC",
  "utilities-generator": "generator room",
  "medical-room": "medical room",
  "medical-doctor": "doctor",
  "medical-nurse": "nurse",
  "medical-first-aider": "first aider",
  "medical-ambulance": "ambulance",
  "security-cctv": "CCTV camera",
  "security-room": "security room",
  "other-creche": "creche",
  "other-pest-control": "pest control record",
  "waste-waste": "waste record",
  "muster-roll-records": "muster roll",
}

/**
 * The new contractor flow no longer relies on legacy in-page fresh record creation.
 * Keep these helpers as safe no-ops so legacy submission pages still render
 * without carrying the broken partial implementation forward.
 */
export function getFreshSubmissionSectionItems<T>(
  submissionNo: string,
  sectionId: string,
): T[] {
  void submissionNo
  void sectionId
  return []
}

export function getFreshSubmissionCreateLabel(sectionId: string) {
  return CREATE_LABELS[sectionId] ?? "record"
}

export function canCreateFreshSubmissionSection(sectionId: string) {
  void sectionId
  return false
}

export function createFreshSubmissionSectionRecord(
  submissionNo: string,
  sectionId: string,
) {
  void submissionNo
  void sectionId
  return
}

export function mergeFreshSubmissionSectionItems<T>(
  _submissionNo: string,
  _sectionId: string,
  fallbackItems: T[],
) {
  return fallbackItems
}
