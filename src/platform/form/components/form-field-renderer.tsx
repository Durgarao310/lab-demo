import { memo, useEffect, useMemo } from "react"
import {
  type FieldPath,
  type FieldValues,
  useFormContext,
  useWatch,
} from "react-hook-form"
import type { PlatformMode } from "@/platform/shared/types/common"
import { fieldRegistry } from "../registry"
import type { FieldConfig, FieldControllerProps } from "../types"
import { resolveFieldState } from "../utils/resolve-field-state"

export type FormFieldRendererProps<TValues extends FieldValues> = {
  field: FieldConfig<TValues>
  mode: PlatformMode
}

export const FormFieldRenderer = memo(function FormFieldRenderer<
  TValues extends FieldValues,
>({ field, mode }: FormFieldRendererProps<TValues>) {
  const { control, setValue } = useFormContext<TValues>()
  const values = useWatch({ control }) as TValues

  const context = useMemo(
    () => ({ values: values ?? ({} as TValues), mode }),
    [values, mode],
  )

  const state = useMemo(
    () => resolveFieldState(field, context, mode),
    [field, context, mode],
  )

  useEffect(() => {
    if (!field.clearOnHide || state.isVisible) {
      return
    }

    setValue(field.name as FieldPath<TValues>, undefined as never, {
      shouldDirty: true,
      shouldValidate: false,
    })
  }, [field.clearOnHide, field.name, setValue, state.isVisible])

  if (!state.isVisible) {
    if (state.isHidden) {
      return (
        <input
          type="hidden"
          name={field.name}
          value={String(values?.[field.name as keyof TValues] ?? "")}
          readOnly
        />
      )
    }

    return null
  }

  const ControllerComponent = fieldRegistry.get<
    FieldControllerProps<FieldValues> & { config: FieldConfig<FieldValues> }
  >(field.type)

  return (
    <ControllerComponent
      name={field.name as FieldPath<TValues>}
      config={field as FieldConfig<FieldValues>}
      mode={mode}
      isDisabled={state.isDisabled}
      isReadonly={state.isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FormFieldRendererProps<TValues>,
) => React.ReactElement | null
