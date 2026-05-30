import { memo } from "react"
import { format, isValid } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { FormInput } from "@/platform/primitives/form-input"
import { cn } from "@/lib/utils"

export type FormDatePickerProps = {
  id?: string
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  "aria-invalid"?: boolean
}

function toInputValue(value?: Date): string {
  if (!value || !isValid(value)) {
    return ""
  }

  return format(value, "yyyy-MM-dd")
}

function fromInputValue(value: string): Date | undefined {
  if (!value) {
    return undefined
  }

  const parsed = new Date(`${value}T00:00:00`)
  return isValid(parsed) ? parsed : undefined
}

export const FormDatePicker = memo(function FormDatePicker({
  id,
  value,
  onChange,
  placeholder = "Pick a date",
  disabled,
  className,
  "aria-invalid": ariaInvalid,
}: FormDatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled}
          aria-invalid={ariaInvalid}
          className={cn(
            "w-full justify-start font-normal",
            !value && "text-muted-foreground",
            className,
          )}
        >
          <CalendarIcon className="size-4" />
          {value && isValid(value) ? format(value, "PPP") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-3" align="start">
        <FormInput
          type="date"
          value={toInputValue(value)}
          disabled={disabled}
          aria-invalid={ariaInvalid}
          onChange={(event) => onChange?.(fromInputValue(event.target.value))}
        />
      </PopoverContent>
    </Popover>
  )
})
