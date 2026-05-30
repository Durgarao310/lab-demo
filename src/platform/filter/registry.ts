import type { ComponentType } from "react"
import type { FieldValues } from "react-hook-form"
import { createRegistry } from "@/platform/shared/registry/create-registry"
import {
  DateFilterController,
  DateRangeFilterController,
  MultiSelectFilterController,
  SelectFilterController,
  TextFilterController,
} from "./controllers/filter-controllers"
import type { FilterConfig, FilterType } from "./types"

export type FilterRendererProps = {
  config: FilterConfig<FieldValues>
  value: unknown
  onChange: (value: unknown) => void
}

export type RegisteredFilterController = ComponentType<FilterRendererProps>

export const filterRegistry = createRegistry<FilterType>("FilterRegistry")

filterRegistry.register("text", TextFilterController as RegisteredFilterController)
filterRegistry.register("select", SelectFilterController as RegisteredFilterController)
filterRegistry.register(
  "multiSelect",
  MultiSelectFilterController as RegisteredFilterController,
)
filterRegistry.register("date", DateFilterController as RegisteredFilterController)
filterRegistry.register(
  "dateRange",
  DateRangeFilterController as RegisteredFilterController,
)

export function registerFilterType(
  type: FilterType,
  controller: RegisteredFilterController,
): void {
  filterRegistry.register(type, controller)
}
