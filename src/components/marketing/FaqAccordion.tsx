import { Plus } from 'lucide-react'
import { useState } from 'react'

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <div className="faq-item" key={item.q}>
          <button className="faq-q" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
            {item.q}
            <Plus />
          </button>
          {open === index && <p className="faq-a">{item.a}</p>}
        </div>
      ))}
    </div>
  )
}
