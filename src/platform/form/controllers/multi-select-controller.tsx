import { memo, useEffect, useState } from "react"
import type { FieldValues } from "react-hook-form"
import { FormMultiSelect } from "@/platform/primitives/form-multi-select"
import type { AsyncOption } from "@/platform/shared/types/common"
import type { FieldControllerProps, MultiSelectFieldConfig } from "../types"
import { BaseFieldController } from "./base-field-controller"

export const MultiSelectController = memo(function MultiSelectController<
  TValues extends FieldValues,
>(props: FieldControllerProps<TValues> & { config: MultiSelectFieldConfig<TValues> }) {
  const { config, isDisabled, isReadonly } = props
  const [options, setOptions] = useState<AsyncOption[]>(config.options ?? [])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!config.loadOptions) {
      setOptions(config.options ?? [])
      return
    }

    let cancelled = false
    setLoading(true)

    void config.loadOptions().then((loaded) => {
      if (!cancelled) {
        setOptions(loaded)
        setLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [config.loadOptions, config.options])

  return (
    <BaseFieldController
      {...props}
      renderInput={({ id, value, onChange, disabled, error }) => (
        <FormMultiSelect
          id={id}
          value={Array.isArray(value) ? value.map(String) : []}
          onChange={onChange}
          placeholder={config.placeholder}
          options={options}
          loading={loading}
          disabled={disabled || isReadonly}
          aria-invalid={!!error}
        />
      )}
      isDisabled={isDisabled}
      isReadonly={isReadonly}
    />
  )
}) as <TValues extends FieldValues>(
  props: FieldControllerProps<TValues> & {
    config: MultiSelectFieldConfig<TValues>
  },
) => React.ReactElement
