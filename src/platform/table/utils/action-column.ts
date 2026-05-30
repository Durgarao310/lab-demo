import type { CSSProperties } from "react"
import { cn } from "@/lib/utils"

const ACTION_BUTTON_SIZE_PX = 28
const ACTION_GAP_PX = 2
const ACTION_CELL_PADDING_PX = 16
const ACTION_COLUMN_MIN_WIDTH_PX = 88

export function getActionsColumnWidth(actionCount: number): number {
  if (actionCount <= 0) {
    return ACTION_COLUMN_MIN_WIDTH_PX
  }

  const contentWidth =
    actionCount * ACTION_BUTTON_SIZE_PX +
    Math.max(0, actionCount - 1) * ACTION_GAP_PX

  return Math.max(ACTION_COLUMN_MIN_WIDTH_PX, ACTION_CELL_PADDING_PX + contentWidth)
}

export function isActionsColumn(
  columnId: string,
  meta: unknown,
): boolean {
  if (columnId === "actions") {
    return true
  }

  return (
    typeof meta === "object" &&
    meta !== null &&
    "isActionsColumn" in meta &&
    meta.isActionsColumn === true
  )
}

export function getActionColumnSizeStyle(size: number): CSSProperties {
  return {
    width: size,
    minWidth: size,
    maxWidth: size,
  }
}

export const stickyActionHeadClassName = cn(
  "sticky right-0 z-20 bg-background",
  "border-l border-border/60",
  "shadow-[-8px_0_16px_-12px_color-mix(in_oklch,var(--foreground)_10%,transparent)]",
)

export const stickyActionCellClassName = cn(
  "sticky right-0 z-10 bg-background",
  "border-l border-border/60",
  "shadow-[-8px_0_16px_-12px_color-mix(in_oklch,var(--foreground)_10%,transparent)]",
  "group-hover:bg-muted/50 group-data-[state=selected]:bg-muted",
)
