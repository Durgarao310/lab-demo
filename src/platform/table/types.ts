import type { Row, SortingState, ColumnFiltersState } from "@tanstack/react-table"
import type { LucideIcon } from "lucide-react"

export type TableMode = "client" | "server"

export type TableQueryParams = {
  pageIndex: number
  pageSize: number
  sorting: SortingState
  columnFilters: ColumnFiltersState
  globalFilter: string
}

export type TableQueryResult<TData> = {
  rows: TData[]
  pageCount: number
  totalCount: number
}

export type ColumnCellType =
  | "text"
  | "badge"
  | "date"
  | "number"
  | "boolean"
  | "actions"
  | "custom"

export type RowAction<TData> = {
  id: string
  label: string
  icon?: LucideIcon
  variant?: "default" | "destructive"
  hidden?: (row: TData) => boolean
  disabled?: (row: TData) => boolean
  onClick: (row: TData) => void
}

export type BulkAction<TData> = {
  id: string
  label: string
  icon?: LucideIcon
  variant?: "default" | "destructive"
  onClick: (rows: TData[]) => void
}

export type ColumnConfig<TData> = {
  id: string
  accessorKey?: keyof TData & string
  header: string
  cell?: ColumnCellType
  sortable?: boolean
  filterable?: boolean
  searchable?: boolean
  hidden?: boolean
  enableHiding?: boolean
  size?: number
  meta?: Record<string, unknown>
  format?: string
  badgeVariant?: (value: unknown) => "default" | "secondary" | "destructive" | "outline"
  badgeLabel?: (value: unknown) => string
  badgeClassName?: (value: unknown) => string | undefined
}

export type DataTableConfig<TData> = {
  id: string
  columns: ColumnConfig<TData>[]
  data?: TData[]
  mode?: TableMode
  getRowId?: (row: TData) => string
  enableRowSelection?: boolean
  enableGlobalSearch?: boolean
  enableColumnVisibility?: boolean
  showToolbar?: boolean
  pageSize?: number
  pageSizeOptions?: number[]
  loading?: boolean
  emptyTitle?: string
  emptyDescription?: string
  rowActions?: RowAction<TData>[]
  bulkActions?: BulkAction<TData>[]
  onQuery?: (params: TableQueryParams) => Promise<TableQueryResult<TData>>
  onRowClick?: (row: TData) => void
}

export type CellRendererProps<TData> = {
  value: unknown
  row: Row<TData>
  column: ColumnConfig<TData>
}

export function defineTableConfig<TData>(
  config: DataTableConfig<TData>,
): DataTableConfig<TData> {
  return config
}
