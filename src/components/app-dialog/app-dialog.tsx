import { memo } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { getDialogHeightClass, getDialogSizeClass } from "./dialog-layout"
import type { AppDialogProps } from "./types"

export const AppDialog = memo(function AppDialog({
  open,
  onOpenChange,
  children,
  title,
  description,
  footer,
  className,
  contentClassName,
  bodyClassName,
  showCloseButton = true,
  size = "md",
  height = "auto",
}: AppDialogProps) {
  const hasHeader = Boolean(title ?? description)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={showCloseButton}
        className={cn(
          "flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-none",
          getDialogSizeClass(size),
          getDialogHeightClass(height),
          className,
        )}
      >
        {hasHeader ? (
          <DialogHeader
            className={cn(
              "shrink-0 gap-1.5 border-b px-4 py-4 pr-12 text-left",
              contentClassName,
            )}
          >
            {title ? <DialogTitle>{title}</DialogTitle> : null}
            {description ? (
              <DialogDescription>{description}</DialogDescription>
            ) : null}
          </DialogHeader>
        ) : null}

        <div
          className={cn(
            "min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-4 py-4",
            bodyClassName,
          )}
        >
          {children}
        </div>

        {footer ? (
          <div className="flex shrink-0 flex-col-reverse gap-2 border-t bg-muted/50 p-4 sm:flex-row sm:justify-end">
            {footer}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
})
