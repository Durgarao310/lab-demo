import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormInput } from "@/platform/primitives/form-input"
import type { FieldControllerProps, InputFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const InputController = memo(function InputController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: InputFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, onBlur, disabled, readOnly, error }) => (
        <FormInput
          id={id}
          type={config.inputType ?? "text"}
          autoComplete={config.autoComplete}
          placeholder={config.placeholder}
          value={typeof value === "string" || typeof value === "number" ? String(value) : ""}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={!!error}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: InputFieldConfig<TValues> },
) => React.ReactElement
