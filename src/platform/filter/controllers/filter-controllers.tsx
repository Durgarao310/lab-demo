import { memo, useEffect, useState } from "react"
import type { FieldValues } from "react-hook-form"
import { FormInput } from "@/platform/primitives/form-input"
import { FormSelect } from "@/platform/primitives/form-select"
import { FormMultiSelect } from "@/platform/primitives/form-multi-select"
import { FormDatePicker } from "@/platform/primitives/form-date-picker"
import { FormFieldWrapper } from "@/platform/primitives/form-field"
import type { AsyncOption } from "@/platform/shared/types/common"
import type {
  DateFilterConfig,
  DateRangeFilterConfig,
  FilterControllerProps,
  MultiSelectFilterConfig,
  SelectFilterConfig,
  TextFilterConfig,
} from "../types"

function useAsyncOptions(
  options: AsyncOption[] | undefined,
  loadOptions: SelectFilterConfig<FieldValues>["loadOptions"],
) {
  const [resolvedOptions, setResolvedOptions] = useState<AsyncOption[]>(
    options ?? [],
  )
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!loadOptions) {
      setResolvedOptions(options ?? [])
      return
    }

    let cancelled = false
    setLoading(true)

    void loadOptions().then((loaded) => {
      if (!cancelled) {
        setResolvedOptions(loaded)
        setLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [loadOptions, options])

  return { options: resolvedOptions, loading }
}

export const TextFilterController = memo(function TextFilterController<
  TFilters extends FieldValues,
>({
  config,
  value,
  onChange,
}: FilterControllerProps<TFilters, TextFilterConfig<TFilters>> & {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <FormFieldWrapper id={config.name} label={config.label}>
      <FormInput
        id={config.name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={config.placeholder}
      />
    </FormFieldWrapper>
  )
}) as <TFilters extends FieldValues>(
  props: FilterControllerProps<TFilters, TextFilterConfig<TFilters>> & {
    value: string
    onChange: (value: string) => void
  },
) => React.ReactElement

export const SelectFilterController = memo(function SelectFilterController<
  TFilters extends FieldValues,
>({
  config,
  value,
  onChange,
}: FilterControllerProps<TFilters, SelectFilterConfig<TFilters>> & {
  value: string
  onChange: (value: string) => void
}) {
  const { options, loading } = useAsyncOptions(config.options, config.loadOptions)

  return (
    <FormFieldWrapper id={config.name} label={config.label}>
      <FormSelect
        id={config.name}
        value={value}
        onValueChange={onChange}
        options={options}
        loading={loading}
        placeholder={config.placeholder ?? "All"}
      />
    </FormFieldWrapper>
  )
}) as <TFilters extends FieldValues>(
  props: FilterControllerProps<TFilters, SelectFilterConfig<TFilters>> & {
    value: string
    onChange: (value: string) => void
  },
) => React.ReactElement

export const MultiSelectFilterController = memo(function MultiSelectFilterController<
  TFilters extends FieldValues,
>({
  config,
  value,
  onChange,
}: FilterControllerProps<TFilters, MultiSelectFilterConfig<TFilters>> & {
  value: string[]
  onChange: (value: string[]) => void
}) {
  const { options, loading } = useAsyncOptions(config.options, config.loadOptions)

  return (
    <FormFieldWrapper id={config.name} label={config.label}>
      <FormMultiSelect
        id={config.name}
        value={value}
        onChange={onChange}
        options={options}
        loading={loading}
        placeholder={config.placeholder ?? "All"}
      />
    </FormFieldWrapper>
  )
}) as <TFilters extends FieldValues>(
  props: FilterControllerProps<TFilters, MultiSelectFilterConfig<TFilters>> & {
    value: string[]
    onChange: (value: string[]) => void
  },
) => React.ReactElement

export const DateFilterController = memo(function DateFilterController<
  TFilters extends FieldValues,
>({
  config,
  value,
  onChange,
}: FilterControllerProps<TFilters, DateFilterConfig<TFilters>> & {
  value: Date | undefined
  onChange: (value: Date | undefined) => void
}) {
  return (
    <FormFieldWrapper id={config.name} label={config.label}>
      <FormDatePicker
        id={config.name}
        value={value}
        onChange={onChange}
        placeholder={config.placeholder}
      />
    </FormFieldWrapper>
  )
}) as <TFilters extends FieldValues>(
  props: FilterControllerProps<TFilters, DateFilterConfig<TFilters>> & {
    value: Date | undefined
    onChange: (value: Date | undefined) => void
  },
) => React.ReactElement

export const DateRangeFilterController = memo(function DateRangeFilterController<
  TFilters extends FieldValues,
>({
  config,
  value,
  onChange,
}: FilterControllerProps<TFilters, DateRangeFilterConfig<TFilters>> & {
  value: { from?: Date; to?: Date }
  onChange: (value: { from?: Date; to?: Date }) => void
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <FormFieldWrapper id={`${config.name}-from`} label={`${config.label} from`}>
        <FormDatePicker
          id={`${config.name}-from`}
          value={value.from}
          onChange={(from) => onChange({ ...value, from })}
        />
      </FormFieldWrapper>
      <FormFieldWrapper id={`${config.name}-to`} label={`${config.label} to`}>
        <FormDatePicker
          id={`${config.name}-to`}
          value={value.to}
          onChange={(to) => onChange({ ...value, to })}
        />
      </FormFieldWrapper>
    </div>
  )
}) as <TFilters extends FieldValues>(
  props: FilterControllerProps<TFilters, DateRangeFilterConfig<TFilters>> & {
    value: { from?: Date; to?: Date }
    onChange: (value: { from?: Date; to?: Date }) => void
  },
) => React.ReactElement
