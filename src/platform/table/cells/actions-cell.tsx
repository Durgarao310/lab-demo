import { memo } from "react"
import { MoreHorizontalIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { CellRendererProps, RowAction } from "../types"

export type ActionsCellProps<TData> = CellRendererProps<TData> & {
  actions: RowAction<TData>[]
}

export const BadgeCell = memo(function BadgeCell<TData>({
  value,
  column,
}: CellRendererProps<TData>) {
  const variant = column.badgeVariant?.(value) ?? "secondary"

  return <Badge variant={variant}>{String(value ?? "—")}</Badge>
}) as <TData>(props: CellRendererProps<TData>) => React.ReactElement

export const ActionsCell = memo(function ActionsCell<TData>({
  row,
  actions,
}: ActionsCellProps<TData>) {
  const data = row.original
  const visibleActions = actions.filter(
    (action) => !action.hidden?.(data),
  )

  if (visibleActions.length === 0) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm">
          <MoreHorizontalIcon />
          <span className="sr-only">Open row actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {visibleActions.map((action) => {
          const Icon = action.icon

          return (
            <DropdownMenuItem
              key={action.id}
              variant={action.variant}
              disabled={action.disabled?.(data)}
              onClick={() => action.onClick(data)}
            >
              {Icon ? <Icon /> : null}
              {action.label}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}) as <TData>(props: ActionsCellProps<TData>) => React.ReactElement | null
