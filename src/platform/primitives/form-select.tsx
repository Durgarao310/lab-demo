import { memo, useMemo } from "react"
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

/** Radix Select reserves empty string for clearing; map config "" to this sentinel. */
export const SELECT_EMPTY_VALUE = "__platform_select_empty__"

export function toSelectItemValue(value: string | number): string {
  return String(value) === "" ? SELECT_EMPTY_VALUE : String(value)
}

export function fromSelectItemValue(value: string): string {
  return value === SELECT_EMPTY_VALUE ? "" : value
}

export function toSelectRootValue(
  value: string | undefined,
  options: AsyncOption[],
): string | undefined {
  if (value === undefined) {
    return undefined
  }

  if (value === "") {
    const hasEmptyOption = options.some((option) => String(option.value) === "")
    return hasEmptyOption ? SELECT_EMPTY_VALUE : undefined
  }

  return value
}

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
  const selectValue = useMemo(
    () => toSelectRootValue(value, options),
    [options, value],
  )

  return (
    <Select
      value={selectValue}
      onValueChange={(next) => onValueChange?.(fromSelectItemValue(next))}
      disabled={disabled || loading}
    >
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
        {options.map((option) => {
          const itemValue = toSelectItemValue(option.value)

          return (
            <SelectItem
              key={itemValue}
              value={itemValue}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          )
        })}
      </SelectContent>
    </Select>
  )
})
