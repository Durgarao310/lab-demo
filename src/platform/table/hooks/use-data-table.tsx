import type { ComponentType } from "react"
import { useCallback, useEffect, useMemo, useState } from "react"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import { cellRegistry } from "../registry"
import type { CellRendererProps, ColumnConfig, DataTableConfig, TableQueryParams, TableQueryResult } from "../types"
import { getActionsColumnWidth } from "../utils/action-column"

function buildColumnDefs<TData>(
  columns: ColumnConfig<TData>[],
  rowActions?: DataTableConfig<TData>["rowActions"],
): ColumnDef<TData>[] {
  return columns
    .filter((column) => !column.hidden)
    .map((column) => {
      const cellType = column.cell ?? "text"
      const isActionsColumn = cellType === "actions"
      const actionColumnWidth = isActionsColumn
        ? (column.size ?? getActionsColumnWidth(rowActions?.length ?? 1))
        : column.size

      return {
        id: column.id,
        accessorKey: column.accessorKey,
        header: column.header,
        enableSorting: column.sortable ?? true,
        enableHiding: column.enableHiding ?? true,
        enableResizing: !isActionsColumn,
        size: actionColumnWidth,
        minSize: isActionsColumn ? actionColumnWidth : undefined,
        maxSize: isActionsColumn ? actionColumnWidth : undefined,
        meta: isActionsColumn ? { isActionsColumn: true } : undefined,
        cell: ({ row, getValue }) => {
          const value = getValue()
          const CellComponent = cellRegistry.get(cellType)

          if (cellType === "actions" && rowActions) {
            const Actions = CellComponent as ComponentType<
              CellRendererProps<TData> & {
                actions: NonNullable<DataTableConfig<TData>["rowActions"]>
              }
            >

            return (
              <Actions
                value={value}
                row={row}
                column={column}
                actions={rowActions}
              />
            )
          }

          const Cell = CellComponent as unknown as ComponentType<
            CellRendererProps<TData>
          >

          return <Cell value={value} row={row} column={column} />
        },
      } satisfies ColumnDef<TData>
    })
}

export function useDataTable<TData>(config: DataTableConfig<TData>) {
  const mode = config.mode ?? "client"
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: config.pageSize ?? 10,
  })
  const [serverData, setServerData] = useState<TableQueryResult<TData>>({
    rows: [],
    pageCount: 0,
    totalCount: 0,
  })
  const [isFetching, setIsFetching] = useState(false)

  const queryParams = useMemo<TableQueryParams>(
    () => ({
      pageIndex: pagination.pageIndex,
      pageSize: pagination.pageSize,
      sorting,
      columnFilters,
      globalFilter,
    }),
    [columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
  )

  const fetchServerData = useCallback(async () => {
    if (mode !== "server" || !config.onQuery) {
      return
    }

    setIsFetching(true)

    try {
      const result = await config.onQuery(queryParams)
      setServerData(result)
    } finally {
      setIsFetching(false)
    }
  }, [config, mode, queryParams])

  useEffect(() => {
    if (mode === "server") {
      void fetchServerData()
    }
  }, [fetchServerData, mode])

  const selectionColumn = useMemo<ColumnDef<TData> | null>(() => {
    if (!config.enableRowSelection) {
      return null
    }

    return {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected()
              ? true
              : table.getIsSomePageRowsSelected()
                ? "indeterminate"
                : false
          }
          onCheckedChange={(value) =>
            table.toggleAllPageRowsSelected(value === true)
          }
          aria-label="Select all rows"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(value === true)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
      size: 40,
    }
  }, [config.enableRowSelection])

  const columns = useMemo(() => {
    const dataColumns = buildColumnDefs(config.columns, config.rowActions)
    return selectionColumn ? [selectionColumn, ...dataColumns] : dataColumns
  }, [config.columns, config.rowActions, selectionColumn])

  const tableData = mode === "server" ? serverData.rows : (config.data ?? [])

  const table = useReactTable({
    data: tableData,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      rowSelection,
      pagination,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getRowId: config.getRowId,
    manualPagination: mode === "server",
    manualSorting: mode === "server",
    manualFiltering: mode === "server",
    pageCount: mode === "server" ? serverData.pageCount : undefined,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: mode === "client" ? getSortedRowModel() : undefined,
    getFilteredRowModel: mode === "client" ? getFilteredRowModel() : undefined,
    getPaginationRowModel:
      mode === "client" ? getPaginationRowModel() : undefined,
  })

  const selectedRows = useMemo(
    () => table.getSelectedRowModel().rows.map((row) => row.original),
    [table, rowSelection],
  )

  return {
    table,
    mode,
    isLoading: config.loading || isFetching,
    selectedRows,
    globalFilter,
    setGlobalFilter,
    totalCount:
      mode === "server" ? serverData.totalCount : table.getFilteredRowModel().rows.length,
    refetch: fetchServerData,
  }
}
