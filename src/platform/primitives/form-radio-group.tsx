import { memo } from "react"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import type { AsyncOption } from "@/platform/shared/types/common"

export type FormRadioGroupProps = {
  id?: string
  value?: string
  onValueChange?: (value: string) => void
  options: AsyncOption[]
  disabled?: boolean
  className?: string
  "aria-invalid"?: boolean
}

export const FormRadioGroup = memo(function FormRadioGroup({
  id,
  value,
  onValueChange,
  options,
  disabled,
  className,
  "aria-invalid": ariaInvalid,
}: FormRadioGroupProps) {
  return (
    <RadioGroup
      id={id}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      className={cn(className)}
      aria-invalid={ariaInvalid}
    >
      {options.map((option) => (
        <div key={String(option.value)} className="flex items-center gap-2">
          <RadioGroupItem
            value={String(option.value)}
            id={`${id}-${String(option.value)}`}
            disabled={option.disabled}
          />
          <Label htmlFor={`${id}-${String(option.value)}`}>{option.label}</Label>
        </div>
      ))}
    </RadioGroup>
  )
})
