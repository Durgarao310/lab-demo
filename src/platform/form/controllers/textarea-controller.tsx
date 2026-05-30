import { memo } from "react"
import type { FieldValues } from "react-hook-form"
import { FormTextarea } from "@/platform/primitives/form-textarea"
import type { FieldControllerProps, TextareaFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const TextareaController = memo(function TextareaController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: TextareaFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, onBlur, disabled, readOnly, error }) => (
        <FormTextarea
          id={id}
          rows={config.rows}
          placeholder={config.placeholder}
          value={typeof value === "string" ? value : ""}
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
  props: FieldControllerProps<TValues> & { config: TextareaFieldConfig<TValues> },
) => React.ReactElement
