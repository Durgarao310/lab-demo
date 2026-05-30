import { memo } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { AsyncOption } from "@/platform/shared/types/common"

export type FormSelectProps = {
  id?: string
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  options: AsyncOption[]
  disabled?: boolean
  loading?: boolean
  className?: string
  "aria-invalid"?: boolean
}

export const FormSelect = memo(function FormSelect({
  id,
  value,
  onValueChange,
  placeholder = "Select an option",
  options,
  disabled,
  loading,
  className,
  "aria-invalid": ariaInvalid,
}: FormSelectProps) {
  return (
    <Select value={value ?? ""} onValueChange={onValueChange} disabled={disabled || loading}>
      <SelectTrigger
        id={id}
        className={cn("w-full", className)}
        aria-invalid={ariaInvalid}
      >
        {loading ? (
          <span className="flex items-center gap-2 text-muted-foreground">
            <Spinner className="size-4" />
            Loading...
          </span>
        ) : (
          <SelectValue placeholder={placeholder} />
        )}
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={String(option.value)}
            value={String(option.value)}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
})
