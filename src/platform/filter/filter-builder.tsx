import { useCallback, useEffect, useMemo, useState } from "react"
import {
  FormProvider,
  type DefaultValues,
  type FieldValues,
  useForm,
  useWatch,
} from "react-hook-form"
import { Button } from "@/components/ui/button"
import { useDebounce } from "@/platform/shared/hooks/use-debounce"
import { cn } from "@/lib/utils"
import { filterRegistry, type FilterRendererProps } from "./registry"
import type { FilterBuilderConfig, FilterConfig } from "./types"

const columnClassNames: Record<1 | 2 | 3 | 4, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 xl:grid-cols-4",
}

function getFilterValue<TFilters extends FieldValues>(
  values: Partial<TFilters>,
  filter: FilterConfig<TFilters>,
): unknown {
  return values[filter.name as keyof TFilters]
}

export type FilterBuilderProps<TFilters extends FieldValues> = {
  config: FilterBuilderConfig<TFilters>
  className?: string
  debounceMs?: number
}

export function FilterBuilder<TFilters extends FieldValues>({
  config,
  className,
  debounceMs = 300,
}: FilterBuilderProps<TFilters>) {
  const form = useForm<TFilters>({
    defaultValues: config.defaultValues as DefaultValues<TFilters>,
  })

  const watchedValues = useWatch({ control: form.control }) as Partial<TFilters>
  const debouncedValues = useDebounce(watchedValues, debounceMs)

  useEffect(() => {
    config.onChange?.(debouncedValues)
  }, [config, debouncedValues])

  const handleReset = useCallback(() => {
    form.reset(config.defaultValues as DefaultValues<TFilters>)
    config.onReset?.()
  }, [config, form])

  const columns = config.columns ?? 4

  const renderedFilters = useMemo(
    () =>
      config.filters.map((filter) => {
        const Controller = filterRegistry.get<FilterRendererProps>(filter.type)
        const value = getFilterValue(watchedValues ?? {}, filter)

        return (
          <div key={filter.name} className={filter.className}>
            <Controller
              config={filter as FilterConfig<FieldValues>}
              value={value}
              onChange={(nextValue: unknown) => {
                form.setValue(
                  filter.name as never,
                  nextValue as never,
                  { shouldDirty: true },
                )
              }}
            />
          </div>
        )
      }),
    [config.filters, form, watchedValues],
  )

  return (
    <FormProvider {...form}>
      <div className={cn("flex flex-col gap-4", className)}>
        <div className={cn("grid gap-4", columnClassNames[columns])}>
          {renderedFilters}
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={handleReset}>
            Reset filters
          </Button>
        </div>
      </div>
    </FormProvider>
  )
}

export function useFilterBuilder<TFilters extends FieldValues>(
  config: FilterBuilderConfig<TFilters>,
) {
  const [values, setValues] = useState<Partial<TFilters>>(
    (config.defaultValues ?? {}) as Partial<TFilters>,
  )

  const handleChange = useCallback(
    (nextValues: Partial<TFilters>) => {
      setValues(nextValues)
      config.onChange?.(nextValues)
    },
    [config],
  )

  const builderConfig = useMemo(
    () => ({
      ...config,
      onChange: handleChange,
    }),
    [config, handleChange],
  )

  return {
    values,
    setValues,
    filterProps: {
      config: builderConfig,
    } satisfies FilterBuilderProps<TFilters>,
  }
}
