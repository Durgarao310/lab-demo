import { memo } from "react"
import {
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { cn } from "@/lib/utils"
import { FormCheckbox } from "@/platform/primitives/form-checkbox"
import type { FieldControllerProps, CheckboxFieldConfig } from "../types"

function getFieldId(name: string): string {
  return `field-${name.replace(/\./g, "-")}`
}

export const CheckboxController = memo(function CheckboxController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: CheckboxFieldConfig<TValues> }) {
  const { name, config, isDisabled, isReadonly } = props
  const { control } = useFormContext<TValues>()
  const fieldId = getFieldId(name)
  const disabled = isDisabled || isReadonly

  return (
    <Controller
      name={name as FieldPath<TValues>}
      control={control}
      render={({ field, fieldState }) => (
        <div className={cn("flex flex-col gap-1.5", config.className)}>
          <Field orientation="horizontal" data-invalid={!!fieldState.error}>
            <FormCheckbox
              id={fieldId}
              checked={field.value === true}
              onCheckedChange={field.onChange}
              disabled={disabled}
              aria-invalid={!!fieldState.error}
            />
            {config.label ? (
              <FieldLabel htmlFor={fieldId} className="font-normal">
                {config.label}
                {config.required ? (
                  <span className="text-destructive"> *</span>
                ) : null}
              </FieldLabel>
            ) : null}
          </Field>
          {config.description ? (
            <FieldDescription>{config.description}</FieldDescription>
          ) : null}
          {fieldState.error?.message ? (
            <FieldError>{fieldState.error.message}</FieldError>
          ) : null}
        </div>
      )}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & { config: CheckboxFieldConfig<TValues> },
) => React.ReactElement
