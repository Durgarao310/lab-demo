import { CONTRACTOR_NAME_BY_ID } from "@/modules/camp/data/organizations"
import { useCampContext } from "@/modules/camp/providers/camp-provider"
import { CampNotFoundError } from "@/modules/camp/services/camp-service"
import { getMockCampSubmissionsData } from "@/modules/camp-management/data/mock-camp-submissions-data"
import { getMockSubmissionDetailsPageData } from "@/modules/camp-management/data/mock-submission-details-page-data"
import type { SubmissionDetailsPageViewModel } from "@/modules/camp-management/types/submission-details-page"
import { useEffect, useState } from "react"

type SubmissionDetailsState =
  | { status: "idle" | "loading" }
  | { status: "success"; data: SubmissionDetailsPageViewModel }
  | { status: "not-found" }
  | { status: "error"; message: string }

export function useSubmissionDetails(
  campId: string | undefined,
  submissionId: string | undefined,
  options: { includeDraftSubmissions?: boolean } = {},
) {
  const { includeDraftSubmissions = false } = options
  const { getCampById } = useCampContext()
  const [state, setState] = useState<SubmissionDetailsState>({ status: "idle" })

  useEffect(() => {
    if (!campId || !submissionId) {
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

        const contractorName =
          CONTRACTOR_NAME_BY_ID[camp.contractor] ?? camp.contractor
        const submissions = getMockCampSubmissionsData(campId, contractorName, {
          includeDraftSubmissions,
        }).submissions
        const matched = submissions.find((item) => item.id === submissionId)

        if (!matched) {
          setState({ status: "not-found" })
          return
        }

        setState({
          status: "success",
          data: getMockSubmissionDetailsPageData({
            campId,
            campName: camp.name,
            contractorName,
            submission: matched,
          }),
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
              : "Unable to load submission details.",
        })
      })

    return () => {
      cancelled = true
    }
  }, [campId, submissionId, getCampById, includeDraftSubmissions])

  return state
}
