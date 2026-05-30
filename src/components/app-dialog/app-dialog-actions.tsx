import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { AppDialogActionsProps } from "./types"

export function AppDialogActions({
  cancelLabel = "Cancel",
  confirmLabel = "Confirm",
  onCancel,
  onConfirm,
  confirmType = "button",
  confirmForm,
  confirmDisabled = false,
  confirmLoading = false,
  confirmVariant = "default",
  className,
}: AppDialogActionsProps) {
  return (
    <div className={cn("flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}>
      {onCancel ? (
        <Button type="button" variant="outline" onClick={onCancel}>
          {cancelLabel}
        </Button>
      ) : null}
      <Button
        type={confirmType}
        form={confirmForm}
        variant={confirmVariant}
        disabled={confirmDisabled || confirmLoading}
        onClick={confirmType === "button" ? onConfirm : undefined}
      >
        {confirmLoading ? "Saving..." : confirmLabel}
      </Button>
    </div>
  )
}
