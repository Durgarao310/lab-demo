import type { Camp } from "@/types/camp"
import type { AddCampFormValues } from "@/modules/dashboard/add-camp-form.config"
import { createCampFromForm } from "@/modules/camp/utils/create-camp"
import { mockCamps } from "@/modules/camp/data/mock-camps"

const CAMP_LOOKUP_DELAY_MS = 350

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export class CampNotFoundError extends Error {
  constructor(campId: string) {
    super(`Camp not found: ${campId}`)
    this.name = "CampNotFoundError"
  }
}

export async function fetchCampById(
  camps: Camp[],
  campId: string,
): Promise<Camp> {
  await delay(CAMP_LOOKUP_DELAY_MS)

  const camp = camps.find((item) => item.id === campId)

  if (!camp) {
    throw new CampNotFoundError(campId)
  }

  return camp
}

export function createCampRecord(values: AddCampFormValues): Camp {
  return createCampFromForm(values)
}

export function getInitialCamps(): Camp[] {
  return mockCamps
}
