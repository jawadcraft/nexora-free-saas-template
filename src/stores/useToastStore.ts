import { create } from 'zustand'

export type Toast = { id: string; title: string; text?: string; tone?: 'success' | 'error' | 'info' }
type ToastState = {
  toasts: Toast[]
  push: (toast: Omit<Toast, 'id'>) => void
  remove: (id: string) => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }].slice(-4) }))
    window.setTimeout(() => set((state) => ({ toasts: state.toasts.filter((item) => item.id !== id) })), 3800)
  },
  remove: (id) => set((state) => ({ toasts: state.toasts.filter((item) => item.id !== id) })),
}))
