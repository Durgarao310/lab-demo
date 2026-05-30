import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormPasswordInput } from "@/platform/primitives/form-password-input"
import type { FieldControllerProps, PasswordFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const PasswordController = memo(function PasswordController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: PasswordFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, onBlur, disabled, readOnly, error }) => (
        <FormPasswordInput
          id={id}
          value={typeof value === "string" ? value : ""}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={config.placeholder}
          autoComplete={config.autoComplete}
          showToggle={config.showToggle}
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
  props: FieldControllerProps<TValues> & { config: PasswordFieldConfig<TValues> },
) => React.ReactElement
