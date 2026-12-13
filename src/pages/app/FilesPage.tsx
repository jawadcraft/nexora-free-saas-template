import { Download, FileArchive, FileText, Folder, FolderOpen, Search, Trash2, Upload } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { useToastStore } from '../../stores/useToastStore'
import type { FileRecord } from '../../types'
import { Avatar } from '../../components/ui/Avatar'
import { ConfirmDialog, Modal } from '../../components/ui/Modal'
import { EmptyState, PageHeader } from '../../components/ui/PagePrimitives'

const formatSize = (bytes: number) => bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`
const categoryColor: Record<FileRecord['category'], string> = { Design: 'var(--accent)', Document: 'var(--info)', Data: 'var(--teal)', Brand: 'var(--warning)', Media: 'var(--danger)' }

export function FilesPage() {
  usePageMeta('Files', 'Folders, assets and storage metadata in the NEXORA workspace.')
  const { files, teamMembers, addFile, renameFile, deleteFile, session } = useAppStore()
  const pushToast = useToastStore((state) => state.push)
  const [folder, setFolder] = useState('All files')
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('recent')
  const [selected, setSelected] = useState<FileRecord | null>(null)
  const [rename, setRename] = useState('')
  const [confirm, setConfirm] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const folders = useMemo(() => ['All files', ...Array.from(new Set(files.map((file) => file.folder)))], [files])
  const filtered = useMemo(() => files.filter((file) => (folder === 'All files' || file.folder === folder) && (category === 'All' || file.category === category) && (!query.trim() || file.name.toLowerCase().includes(query.trim().toLowerCase())))
    .sort((a, b) => sort === 'size' ? b.size - a.size : sort === 'name' ? a.name.localeCompare(b.name) : +new Date(b.updatedAt) - +new Date(a.updatedAt)), [files, folder, category, query, sort])
  const total = files.reduce((sum, file) => sum + file.size, 0)
  const categories = Array.from(new Set(files.map((file) => file.category)))

  const upload = (list: FileList | null) => {
    if (!list) return
    Array.from(list).forEach((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
      const cat: FileRecord['category'] = ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext) ? 'Media' : ['csv', 'json', 'xlsx'].includes(ext) ? 'Data' : ['fig', 'svg'].includes(ext) ? 'Design' : 'Document'
      addFile({ name: file.name, folder: folder === 'All files' ? 'Uploads' : folder, category: cat, size: file.size, ownerId: session?.userId ?? 'tm1', kind: ext.toUpperCase() || 'FILE' })
    })
    pushToast({ title: 'File metadata added', text: 'Nothing was uploaded to a server; names and sizes are stored locally.', tone: 'success' })
    if (inputRef.current) inputRef.current.value = ''
  }

  const openDetail = (file: FileRecord) => { setSelected(file); setRename(file.name) }
  const saveRename = () => {
    if (!selected || !rename.trim()) return
    renameFile(selected.id, rename.trim())
    setSelected({ ...selected, name: rename.trim() })
    pushToast({ title: 'File renamed', tone: 'success' })
  }
  const download = (file: FileRecord) => {
    pushToast({ title: 'Download simulated', text: `${file.name} · file contents are not stored in this demo.`, tone: 'info' })
  }
  const remove = () => { if (selected) { deleteFile(selected.id); setSelected(null); pushToast({ title: 'File removed', tone: 'info' }) } }

  return (
    <>
      <PageHeader kicker="Workspace / Files" title="Files" subtitle="A local file workspace: folders, categories, metadata and honest storage limits. No cloud upload is claimed." actions={<><input ref={inputRef} type="file" multiple hidden onChange={(event) => upload(event.target.files)} /><button className="btn btn-primary btn-sm" onClick={() => inputRef.current?.click()}><Upload /> Upload files</button></>} />
      <div className="file-layout">
        <aside>
          <div className="card card-pad" style={{ padding: 10 }}>
            <div className="side-section-label" style={{ padding: '4px 9px 6px' }}>Folders</div>
            <div className="folder-list">
              {folders.map((item) => <button key={item} className={`folder-link ${folder === item ? 'active' : ''}`} onClick={() => setFolder(item)}>{item === 'All files' ? <FolderOpen /> : <Folder />} <span style={{ marginLeft: 0, flex: 1 }}>{item}</span><span>{item === 'All files' ? files.length : files.filter((file) => file.folder === item).length}</span></button>)}
            </div>
          </div>
          <div className="card card-pad" style={{ marginTop: 10 }}>
            <div className="hstack between"><span className="card-title">Storage</span><span className="mono" style={{ color: 'var(--faint)' }}>{formatSize(total)}</span></div>
            <div className="storage-bar" style={{ marginTop: 10 }}>
              {categories.map((cat) => <span key={cat} style={{ width: `${(files.filter((file) => file.category === cat).reduce((sum, file) => sum + file.size, 0) / total) * 100}%`, background: categoryColor[cat] }} />)}
            </div>
            <div className="storage-legend">{categories.map((cat) => <span key={cat}><i style={{ background: categoryColor[cat] }} /> {cat} {formatSize(files.filter((file) => file.category === cat).reduce((sum, file) => sum + file.size, 0))}</span>)}</div>
            <p style={{ fontSize: 8.5, color: 'var(--faint)', marginTop: 9 }}>Metadata only · 25 MB demo allowance</p>
          </div>
          <div className="dropzone" style={{ marginTop: 10, padding: 15 }}>
            <Upload />
            <strong>Drop files here</strong>
            <p>or use the upload button. Only names and sizes are kept.</p>
            <button className="btn btn-sm full" onClick={() => inputRef.current?.click()}>Choose files</button>
          </div>
        </aside>
        <div>
          <div className="toolbar">
            <div className="input-group"><Search className="input-icon" /><input className="input" placeholder="Search files…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search files" /></div>
            <select className="select" value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter category"><option value="All">All categories</option>{['Design', 'Document', 'Data', 'Brand', 'Media'].map((item) => <option key={item}>{item}</option>)}</select>
            <select className="select" value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort files"><option value="recent">Recently updated</option><option value="name">Name A–Z</option><option value="size">Largest first</option></select>
            <span className="toolbar-spacer" /><span style={{ fontSize: 9.5, color: 'var(--muted)' }}>{filtered.length} files</span>
          </div>
          {filtered.length === 0 ? <div className="card"><EmptyState title="This folder is quiet." text="Try another folder or upload a file to see the local metadata flow." action={<button className="btn btn-sm" onClick={() => inputRef.current?.click()}>Upload a file</button>} /></div> : (
            <div className="file-grid">
              {filtered.map((file) => {
                const owner = teamMembers.find((member) => member.id === file.ownerId)
                return (
                  <button className="file-card" key={file.id} onClick={() => openDetail(file)} style={{ textAlign: 'left' }}>
                    <span className="file-icon" style={{ color: categoryColor[file.category], background: `color-mix(in srgb, ${categoryColor[file.category]} 12%, var(--surface))` }}>{file.kind.slice(0, 3)}</span>
                    <h4>{file.name}</h4>
                    <p>{file.folder} · {owner?.name.split(' ')[0]}</p>
                    <div className="file-card-foot"><span>{formatSize(file.size)}</span><span>{new Date(file.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></div>
                  </button>
                )
              })}
            </div>
          )}
          <div className="card card-pad" style={{ marginTop: 12, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <FileArchive size={18} style={{ color: 'var(--accent)' }} />
            <div style={{ flex: 1 }}><strong style={{ fontSize: 11 }}>{files.length} assets in the demo index</strong><p style={{ fontSize: 9.5, color: 'var(--muted)' }}>Files are metadata records. Uploading a real file adds its name and size to local state only.</p></div>
            <span className="badge badge-outline no-dot">Local only</span>
          </div>
        </div>
      </div>
      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name ?? 'File'} subtitle="File details and local actions" footer={selected ? <><button className="btn btn-danger" onClick={() => setConfirm(true)}><Trash2 /> Delete</button><button className="btn" onClick={() => download(selected)}><Download /> Download</button><button className="btn btn-primary" onClick={saveRename}>Save name</button></> : null}>
        {selected && (
          <div className="form-stack">
            <div className="hstack gap-3"><span className="file-icon" style={{ width: 45, height: 52, fontSize: 8, color: categoryColor[selected.category], background: `color-mix(in srgb, ${categoryColor[selected.category]} 12%, var(--surface))` }}>{selected.kind.slice(0, 3)}</span><div><strong style={{ fontSize: 13 }}>{selected.name}</strong><div style={{ fontSize: 10, color: 'var(--muted)' }}>{selected.folder} · {selected.category}</div></div></div>
            <div className="form-grid">
              <div className="field"><span className="field-label">Size</span><div className="panel-flat" style={{ padding: '8px 10px', fontSize: 11 }}>{formatSize(selected.size)}</div></div>
              <div className="field"><span className="field-label">Type</span><div className="panel-flat" style={{ padding: '8px 10px', fontSize: 11 }}>{selected.kind}</div></div>
            </div>
            <div className="field"><label className="field-label" htmlFor="file-rename">Rename file</label><input id="file-rename" className="input" value={rename} onChange={(event) => setRename(event.target.value)} /></div>
            <div className="hstack gap-2" style={{ fontSize: 9.5, color: 'var(--muted)' }}><Avatar name={teamMembers.find((member) => member.id === selected.ownerId)?.name ?? 'Demo'} size="sm" /> Owned by {teamMembers.find((member) => member.id === selected.ownerId)?.name} · updated {new Date(selected.updatedAt).toLocaleDateString()}</div>
            <div className="panel-flat" style={{ padding: 11, fontSize: 9.5, color: 'var(--muted)' }}><FileText size={11} style={{ display: 'inline', marginRight: 4 }} /> Download is simulated. This demo stores metadata, not file contents.</div>
          </div>
        )}
      </Modal>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={remove} title="Remove this file?" body="The metadata record is deleted from local state. This does not affect any real file on your device." confirmLabel="Remove file" danger />
    </>
  )
}
