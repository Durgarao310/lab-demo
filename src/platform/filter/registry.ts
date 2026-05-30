import type { ComponentType } from "react"
import type { FieldValues } from "react-hook-form"
import {
  createRegistry,
  toRegistryComponent,
} from "@/platform/shared/registry/create-registry"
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

filterRegistry.register("text", toRegistryComponent(TextFilterController))
filterRegistry.register("select", toRegistryComponent(SelectFilterController))
filterRegistry.register(
  "multiSelect",
  toRegistryComponent(MultiSelectFilterController),
)
filterRegistry.register("date", toRegistryComponent(DateFilterController))
filterRegistry.register(
  "dateRange",
  toRegistryComponent(DateRangeFilterController),
)

export function registerFilterType(
  type: FilterType,
  controller: RegisteredFilterController,
): void {
  filterRegistry.register(type, toRegistryComponent(controller))
}
