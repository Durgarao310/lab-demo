import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormCheckbox } from "@/platform/primitives/form-checkbox"
import type { FieldControllerProps, CheckboxFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const CheckboxController = memo(function CheckboxController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: CheckboxFieldConfig<TValues> }) {
  const { isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, disabled, error }) => (
        <FormCheckbox
          id={id}
          checked={Boolean(value)}
          onCheckedChange={onChange}
          disabled={disabled || isReadonly}
          aria-invalid={!!error}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: CheckboxFieldConfig<TValues> },
) => React.ReactElement
