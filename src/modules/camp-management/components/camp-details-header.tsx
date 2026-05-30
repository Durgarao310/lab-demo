import {
  BriefcaseBusinessIcon,
  DownloadIcon,
  HashIcon,
  PencilIcon,
  TentIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  formatCampStatus,
  getCampStatusBadgeVariant,
} from "@/modules/camp/utils/format-camp-status"
import type { CampDetailsViewModel } from "@/modules/camp-management/types/camp-details"

export type CampDetailsHeaderProps = {
  details: CampDetailsViewModel
}

export function CampDetailsHeader({ details }: CampDetailsHeaderProps) {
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

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <MetaItem
              icon={HashIcon}
              label="Camp Code"
              value={camp.code ?? "—"}
            />
            <MetaItem
              icon={TentIcon}
              label="Project"
              value={projectName}
            />
            <MetaItem
              icon={BriefcaseBusinessIcon}
              label="Contractor"
              value={contractorName}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (camp.documentURL) {
                window.open(camp.documentURL, "_blank", "noopener,noreferrer")
                return
              }

              console.info("Download camp PDF", camp.id)
            }}
          >
            <DownloadIcon />
            Download PDF
          </Button>
          <Button
            type="button"
            onClick={() => console.info("Edit camp", camp.id)}
          >
            <PencilIcon />
            Edit Camp
          </Button>
        </div>
      </div>
    </section>
  )
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof HashIcon
  label: string
  value: string
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className="size-4 shrink-0" />
      <span>
        {label}: <span className="font-medium text-foreground">{value}</span>
      </span>
    </span>
  )
}
