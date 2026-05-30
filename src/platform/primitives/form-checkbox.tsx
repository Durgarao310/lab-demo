import { memo } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export type FormCheckboxProps = {
  id?: string
  checked?: boolean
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
      onCheckedChange={(value) => onCheckedChange?.(value === true)}
      disabled={disabled}
      className={cn(className)}
      aria-invalid={ariaInvalid}
    />
  )
})
