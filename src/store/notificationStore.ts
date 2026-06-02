import { create } from 'zustand'
import type { Notification } from '@/types/v2'
import { SEED_NOTIFICATIONS } from '@/lib/mock/data/notifications'
import { eventBus, EVENTS } from '@/lib/mock/eventBus'

interface NotificationState {
  notifications: Notification[]
  unreadCount: () => number
  add: (n: Notification) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  archive: (id: string) => void
  reset: () => void
}

function buildSeed(): Notification[] {
  return SEED_NOTIFICATIONS.map((n) => ({ ...n }))
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: buildSeed(),
  unreadCount: () => get().notifications.filter((n) => !n.read && !n.archived).length,
  add: (n) => {
    set((s) => ({ notifications: [n, ...s.notifications] }))
    eventBus.emit(EVENTS.NOTIFICATION_EMITTED, { notification: n })
  },
  markAsRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  markAllAsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),
  archive: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, archived: true, read: true } : n)),
    })),
  reset: () => set({ notifications: buildSeed() }),
}))
