import { memo } from "react"
import { Link } from "react-router"
import { formatDisplayDate } from "@/platform/shared/utils/format-date"
import { cn } from "@/lib/utils"
import type { CellRendererProps } from "../types"

export const TextCell = memo(function TextCell<TData>({
  value,
  row,
  column,
}: CellRendererProps<TData>) {
  if (value == null || value === "") {
    return <span className="text-muted-foreground">—</span>
  }

  const linkTo = column.meta?.linkTo as
    | ((rowData: TData) => string)
    | undefined

  if (linkTo) {
    return (
      <Link
        to={linkTo(row.original)}
        onClick={(event) => event.stopPropagation()}
        className={cn(
          "font-medium text-primary underline-offset-4 hover:underline",
        )}
      >
        {String(value)}
      </Link>
    )
  }

  return <span>{String(value)}</span>
}) as <TData>(props: CellRendererProps<TData>) => React.ReactElement

export const NumberCell = memo(function NumberCell<TData>({
  value,
}: CellRendererProps<TData>) {
  if (typeof value !== "number") {
    return <span className="text-muted-foreground">—</span>
  }

  return <span>{value.toLocaleString()}</span>
}) as <TData>(props: CellRendererProps<TData>) => React.ReactElement

export const BooleanCell = memo(function BooleanCell<TData>({
  value,
}: CellRendererProps<TData>) {
  return <span>{value ? "Yes" : "No"}</span>
}) as <TData>(props: CellRendererProps<TData>) => React.ReactElement

export const DateCell = memo(function DateCell<TData>({
  value,
  column,
}: CellRendererProps<TData>) {
  const formatted = formatDisplayDate(
    value instanceof Date || typeof value === "string"
      ? value
      : null,
    column.format,
  )

  if (!formatted) {
    return <span className="text-muted-foreground">—</span>
  }

  return <span>{formatted}</span>
}) as <TData>(props: CellRendererProps<TData>) => React.ReactElement
