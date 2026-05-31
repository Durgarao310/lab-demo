import { DownloadIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  formatCampStatus,
  getCampStatusBadgeVariant,
} from "@/modules/camp/utils/format-camp-status"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type ContractorCampDetailsHeaderProps = {
  details: CampDetailsViewModel
}

export function ContractorCampDetailsHeader({
  details,
}: ContractorCampDetailsHeaderProps) {
  const { camp, contractorName, projectName } = details

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {camp.name}
            </h1>
            <Badge variant={getCampStatusBadgeVariant(camp.status)}>
              {formatCampStatus(camp.status)}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground">
            Camp core is read-only for contractors. Open a requested submission
            to enter compliance details.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>
              Camp code:{" "}
              <span className="font-medium text-foreground">
                {camp.code ?? "—"}
              </span>
            </span>
            <span>
              Project:{" "}
              <span className="font-medium text-foreground">{projectName}</span>
            </span>
            <span>
              Contractor:{" "}
              <span className="font-medium text-foreground">
                {contractorName}
              </span>
            </span>
          </div>
        </div>

        {camp.documentURL ? (
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              window.open(camp.documentURL, "_blank", "noopener,noreferrer")
            }
          >
            <DownloadIcon />
            Download PDF
          </Button>
        ) : null}
      </div>
    </section>
  )
}
