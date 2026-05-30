import { memo } from "react"
import { formatDisplayDate } from "@/platform/shared/utils/format-date"
import type { CellRendererProps } from "../types"

export const TextCell = memo(function TextCell<TData>({
  value,
}: CellRendererProps<TData>) {
  if (value == null || value === "") {
    return <span className="text-muted-foreground">—</span>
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
