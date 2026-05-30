import type { FieldValues } from "react-hook-form"
import type { AsyncOption, OptionLoader } from "@/platform/shared/types/common"

export type FilterType =
  | "text"
  | "select"
  | "multiSelect"
  | "date"
  | "dateRange"

export type BaseFilterConfig<
  TFilters extends FieldValues,
  TName extends keyof TFilters & string = keyof TFilters & string,
> = {
  name: TName
  label: string
  placeholder?: string
  className?: string
}

export type TextFilterConfig<
  TFilters extends FieldValues,
  TName extends keyof TFilters & string = keyof TFilters & string,
> = BaseFilterConfig<TFilters, TName> & {
  type: "text"
}

export type SelectFilterConfig<
  TFilters extends FieldValues,
  TName extends keyof TFilters & string = keyof TFilters & string,
> = BaseFilterConfig<TFilters, TName> & {
  type: "select"
  options?: AsyncOption[]
  loadOptions?: OptionLoader
}

export type MultiSelectFilterConfig<
  TFilters extends FieldValues,
  TName extends keyof TFilters & string = keyof TFilters & string,
> = BaseFilterConfig<TFilters, TName> & {
  type: "multiSelect"
  options?: AsyncOption[]
  loadOptions?: OptionLoader
}

export type DateFilterConfig<
  TFilters extends FieldValues,
  TName extends keyof TFilters & string = keyof TFilters & string,
> = BaseFilterConfig<TFilters, TName> & {
  type: "date"
}

export type DateRangeFilterConfig<
  TFilters extends FieldValues,
  TName extends keyof TFilters & string = keyof TFilters & string,
> = BaseFilterConfig<TFilters, TName> & {
  type: "dateRange"
}

export type FilterConfig<TFilters extends FieldValues> =
  | TextFilterConfig<TFilters>
  | SelectFilterConfig<TFilters>
  | MultiSelectFilterConfig<TFilters>
  | DateFilterConfig<TFilters>
  | DateRangeFilterConfig<TFilters>

export type FilterBuilderConfig<TFilters extends FieldValues> = {
  id: string
  filters: FilterConfig<TFilters>[]
  defaultValues?: Partial<TFilters>
  columns?: 1 | 2 | 3 | 4
  onChange?: (values: Partial<TFilters>) => void
  onReset?: () => void
}

export type FilterControllerProps<
  TFilters extends FieldValues,
  TFilter extends FilterConfig<TFilters>,
> = {
  config: TFilter
}

export function defineFilterConfig<TFilters extends FieldValues>(
  config: FilterBuilderConfig<TFilters>,
): FilterBuilderConfig<TFilters> {
  return config
}
