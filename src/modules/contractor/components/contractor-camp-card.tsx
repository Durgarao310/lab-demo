import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import type { Camp } from "@/types/camp"
import { contractorCampDetailsPath } from "@/modules/contractor/routes"
import {
  formatCampStatus,
  getCampStatusBadgeVariant,
} from "@/modules/camp/utils/format-camp-status"

export function ContractorCampCard({ camp }: { camp: Camp }) {
  return (
    <Link
      to={contractorCampDetailsPath(camp.id)}
      className="rounded-xl border bg-card p-5 shadow-sm transition-colors hover:bg-muted/20"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="font-semibold">{camp.name}</p>
          <p className="text-sm text-muted-foreground">
            {camp.code ?? camp.id} · {camp.zone}
          </p>
        </div>
        <Badge variant={getCampStatusBadgeVariant(camp.status)}>
          {formatCampStatus(camp.status)}
        </Badge>
      </div>
    </Link>
  )
}
