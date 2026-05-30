import type { BorderSide, Landmark } from "@/types/shared"
import type { Camp } from "@/types/camp"
import type { AddCampFormValues } from "@/modules/dashboard/add-camp-form.config"

export function bordersFromForm(
  borders: AddCampFormValues["borders"],
): BorderSide[] {
  return borders.map((item) => ({
    direction: item.direction,
    description: item.description.trim(),
  }))
}

export function landmarksFromForm(
  landmarks: AddCampFormValues["landmarks"],
): Landmark[] | undefined {
  const entries = landmarks
    .filter((item) => item.name.trim().length > 0)
    .map((item) => ({
      name: item.name.trim(),
      description: item.description?.trim() || undefined,
    }))

  return entries.length > 0 ? entries : undefined
}

export function createCampFromForm(values: AddCampFormValues): Camp {
  const now = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    name: values.name,
    code: values.code || undefined,
    location: values.location,
    zone: values.zone,
    village: values.village,
    contractor: values.contractor,
    pmc: values.pmc,
    pgmc: values.pgmc,
    contactPerson: {
      name: values.contactPerson.name,
      mobileNumber: values.contactPerson.mobileNumber,
      email: values.contactPerson.email || undefined,
      designation: values.contactPerson.designation || undefined,
    },
    isAuthorised: values.isAuthorised,
    documentURL: values.documentURL || undefined,
    area: {
      totalAreaSqFt: values.area.totalAreaSqFt,
      length: values.area.length,
      width: values.area.width,
      unit: values.area.unit,
    },
    borders: bordersFromForm(values.borders),
    landmarks: landmarksFromForm(values.landmarks),
    status: values.status,
    createdBy: "super-admin-1",
    updatedBy: "super-admin-1",
    createdAt: now,
    updatedAt: now,
  }
}
