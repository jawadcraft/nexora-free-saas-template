import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useToastStore } from '../../stores/useToastStore'

export function ToastViewport() {
  const { toasts, remove } = useToastStore()
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className="toast"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`toast-icon ${toast.tone === 'error' ? 'error' : toast.tone === 'info' ? 'info' : ''}`}>
              {toast.tone === 'error' ? <XCircle size={13} /> : toast.tone === 'info' ? <Info size={13} /> : <CheckCircle2 size={13} />}
            </div>
            <div style={{ flex: 1 }}>
              <div className="toast-title">{toast.title}</div>
              {toast.text && <div className="toast-text">{toast.text}</div>}
            </div>
            <button className="modal-close" style={{ width: 22, height: 22 }} onClick={() => remove(toast.id)} aria-label="Dismiss notification">
              <X size={12} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
