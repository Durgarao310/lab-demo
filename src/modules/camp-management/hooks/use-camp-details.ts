import { useCampContext } from "@/modules/camp/providers/camp-provider"
import { CampNotFoundError } from "@/modules/camp/services/camp-service"
import { getCampDetailsEnrichment } from "@/modules/camp-management/data/mock-camp-details-data"
import {
  buildCampDetailsViewModel,
  type CampDetailsViewModel,
} from "@/modules/camp-management/types/camp-details"
import { useEffect, useState } from "react"

type CampDetailsState =
  | { status: "idle" | "loading" }
  | { status: "success"; data: CampDetailsViewModel }
  | { status: "not-found" }
  | { status: "error"; message: string }

export function useCampDetails(campId: string | undefined) {
  const { getCampById } = useCampContext()
  const [state, setState] = useState<CampDetailsState>({ status: "idle" })

  useEffect(() => {
    if (!campId) {
      setState({ status: "not-found" })
      return
    }

    let cancelled = false

    setState({ status: "loading" })

    void getCampById(campId)
      .then((camp) => {
        if (cancelled) {
          return
        }

        const enrichment = getCampDetailsEnrichment(camp)

        setState({
          status: "success",
          data: buildCampDetailsViewModel(camp, enrichment),
        })
      })
      .catch((error: unknown) => {
        if (cancelled) {
          return
        }

        if (error instanceof CampNotFoundError) {
          setState({ status: "not-found" })
          return
        }

        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Unable to load camp details.",
        })
      })

    return () => {
      cancelled = true
    }
  }, [campId, getCampById])

  return state
}

export type { CampDetailsViewModel }
