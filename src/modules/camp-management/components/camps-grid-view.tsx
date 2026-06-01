import {
  AlertTriangleIcon,
  Building2Icon,
  EyeIcon,
  MapPinIcon,
  ShieldCheckIcon,
  TentIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  formatCampStatus,
  getCampStatusBadgeClassName,
  getCampStatusBadgeVariant,
} from "@/modules/camp/utils/format-camp-status"
import type { CampListRow } from "@/types/camp"
import { cn } from "@/lib/utils"

export type CampsGridViewProps = {
  rows: CampListRow[]
  onViewCamp: (campId: string) => void
}

export function CampsGridView({ rows, onViewCamp }: CampsGridViewProps) {
  if (rows.length === 0) {
    return (
      <Empty className="min-h-[280px] border-dashed bg-muted/20">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <TentIcon />
          </EmptyMedia>
          <EmptyTitle>No Camps Created Yet</EmptyTitle>
          <EmptyDescription>
            Try adjusting your search or add a new camp to get started.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {rows.map((row) => (
        <CampGridCard key={row.id} row={row} onViewCamp={onViewCamp} />
      ))}
    </div>
  )
}

function CampGridCard({
  row,
  onViewCamp,
}: {
  row: CampListRow
  onViewCamp: (campId: string) => void
}) {
  return (
    <Card
      className="cursor-pointer py-0 shadow-sm transition-colors hover:bg-muted/20"
      onClick={() => onViewCamp(row.id)}
    >
      <CardHeader className="border-b pb-3 pt-4">
        <div className="space-y-2">
          <div className="min-w-0 space-y-1">
            <CardTitle className="truncate text-base">{row.name}</CardTitle>
            {row.code ? (
              <p className="text-xs text-muted-foreground">{row.code}</p>
            ) : null}
          </div>
          <Badge
            variant={getCampStatusBadgeVariant(row.status)}
            className={cn("w-fit", getCampStatusBadgeClassName(row.status))}
          >
            {formatCampStatus(row.status)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="grid grid-cols-2 gap-3 pt-4">
        <GridMeta icon={MapPinIcon} label="Zone" value={row.zone} />
        <GridMeta icon={MapPinIcon} label="Village" value={row.village} />
        <GridMeta
          icon={Building2Icon}
          label="Contractor"
          value={row.contractorName}
          className="col-span-2"
        />
        <GridMeta
          icon={AlertTriangleIcon}
          label="Active Issues"
          value={row.activeIssues.toString()}
          valueClassName={row.activeIssues > 0 ? "text-red-600" : undefined}
        />
        <GridMeta
          icon={ShieldCheckIcon}
          label="Authorised"
          value={row.isAuthorised ? "Yes" : "No"}
          valueClassName={row.isAuthorised ? "text-emerald-600" : "text-amber-600"}
        />
      </CardContent>

      <CardFooter className="border-t py-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          onClick={(event) => {
            event.stopPropagation()
            onViewCamp(row.id)
          }}
        >
          <EyeIcon />
          View camp
        </Button>
      </CardFooter>
    </Card>
  )
}

function GridMeta({
  icon: Icon,
  label,
  value,
  className,
  valueClassName,
}: {
  icon: typeof MapPinIcon
  label: string
  value: string
  className?: string
  valueClassName?: string
}) {
  return (
    <div className={cn("flex items-start gap-2 text-sm", className)}>
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("truncate font-medium", valueClassName)}>{value}</p>
      </div>
    </div>
  )
}
