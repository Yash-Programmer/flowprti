import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useNotificationStore } from '@/store/notificationStore'
import { StatusPip } from '@/components/primitives/StatusPip'
import { formatRelative } from '@/lib/format'
import type { Notification } from '@/types/v2'
import { cn } from '@/lib/cn'

const PIP_TONE: Record<Notification['severity'], 'info' | 'success' | 'warn' | 'error'> = {
  info: 'info',
  success: 'success',
  warn: 'warn',
  error: 'error',
}

export const BellFlyout: React.FC = () => {
  const [open, setOpen] = React.useState(false)
  const navigate = useNavigate()
  const notifications = useNotificationStore((s) => s.notifications)
  const unreadCount = useNotificationStore((s) => s.unreadCount())
  const markAsRead = useNotificationStore((s) => s.markAsRead)
  const markAllAsRead = useNotificationStore((s) => s.markAllAsRead)
  const archive = useNotificationStore((s) => s.archive)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', handler)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('mousedown', handler)
      window.removeEventListener('keydown', esc)
    }
  }, [open])

  const visible = notifications.filter((n) => !n.archived).slice(0, 8)

  const clickRow = (n: Notification) => {
    markAsRead(n.id)
    setOpen(false)
    navigate(n.deepLink)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        className="h-9 w-9 rounded-full flex items-center justify-center text-mist-500 hover:bg-mist-50 transition relative"
        onClick={() => setOpen((o) => !o)}
        title="Notifications"
      >
        <Bell className="h-4 w-4 stroke-[1.5]" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-jade-500 text-mist-100 text-[0.625rem] font-mono tabular-nums flex items-center justify-center leading-none">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full mt-2 w-[380px] z-50 rounded-lg bg-white border border-mist-300 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-mist-200 flex items-center justify-between">
              <div className="text-sm font-medium text-forest-500">
                Notifications <span className="text-mist-400 font-normal">· {unreadCount} unread</span>
              </div>
              <button
                onClick={() => markAllAsRead()}
                className="text-xs text-jade-500 hover:underline"
              >
                Mark all as read
              </button>
            </div>
            <div className="max-h-[480px] overflow-y-auto divide-y divide-mist-100">
              {visible.length === 0 && (
                <div className="px-4 py-12 text-center text-sm text-mist-400">
                  All caught up.
                </div>
              )}
              {visible.map((n) => (
                <button
                  key={n.id}
                  onClick={() => clickRow(n)}
                  className={cn(
                    'w-full text-left px-4 py-3 hover:bg-mist-50/60 transition relative',
                  )}
                >
                  {!n.read && (
                    <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-jade-500" />
                  )}
                  <div className="flex items-start gap-2.5">
                    <StatusPip tone={PIP_TONE[n.severity]} size="md" className="mt-1.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-forest-500 truncate">{n.title}</div>
                      <div className="text-xs text-mist-400 line-clamp-2 mt-0.5">{n.body}</div>
                      <div className="text-[0.6875rem] text-mist-400/70 mt-1 font-mono tabular-nums">
                        {formatRelative(n.createdAt)}
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        archive(n.id)
                      }}
                      className="text-mist-300 hover:text-mist-500 p-0.5"
                      title="Archive"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setOpen(false)
                navigate('/app/notifications')
              }}
              className="block w-full text-center text-xs text-jade-500 hover:bg-mist-50 py-3 border-t border-mist-200"
            >
              View all →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
