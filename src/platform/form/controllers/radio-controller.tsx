import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormRadioGroup } from "@/platform/primitives/form-radio-group"
import type { FieldControllerProps, RadioFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const RadioController = memo(function RadioController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: RadioFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, disabled, error }) => (
        <FormRadioGroup
          id={id}
          value={typeof value === "string" ? value : value != null ? String(value) : ""}
          onValueChange={onChange}
          options={config.options}
          disabled={disabled || isReadonly}
          aria-invalid={!!error}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: RadioFieldConfig<TValues> },
) => React.ReactElement
