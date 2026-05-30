import { memo } from "react"
import type { CheckedState } from "@radix-ui/react-checkbox"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export type FormCheckboxProps = {
  id?: string
  checked?: CheckedState
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
  "aria-invalid"?: boolean
}

export const FormCheckbox = memo(function FormCheckbox({
  id,
  checked,
  onCheckedChange,
  disabled,
  className,
  "aria-invalid": ariaInvalid,
}: FormCheckboxProps) {
  return (
    <Checkbox
      id={id}
      checked={checked}
      onCheckedChange={(state) => onCheckedChange?.(state === true)}
      disabled={disabled}
      className={cn(className)}
      aria-invalid={ariaInvalid}
    />
  )
})
