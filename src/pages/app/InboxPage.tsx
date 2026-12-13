import { Paperclip, Search, Send, Users } from 'lucide-react'
import { useState } from 'react'
import { usePageMeta } from '../../hooks/usePageMeta'
import { useAppStore } from '../../stores/useAppStore'
import { Avatar, AvatarStack } from '../../components/ui/Avatar'
import { PageHeader } from '../../components/ui/PagePrimitives'

export function InboxPage() {
  usePageMeta('Inbox', 'Simulated team conversations in the NEXORA workspace.')
  const { conversations, teamMembers, sendMessage, session } = useAppStore()
  const [selectedId, setSelectedId] = useState(conversations[0]?.id ?? '')
  const [query, setQuery] = useState('')
  const [reply, setReply] = useState('')
  const filtered = conversations.filter((conversation) => !query.trim() || `${conversation.subject} ${conversation.messages.map((message) => message.body).join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()))
  const selected = conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0]
  const participants = selected?.participantIds.map((id) => teamMembers.find((member) => member.id === id)).filter(Boolean) ?? []

  const send = () => {
    if (!selected || !reply.trim()) return
    sendMessage(selected.id, reply.trim())
    setReply('')
  }

  return (
    <>
      <PageHeader kicker="Workspace / Inbox" title="Inbox" subtitle="Threaded team conversations. Messages are local demo data; replies persist in this browser." actions={<span className="demo-band"><i /> Simulated messages</span>} />
      <div className="inbox-layout">
        <aside className="inbox-list">
          <div className="inbox-list-head"><div className="input-group"><Search className="input-icon" /><input className="input" style={{ minHeight: 32, fontSize: 10.5, paddingLeft: 31 }} placeholder="Search conversations…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search conversations" /></div></div>
          {filtered.map((conversation) => {
            const last = conversation.messages[conversation.messages.length - 1]
            const sender = teamMembers.find((member) => member.id === last?.senderId)
            return (
              <button key={conversation.id} className={`conv-item ${selected?.id === conversation.id ? 'active' : ''}`} onClick={() => setSelectedId(conversation.id)}>
                <Avatar name={sender?.name ?? 'Team'} size="sm" />
                <div className="meta"><strong>{conversation.subject}</strong><p>{sender?.name.split(' ')[0]}: {last?.body}</p></div>
                <time>{last ? new Date(last.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : ''}</time>
                {conversation.unread > 0 && <span className="unread" />}
              </button>
            )
          })}
        </aside>
        {selected && (
          <section className="inbox-thread">
            <div className="inbox-thread-head">
              <div><h2>{selected.subject}</h2><span style={{ fontSize: 8.5, color: 'var(--muted)' }}>{participants.length} participants · demo thread</span></div>
              <AvatarStack names={participants.map((member) => member!.name)} />
              <select className="select mobile-only" value={selected.id} onChange={(event) => setSelectedId(event.target.value)} aria-label="Switch conversation" style={{ width: 130, minHeight: 30, fontSize: 9 }}>{conversations.map((conversation) => <option key={conversation.id} value={conversation.id}>{conversation.subject}</option>)}</select>
            </div>
            <div className="message-list">
              {selected.messages.map((message) => {
                const sender = teamMembers.find((member) => member.id === message.senderId)
                const mine = message.senderId === (session?.userId ?? 'tm1')
                return (
                  <div className={`message-row ${mine ? 'mine' : ''}`} key={message.id}>
                    <Avatar name={sender?.name ?? 'Team'} size="sm" />
                    <div className="message-content">
                      <div className="msg-head"><strong>{sender?.name ?? 'Team'}</strong><span>{new Date(message.createdAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span></div>
                      <div className="message-bubble">{message.body}</div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="message-composer">
              <button className="btn btn-icon btn-sm" aria-label="Attach demo file"><Paperclip /></button>
              <input className="input" value={reply} onChange={(event) => setReply(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') send() }} placeholder="Reply to the thread…" aria-label="Reply message" />
              <button className="btn btn-primary btn-sm btn-icon" onClick={send} aria-label="Send reply"><Send /></button>
            </div>
          </section>
        )}
      </div>
      <div className="hstack between gap-2 wrap" style={{ marginTop: 12, fontSize: 9, color: 'var(--faint)' }}>
        <span className="hstack gap-1"><Users size={10} /> Conversations are shared with the seeded team.</span>
        <span>{conversations.reduce((sum, item) => sum + item.messages.length, 0)} messages in the demo</span>
      </div>
    </>
  )
}
