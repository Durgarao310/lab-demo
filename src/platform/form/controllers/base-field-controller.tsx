import { memo } from "react"
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form"
import { FormFieldWrapper } from "@/platform/primitives/form-field"
import type { FieldConfig, FieldControllerProps } from "../types"

export type BaseFieldControllerProps<
  TValues extends FieldValues,
  TField extends FieldConfig<TValues>,
> = FieldControllerProps<TValues> & {
  config: TField
  renderInput: (params: {
    id: string
    value: unknown
    onChange: (value: unknown) => void
    onBlur: () => void
    disabled: boolean
    readOnly: boolean
    error?: string
  }) => React.ReactNode
}

function getFieldId(name: string): string {
  return `field-${name.replace(/\./g, "-")}`
}

export const BaseFieldController = memo(function BaseFieldController<
  TValues extends FieldValues,
  TField extends FieldConfig<TValues>,
>({
  name,
  config,
  isDisabled,
  isReadonly,
  renderInput,
}: BaseFieldControllerProps<TValues, TField>) {
  const { control } = useFormContext<TValues>()
  const fieldId = getFieldId(name)

  return (
    <Controller
      name={name as FieldPath<TValues>}
      control={control}
      render={({ field, fieldState }) => (
        <FormFieldWrapper
          id={fieldId}
          label={config.label}
          description={config.description}
          labelLink={config.labelLink}
          required={config.required}
          error={fieldState.error?.message}
          className={config.className}
        >
          {renderInput({
            id: fieldId,
            value: field.value,
            onChange: field.onChange,
            onBlur: field.onBlur,
            disabled: isDisabled,
            readOnly: isReadonly,
            error: fieldState.error?.message,
          })}
        </FormFieldWrapper>
      )}
    />
  )
}) as <TValues extends FieldValues, TField extends FieldConfig<TValues>>(
  props: BaseFieldControllerProps<TValues, TField>,
) => React.ReactElement
