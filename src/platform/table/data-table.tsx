import { memo } from "react"
import { SearchIcon } from "lucide-react"
import { flexRender } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { FormInput } from "@/platform/primitives/form-input"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"
import { useDataTable } from "./hooks/use-data-table"
import { TableColumnVisibilityMenu } from "./table-column-visibility-menu"
import type { BulkAction, DataTableConfig } from "./types"
import {
  getActionColumnSizeStyle,
  isActionsColumn,
  stickyActionCellClassName,
  stickyActionHeadClassName,
} from "./utils/action-column"

export type DataTableState<TData> = ReturnType<typeof useDataTable<TData>>

export type DataTableProps<TData> = {
  config: DataTableConfig<TData>
  className?: string
}

export type DataTableViewProps<TData> = DataTableProps<TData> & {
  tableState: DataTableState<TData>
}

const TableLoadingState = memo(function TableLoadingState({
  columns,
  rows = 5,
  actionColumnSize,
  hasActionColumn = false,
}: {
  columns: number
  rows?: number
  actionColumnSize?: number
  hasActionColumn?: boolean
}) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow key={rowIndex} className="group">
          {Array.from({ length: columns }).map((__, colIndex) => {
            const isActionColumn =
              hasActionColumn && colIndex === columns - 1

            return (
              <TableCell
                key={colIndex}
                className={cn(isActionColumn && stickyActionCellClassName)}
                style={
                  isActionColumn && actionColumnSize
                    ? getActionColumnSizeStyle(actionColumnSize)
                    : undefined
                }
              >
                <Skeleton className="h-4 w-full" />
              </TableCell>
            )
          })}
        </TableRow>
      ))}
    </>
  )
})

function BulkActionsBar<TData>({
  actions,
  selectedCount,
  onAction,
}: {
  actions: BulkAction<TData>[]
  selectedCount: number
  onAction: (action: BulkAction<TData>) => void
}) {
  if (selectedCount === 0) {
    return null
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm">
      <span>{selectedCount} selected</span>
      {actions.map((action) => {
        const Icon = action.icon

        return (
          <Button
            key={action.id}
            type="button"
            size="sm"
            variant={action.variant === "destructive" ? "destructive" : "outline"}
            onClick={() => onAction(action)}
          >
            {Icon ? <Icon /> : null}
            {action.label}
          </Button>
        )
      })}
    </div>
  )
}

function shouldShowToolbar<TData>(config: DataTableConfig<TData>) {
  if (config.showToolbar === false) {
    return false
  }

  if (config.showToolbar === true) {
    return true
  }

  return (
    config.enableGlobalSearch !== false ||
    config.enableColumnVisibility !== false
  )
}

export function DataTableView<TData>({
  config,
  className,
  tableState,
}: DataTableViewProps<TData>) {
  const {
    table,
    isLoading,
    selectedRows,
    globalFilter,
    setGlobalFilter,
    totalCount,
  } = tableState

  const visibleColumnCount = table.getVisibleLeafColumns().length
  const pageCount = table.getPageCount()
  const currentPage = table.getState().pagination.pageIndex
  const actionColumn = table
    .getVisibleLeafColumns()
    .find((column) =>
      isActionsColumn(column.id, column.columnDef.meta),
    )
  const showToolbar = shouldShowToolbar(config)

  return (
    <div className={cn("flex min-w-0 w-full max-w-full flex-col gap-4", className)}>
      {showToolbar ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {config.enableGlobalSearch !== false ? (
            <div className="relative w-full max-w-sm">
              <SearchIcon className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <FormInput
                value={globalFilter}
                onChange={(event) => setGlobalFilter(event.target.value)}
                placeholder="Search..."
                className="pl-8"
              />
            </div>
          ) : (
            <div />
          )}

          {config.enableColumnVisibility !== false ? (
            <TableColumnVisibilityMenu table={table} />
          ) : null}
        </div>
      ) : null}

      {config.bulkActions ? (
        <BulkActionsBar
          actions={config.bulkActions}
          selectedCount={selectedRows.length}
          onAction={(action) => action.onClick(selectedRows)}
        />
      ) : null}

      <div className="min-w-0 overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const isActionColumn = isActionsColumn(
                    header.column.id,
                    header.column.columnDef.meta,
                  )
                  const columnSize = header.getSize()

                  return (
                  <TableHead
                    key={header.id}
                    className={cn(isActionColumn && stickyActionHeadClassName)}
                    style={
                      isActionColumn
                        ? getActionColumnSizeStyle(columnSize)
                        : { width: columnSize }
                    }
                  >
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <button
                        type="button"
                        className="flex items-center gap-1 font-medium"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {{
                          asc: " ↑",
                          desc: " ↓",
                        }[header.column.getIsSorted() as string] ?? null}
                      </button>
                    ) : (
                      flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )
                    )}
                  </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableLoadingState
                columns={visibleColumnCount}
                hasActionColumn={Boolean(actionColumn)}
                actionColumnSize={actionColumn?.getSize()}
              />
            ) : table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={visibleColumnCount}>
                  <Empty className="border-0">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <SearchIcon />
                      </EmptyMedia>
                      <EmptyTitle>
                        {config.emptyTitle ?? "No results found"}
                      </EmptyTitle>
                      <EmptyDescription>
                        {config.emptyDescription ??
                          "Try adjusting your search or filters."}
                      </EmptyDescription>
                    </EmptyHeader>
                  </Empty>
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  className={cn(
                    "group",
                    config.onRowClick ? "cursor-pointer" : undefined,
                  )}
                  onClick={() => config.onRowClick?.(row.original)}
                >
                  {row.getVisibleCells().map((cell) => {
                    const isActionColumn = isActionsColumn(
                      cell.column.id,
                      cell.column.columnDef.meta,
                    )
                    const columnSize = cell.column.getSize()

                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          isActionColumn && stickyActionCellClassName,
                        )}
                        style={
                          isActionColumn
                            ? getActionColumnSizeStyle(columnSize)
                            : undefined
                        }
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {totalCount} total row{totalCount === 1 ? "" : "s"}
        </p>

        {pageCount > 1 ? (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(event) => {
                    event.preventDefault()
                    table.previousPage()
                  }}
                  aria-disabled={!table.getCanPreviousPage()}
                  className={
                    !table.getCanPreviousPage()
                      ? "pointer-events-none opacity-50"
                      : undefined
                  }
                />
              </PaginationItem>
              <PaginationItem>
                <span className="px-3 text-sm">
                  Page {currentPage + 1} of {pageCount}
                </span>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(event) => {
                    event.preventDefault()
                    table.nextPage()
                  }}
                  aria-disabled={!table.getCanNextPage()}
                  className={
                    !table.getCanNextPage()
                      ? "pointer-events-none opacity-50"
                      : undefined
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ) : null}
      </div>
    </div>
  )
}

export function DataTable<TData>({ config, className }: DataTableProps<TData>) {
  const tableState = useDataTable(config)

  return (
    <DataTableView
      config={config}
      className={className}
      tableState={tableState}
    />
  )
}
