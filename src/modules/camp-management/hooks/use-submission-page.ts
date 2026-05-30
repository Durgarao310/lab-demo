import { CONTRACTOR_NAME_BY_ID } from "@/modules/camp/data/organizations"
import { useCampContext } from "@/modules/camp/providers/camp-provider"
import { CampNotFoundError } from "@/modules/camp/services/camp-service"
import { getMockCampSubmissionsData } from "@/modules/camp-management/data/mock-camp-submissions-data"
import { getMockSubmissionPageData } from "@/modules/camp-management/data/mock-submission-page-data"
import { getCampDetailsEnrichment } from "@/modules/camp-management/data/mock-camp-details-data"
import type { SubmissionPageViewModel } from "@/modules/camp-management/types/submission-page"
import { useEffect, useState } from "react"

type SubmissionPageState =
  | { status: "idle" | "loading" }
  | { status: "success"; data: SubmissionPageViewModel }
  | { status: "not-found" }
  | { status: "error"; message: string }

export function useSubmissionPage(
  campId: string | undefined,
  submissionId: string | undefined,
) {
  const { getCampById } = useCampContext()
  const [state, setState] = useState<SubmissionPageState>({ status: "idle" })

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
        const enrichment = getCampDetailsEnrichment(camp)
        const submissions = getMockCampSubmissionsData(
          campId,
          contractorName,
        ).submissions
        const matched = submissions.find((item) => item.id === submissionId)

        if (!matched) {
          setState({ status: "not-found" })
          return
        }

        setState({
          status: "success",
          data: getMockSubmissionPageData({
            campId,
            campName: camp.name,
            campCode: camp.code ?? "—",
            projectName: enrichment.project.name,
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
  }, [campId, submissionId, getCampById])

  return state
}
