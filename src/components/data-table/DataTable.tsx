import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import type {
  ColumnDef,
  OnChangeFn,
  PaginationState,
  SortingState,
} from '@tanstack/react-table'
import { useTranslation } from 'react-i18next'
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select-menu'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/cn'

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  sorting: SortingState
  onSortingChange: OnChangeFn<SortingState>
  pagination: PaginationState
  onPaginationChange: OnChangeFn<PaginationState>
  /** Total row count across all pages (server `totalCount`). */
  rowCount: number
  isLoading?: boolean
  isFetching?: boolean
  isError?: boolean
  onRetry?: () => void
  emptyMessage?: string
}

const PAGE_SIZES = [10, 20, 50, 100]

/**
 * Reusable server-driven table: manual pagination + sorting (state lives in the
 * parent, typically via `useServerTable`), RTL-aware, with loading / empty / error states.
 */
export function DataTable<TData, TValue>({
  columns,
  data,
  sorting,
  onSortingChange,
  pagination,
  onPaginationChange,
  rowCount,
  isLoading,
  isFetching,
  isError,
  onRetry,
  emptyMessage,
}: DataTableProps<TData, TValue>) {
  const { t } = useTranslation()
  const pageCount = Math.max(1, Math.ceil(rowCount / pagination.pageSize))

  const table = useReactTable({
    data,
    columns,
    state: { sorting, pagination },
    onSortingChange,
    onPaginationChange,
    manualPagination: true,
    manualSorting: true,
    pageCount,
    getCoreRowModel: getCoreRowModel(),
  })

  const colSpan = columns.length || 1
  const skeletonRows = Math.min(pagination.pageSize, 8)

  return (
    <div className="space-y-3">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((header) => {
                  const canSort = header.column.getCanSort()
                  const sorted = header.column.getIsSorted()
                  const size = header.column.columnDef.size
                  return (
                    <TableHead key={header.id} style={size ? { width: size } : undefined}>
                      {header.isPlaceholder ? null : canSort ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className="inline-flex items-center gap-1 hover:text-foreground"
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {sorted === 'asc' ? (
                            <ArrowUp className="size-3.5" />
                          ) : sorted === 'desc' ? (
                            <ArrowDown className="size-3.5" />
                          ) : (
                            <ChevronsUpDown className="size-3.5 opacity-50" />
                          )}
                        </button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: skeletonRows }).map((_, ri) => (
                <TableRow key={`sk-${ri}`}>
                  {columns.map((_c, ci) => (
                    <TableCell key={ci}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={colSpan} className="h-32 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <AlertCircle className="size-5 text-destructive" />
                    <p>{t('states.error')}</p>
                    {onRetry && (
                      <Button variant="outline" size="sm" onClick={onRetry}>
                        {t('actions.retry')}
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={colSpan} className="h-32 text-center text-muted-foreground">
                  {emptyMessage ?? t('grid.empty')}
                </TableCell>
              </TableRow>
            ) : (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className={cn(isFetching && 'opacity-60 transition-opacity')}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span>{t('grid.rowsPerPage')}</span>
          <Select
            name="rowsPerPage"
            aria-label={t('grid.rowsPerPage')}
            className="h-8 w-auto gap-1 bg-transparent px-2"
            value={String(pagination.pageSize)}
            onChange={(e) => onPaginationChange({ pageIndex: 0, pageSize: Number(e.target.value) })}
          >
            {PAGE_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-muted-foreground">
            {t('grid.pageOf', { page: pagination.pageIndex + 1, pages: pageCount })}
          </span>
          <span className="text-muted-foreground">{t('grid.total', { count: rowCount })}</span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage() || isLoading}
              aria-label={t('grid.previous')}
            >
              <ChevronLeft className="rtl:hidden" />
              <ChevronRight className="hidden rtl:block" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage() || isLoading}
              aria-label={t('grid.next')}
            >
              <ChevronRight className="rtl:hidden" />
              <ChevronLeft className="hidden rtl:block" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
