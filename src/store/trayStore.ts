import { create } from 'zustand'
import type { TrayItem } from '@/types/v2'
import { eventBus, EVENTS } from '@/lib/mock/eventBus'

interface TrayState {
  items: TrayItem[]
  add: (item: TrayItem) => void
  update: (id: string, partial: Partial<TrayItem>) => void
  complete: (id: string) => void
  dismiss: (id: string) => void
  reset: () => void
}

export const useTrayStore = create<TrayState>((set) => ({
  items: [],
  add: (item) => {
    set((s) => ({ items: [...s.items, item] }))
    eventBus.emit(EVENTS.TRAY_ITEM_ADDED, { item })
  },
  update: (id, partial) =>
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, ...partial } : i)),
    })),
  complete: (id) => {
    set((s) => ({
      items: s.items.map((i) => (i.id === id ? { ...i, completed: true, progress: 1 } : i)),
    }))
    eventBus.emit(EVENTS.TRAY_ITEM_COMPLETED, { id })
  },
  dismiss: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
  reset: () => set({ items: [] }),
}))
