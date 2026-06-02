import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, ArrowDown } from 'lucide-react'
import { cn } from '@/lib/cn'

export interface SheetColumn<T> {
  key: string
  label: string
  width?: number
  render?: (row: T) => React.ReactNode
  sortable?: boolean
  getValue?: (row: T) => number | string
  frozen?: boolean
  align?: 'left' | 'right' | 'center'
  editable?: boolean
  getEditValue?: (row: T) => string
}

export type Density = 'comfortable' | 'compact' | 'dense'

interface Props<T> {
  columns: SheetColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  density?: Density
  onRowClick?: (row: T) => void
  selected?: Set<string>
  onSelectChange?: (next: Set<string>) => void
  onCellEdit?: (rowId: string, columnKey: string, newValue: string) => void
  cellOverrides?: Map<string, string> // key = `${rowId}::${columnKey}`
  className?: string
}

const ROW_H: Record<Density, number> = { comfortable: 56, compact: 40, dense: 32 }
const TEXT_SIZE: Record<Density, string> = {
  comfortable: 'text-sm',
  compact: 'text-[0.8125rem]',
  dense: 'text-xs',
}

export function SheetTable<T>(props: Props<T>) {
  const { columns, rows, rowKey, density = 'compact', onRowClick, selected, onSelectChange, onCellEdit, cellOverrides, className } = props
  const [sortBy, setSortBy] = React.useState<string | null>(null)
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('desc')
  const [editing, setEditing] = React.useState<{ rowId: string; colKey: string } | null>(null)
  const [justSaved, setJustSaved] = React.useState<string | null>(null) // `${rowId}::${colKey}`
  const editRef = React.useRef<HTMLSpanElement | null>(null)
  const [arrivalDone, setArrivalDone] = React.useState(false)

  React.useEffect(() => {
    const t = window.setTimeout(() => setArrivalDone(true), columns.length * 80 + 600)
    return () => window.clearTimeout(t)
  }, [columns.length])

  const sortedRows = React.useMemo(() => {
    if (!sortBy) return rows
    const col = columns.find((c) => c.key === sortBy)
    if (!col?.getValue) return rows
    const dir = sortDir === 'asc' ? 1 : -1
    return [...rows].sort((a, b) => {
      const av = col.getValue!(a)
      const bv = col.getValue!(b)
      if (av === bv) return 0
      return av > bv ? dir : -dir
    })
  }, [rows, columns, sortBy, sortDir])

  const allSelected = selected && selected.size === rows.length && rows.length > 0
  const toggleAll = () => {
    if (!onSelectChange) return
    if (allSelected) onSelectChange(new Set())
    else onSelectChange(new Set(rows.map(rowKey)))
  }

  const toggleRow = (id: string) => {
    if (!selected || !onSelectChange) return
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    onSelectChange(next)
  }

  const rowHeight = ROW_H[density]

  return (
    <div className={cn('overflow-auto rounded-md border border-mist-200 bg-mist-50', className)}>
      <table className="w-full" style={{ tableLayout: 'fixed' }}>
        <colgroup>
          {onSelectChange && <col style={{ width: 40 }} />}
          {columns.map((c) => (
            <col key={c.key} style={{ width: c.width ?? 160 }} />
          ))}
        </colgroup>
        <thead className="sticky top-0 z-10 bg-mist-100 border-b border-mist-200">
          <tr>
            {onSelectChange && (
              <th className="text-center px-2" style={{ height: rowHeight }}>
                <input
                  type="checkbox"
                  className="rounded-sm accent-jade-500"
                  checked={allSelected}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((col, i) => {
              const active = sortBy === col.key
              return (
                <motion.th
                  key={col.key}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: arrivalDone ? 0 : i * 0.08 }}
                  className={cn(
                    'text-left px-3 text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold font-sans border-r border-mist-100 last:border-r-0',
                    col.align === 'right' && 'text-right',
                    col.align === 'center' && 'text-center',
                  )}
                  style={{ height: rowHeight }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!col.sortable) return
                      if (sortBy === col.key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
                      else {
                        setSortBy(col.key)
                        setSortDir('desc')
                      }
                    }}
                    disabled={!col.sortable}
                    className={cn(
                      'inline-flex items-center gap-1 hover:text-forest-500',
                      col.sortable && 'cursor-pointer',
                      active && 'text-forest-500',
                    )}
                  >
                    {col.label}
                    {col.sortable &&
                      (active ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : (
                          <ArrowDown className="h-3 w-3" />
                        )
                      ) : null)}
                  </button>
                </motion.th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row, ri) => {
            const id = rowKey(row)
            const isSelected = selected?.has(id)
            return (
              <motion.tr
                key={id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22, delay: arrivalDone ? 0 : Math.min(ri, 12) * 0.02 }}
                className={cn(
                  'border-b border-mist-100 hover:bg-mist-100/50 cursor-pointer transition-colors',
                  isSelected && 'bg-jade-50/40',
                )}
                onClick={() => onRowClick?.(row)}
                style={{ height: rowHeight }}
              >
                {onSelectChange && (
                  <td className="text-center px-2" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      className="rounded-sm accent-jade-500"
                      checked={!!isSelected}
                      onChange={() => toggleRow(id)}
                    />
                  </td>
                )}
                {columns.map((col, ci) => {
                  const cellKey = `${id}::${col.key}`
                  const isEditing = editing?.rowId === id && editing.colKey === col.key
                  const wasJustSaved = justSaved === cellKey
                  const override = cellOverrides?.get(cellKey)
                  const onCellDouble = (ev: React.MouseEvent) => {
                    if (!col.editable || !onCellEdit) return
                    ev.stopPropagation()
                    setEditing({ rowId: id, colKey: col.key })
                  }
                  return (
                    <motion.td
                      key={col.key}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.22, delay: arrivalDone ? 0 : ci * 0.08 }}
                      onDoubleClick={onCellDouble}
                      className={cn(
                        'px-3 border-r border-mist-100 last:border-r-0 text-forest-500 relative',
                        TEXT_SIZE[density],
                        col.align === 'right' && 'text-right',
                        col.align === 'center' && 'text-center',
                        col.editable && 'cursor-text',
                        isEditing && 'bg-jade-50/40 ring-1 ring-inset ring-jade-500',
                      )}
                    >
                      {isEditing && col.getEditValue ? (
                        <span
                          ref={editRef}
                          contentEditable
                          suppressContentEditableWarning
                          autoFocus
                          className="block outline-none truncate"
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              const value = (e.target as HTMLElement).textContent ?? ''
                              onCellEdit?.(id, col.key, value)
                              setEditing(null)
                              setJustSaved(cellKey)
                              window.setTimeout(() => setJustSaved(null), 1600)
                            } else if (e.key === 'Escape') {
                              e.preventDefault()
                              setEditing(null)
                            }
                          }}
                          onBlur={(e) => {
                            const value = e.currentTarget.textContent ?? ''
                            onCellEdit?.(id, col.key, value)
                            setEditing(null)
                            setJustSaved(cellKey)
                            window.setTimeout(() => setJustSaved(null), 1600)
                          }}
                        >
                          {override ?? col.getEditValue(row)}
                        </span>
                      ) : (
                        <div className="truncate">
                          {col.editable && override !== undefined ? override : col.render ? col.render(row) : null}
                        </div>
                      )}
                      {wasJustSaved && (
                        <motion.span
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute -bottom-4 left-3 text-[0.625rem] font-mono text-success-600"
                        >
                          ✓ Saved
                        </motion.span>
                      )}
                    </motion.td>
                  )
                })}
              </motion.tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
