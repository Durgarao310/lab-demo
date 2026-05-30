import type { ComponentType } from "react"
import {
  createRegistry,
  toRegistryComponent,
} from "@/platform/shared/registry/create-registry"
import {
  BooleanCell,
  DateCell,
  NumberCell,
  TextCell,
} from "./cells/default-cells"
import { ActionsCell, BadgeCell } from "./cells/actions-cell"
import type { CellRendererProps, ColumnCellType } from "./types"

export type RegisteredCellRenderer = ComponentType<CellRendererProps<unknown>>

export const cellRegistry = createRegistry<ColumnCellType>("CellRegistry")

cellRegistry.register("text", toRegistryComponent(TextCell))
cellRegistry.register("number", toRegistryComponent(NumberCell))
cellRegistry.register("boolean", toRegistryComponent(BooleanCell))
cellRegistry.register("date", toRegistryComponent(DateCell))
cellRegistry.register("badge", toRegistryComponent(BadgeCell))
cellRegistry.register("actions", toRegistryComponent(ActionsCell))

export function registerCellType(
  type: ColumnCellType,
  renderer: RegisteredCellRenderer,
): void {
  cellRegistry.register(type, toRegistryComponent(renderer))
}
