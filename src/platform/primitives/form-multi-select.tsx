import { memo, useMemo } from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import type { AsyncOption } from "@/platform/shared/types/common"

export type FormMultiSelectProps = {
  id?: string
  value?: string[]
  onChange?: (value: string[]) => void
  options: AsyncOption[]
  placeholder?: string
  disabled?: boolean
  loading?: boolean
  className?: string
  "aria-invalid"?: boolean
}

export const FormMultiSelect = memo(function FormMultiSelect({
  id,
  value = [],
  onChange,
  options,
  placeholder = "Select options",
  disabled,
  loading,
  className,
  "aria-invalid": ariaInvalid,
}: FormMultiSelectProps) {
  const selectedLabels = useMemo(
    () =>
      value
        .map((item) => options.find((option) => String(option.value) === item)?.label)
        .filter((label): label is string => Boolean(label)),
    [options, value],
  )

  const toggleValue = (optionValue: string) => {
    const next = value.includes(optionValue)
      ? value.filter((item) => item !== optionValue)
      : [...value, optionValue]
    onChange?.(next)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          disabled={disabled || loading}
          aria-invalid={ariaInvalid}
          className={cn("h-auto min-h-8 w-full justify-between font-normal", className)}
        >
          <span className="flex flex-wrap gap-1 text-left">
            {loading ? (
              <span className="flex items-center gap-2 text-muted-foreground">
                <Spinner className="size-4" />
                Loading...
              </span>
            ) : selectedLabels.length > 0 ? (
              selectedLabels.map((label) => (
                <Badge key={label} variant="secondary">
                  {label}
                </Badge>
              ))
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </span>
          <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search..." />
          <CommandList>
            <CommandEmpty>No options found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const optionValue = String(option.value)
                const isSelected = value.includes(optionValue)

                return (
                  <CommandItem
                    key={optionValue}
                    value={option.label}
                    disabled={option.disabled}
                    onSelect={() => toggleValue(optionValue)}
                  >
                    <span
                      className={cn(
                        "mr-2 flex size-4 items-center justify-center rounded-sm border",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "opacity-50",
                      )}
                    >
                      {isSelected ? <CheckIcon className="size-3" /> : null}
                    </span>
                    {option.label}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
})
