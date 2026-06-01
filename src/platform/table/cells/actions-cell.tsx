import { memo } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { CellRendererProps, RowAction } from "../types"

export type ActionsCellProps<TData> = CellRendererProps<TData> & {
  actions: RowAction<TData>[]
}

export const BadgeCell = memo(function BadgeCell<TData>({
  value,
  column,
}: CellRendererProps<TData>) {
  const variant = column.badgeVariant?.(value) ?? "secondary"
  const label = column.badgeLabel?.(value) ?? String(value ?? "—")
  const className = column.badgeClassName?.(value)

  return (
    <Badge variant={variant} className={cn(className)}>
      {label}
    </Badge>
  )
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
    <div
      className="flex flex-nowrap items-center gap-0.5"
      onClick={(event) => event.stopPropagation()}
    >
      {visibleActions.map((action) => {
        const Icon = action.icon
        const isDisabled = action.disabled?.(data) ?? false
        const isDestructive = action.variant === "destructive"

        return (
          <Tooltip key={action.id}>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                disabled={isDisabled}
                aria-label={action.label}
                className={cn(
                  "shrink-0",
                  isDestructive &&
                    "text-destructive hover:bg-destructive/10 hover:text-destructive",
                )}
                onClick={(event) => {
                  event.stopPropagation()
                  action.onClick(data)
                }}
              >
                {Icon ? (
                  <Icon />
                ) : (
                  <span className="text-[0.65rem] font-semibold uppercase">
                    {action.label.slice(0, 2)}
                  </span>
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">{action.label}</TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}) as <TData>(props: ActionsCellProps<TData>) => React.ReactElement | null
