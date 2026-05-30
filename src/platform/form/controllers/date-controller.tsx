import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormDatePicker } from "@/platform/primitives/form-date-picker"
import type { FieldControllerProps, DateFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

function toDate(value: unknown): Date | undefined {
  if (value instanceof Date) {
    return value
  }

  if (typeof value === "string" && value) {
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? undefined : parsed
  }

  return undefined
}

export const DateController = memo(function DateController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: DateFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, disabled, error }) => (
        <FormDatePicker
          id={id}
          value={toDate(value)}
          onChange={onChange}
          placeholder={config.placeholder}
          disabled={disabled || isReadonly}
          aria-invalid={!!error}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: DateFieldConfig<TValues> },
) => React.ReactElement
