import { ArrowUpDown, Download, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { ConfirmDialog, Modal } from '../ui/Modal'

export type AdminColumn<T> = { key: string; label: string; render: (row: T) => ReactNode; csv?: (row: T) => string | number; sortValue?: (row: T) => string | number }
export type AdminFilter<T> = { label: string; key: keyof T & string; options: string[] }
export type AdminField<T> = { key: keyof T & string; label: string; type?: 'text' | 'number' | 'select' | 'textarea' | 'date'; options?: string[] }

type Props<T extends { id: string }> = {
  rows: T[]
  columns: AdminColumn<T>[]
  filters?: AdminFilter<T>[]
  searchText: (row: T) => string
  editFields: AdminField<T>[]
  onSave: (row: T) => void
  onDelete?: (row: T) => void
  onAdd?: () => void
  makeNewRow?: () => T
  addLabel?: string
  exportName: string
  pageSize?: number
  emptyLabel?: string
}

export function AdminTable<T extends { id: string }>({
  rows, columns, filters = [], searchText, editFields, onSave, onDelete, onAdd, makeNewRow, addLabel = 'Add record', exportName, pageSize = 6, emptyLabel = 'No records match this view.',
}: Props<T>) {
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState<Record<string, string>>({})
  const [sortKey, setSortKey] = useState('')
  const [page, setPage] = useState(0)
  const [editing, setEditing] = useState<T | null>(null)
  const [deleting, setDeleting] = useState<T | null>(null)

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = rows.filter((row) => {
      const matchesSearch = !term || searchText(row).toLowerCase().includes(term)
      const matchesFilters = filters.every((filter) => !filterValues[filter.key] || filterValues[filter.key] === 'All' || String(row[filter.key]) === filterValues[filter.key])
      return matchesSearch && matchesFilters
    })
    const column = columns.find((item) => item.key === sortKey)
    if (column?.sortValue) return [...list].sort((a, b) => String(column.sortValue!(a)).localeCompare(String(column.sortValue!(b)), undefined, { numeric: true }))
    return list
  }, [rows, query, filters, filterValues, columns, sortKey, searchText])
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(page, pages - 1)
  const visible = filtered.slice(current * pageSize, current * pageSize + pageSize)

  const exportCsv = () => {
    const header = ['ID', ...columns.map((column) => column.label)]
    const body = filtered.map((row) => [row.id, ...columns.map((column) => column.csv ? column.csv(row) : '')])
    const csv = [header, ...body].map((line) => line.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `${exportName}.csv`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="card">
        <div className="admin-table-toolbar">
          <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search records…" value={query} onChange={(event) => { setQuery(event.target.value); setPage(0) }} aria-label="Search records" style={{ minHeight: 31, fontSize: 10, paddingLeft: 30 }} /></div>
          {filters.map((filter) => (
            <select key={filter.key} className="select" value={filterValues[filter.key] ?? 'All'} onChange={(event) => { setFilterValues({ ...filterValues, [filter.key]: event.target.value }); setPage(0) }} aria-label={`Filter by ${filter.label}`}>
              <option value="All">All {filter.label.toLowerCase()}</option>
              {filter.options.map((option) => <option key={option}>{option}</option>)}
            </select>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--muted)' }}>{filtered.length} records</span>
          <button className="btn btn-sm" onClick={exportCsv}><Download /> CSV</button>
          {(onAdd || makeNewRow) && <button className="btn btn-sm btn-primary" onClick={() => { if (makeNewRow) setEditing(makeNewRow()); else onAdd?.() }}><Plus /> {addLabel}</button>}
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead><tr>{columns.map((column) => <th key={column.key}><button className="hstack gap-1" style={{ color: 'inherit', font: 'inherit', textTransform: 'inherit', letterSpacing: 'inherit' }} onClick={() => setSortKey(sortKey === column.key ? '' : column.key)}>{column.label}{column.sortValue && <ArrowUpDown size={9} style={{ opacity: sortKey === column.key ? 1 : .35 }} />}</button></th>)}<th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => <td key={column.key}>{column.render(row)}</td>)}
                  <td><div className="table-actions"><button className="btn btn-ghost btn-icon btn-sm" onClick={() => setEditing({ ...row })} aria-label="Edit record"><Pencil /></button>{onDelete && <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setDeleting(row)} aria-label="Delete record"><Trash2 /></button>}</div></td>
                </tr>
              ))}
              {visible.length === 0 && <tr><td colSpan={columns.length + 1}><div className="empty-state" style={{ padding: 28 }}><div className="empty-title">{emptyLabel}</div><p className="empty-text">Try another search or clear the filters.</p><button className="btn btn-sm" onClick={() => { setQuery(''); setFilterValues({}) }}>Clear filters</button></div></td></tr>}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>Showing {visible.length} of {filtered.length} · page {current + 1} of {pages}</span>
          <div className="pagination-btns">
            <button onClick={() => setPage(Math.max(0, current - 1))} disabled={current === 0}>‹</button>
            {Array.from({ length: pages }, (_, index) => <button key={index} className={index === current ? 'active' : ''} onClick={() => setPage(index)}>{index + 1}</button>)}
            <button onClick={() => setPage(Math.min(pages - 1, current + 1))} disabled={current === pages - 1}>›</button>
          </div>
        </div>
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? 'Edit record' : 'Create record'} subtitle="Changes are saved to the local demo." footer={<><button className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button><button className="btn btn-primary" onClick={() => { if (editing) { onSave(editing); setEditing(null) } }}>{editing?.id ? 'Save changes' : 'Create record'}</button></>}>
        {editing && (
          <div className="form-stack">
            {editFields.map((field) => (
              <div className="field" key={field.key}>
                <label className="field-label" htmlFor={`admin-field-${field.key}`}>{field.label}</label>
                {field.type === 'select' ? (
                  <select id={`admin-field-${field.key}`} className="select" value={String(editing[field.key] ?? '')} onChange={(event) => setEditing({ ...editing, [field.key]: event.target.value })}>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>
                ) : field.type === 'textarea' ? (
                  <textarea id={`admin-field-${field.key}`} className="textarea" value={String(editing[field.key] ?? '')} onChange={(event) => setEditing({ ...editing, [field.key]: event.target.value })} />
                ) : (
                  <input id={`admin-field-${field.key}`} className="input" type={field.type ?? 'text'} value={String(editing[field.key] ?? '')} onChange={(event) => setEditing({ ...editing, [field.key]: field.type === 'number' ? Number(event.target.value) : event.target.value })} />
                )}
              </div>
            ))}
          </div>
        )}
      </Modal>
      <ConfirmDialog open={Boolean(deleting)} onClose={() => setDeleting(null)} onConfirm={() => { if (deleting && onDelete) onDelete(deleting) }} title="Delete this record?" body="This removes the record from the local admin demo. Other demo data is not affected." confirmLabel="Delete record" danger />
    </>
  )
}
