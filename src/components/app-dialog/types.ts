import type { ReactNode } from "react"

export type DialogSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "full"

export type DialogHeight = "auto" | "sm" | "md" | "lg" | "xl" | "full"

export type AppDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  title?: ReactNode
  description?: ReactNode
  footer?: ReactNode
  className?: string
  contentClassName?: string
  bodyClassName?: string
  showCloseButton?: boolean
  size?: DialogSize
  height?: DialogHeight
}

export type AppDialogActionsProps = {
  cancelLabel?: string
  confirmLabel?: string
  onCancel?: () => void
  onConfirm?: () => void
  confirmType?: "button" | "submit"
  confirmForm?: string
  confirmDisabled?: boolean
  confirmLoading?: boolean
  confirmVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  className?: string
}
