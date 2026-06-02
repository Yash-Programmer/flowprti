import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useNotificationStore } from '@/store/notificationStore'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { StatusPip } from '@/components/primitives/StatusPip'
import { Button } from '@/components/primitives/Button'
import { PageTransition } from '@/components/motion/PageTransition'
import { formatRelative } from '@/lib/format'
import { cn } from '@/lib/cn'
import type { Notification } from '@/types/v2'

type FilterType = 'all' | Notification['type']
type FilterRead = 'all' | 'unread' | 'archived'

const TYPE_LABEL: Record<Notification['type'], string> = {
  agent: 'Agent',
  system: 'System',
  reply: 'Reply',
  team: 'Team',
  billing: 'Billing',
}

const PIP_TONE: Record<Notification['severity'], 'info' | 'success' | 'warn' | 'error'> = {
  info: 'info',
  success: 'success',
  warn: 'warn',
  error: 'error',
}

export const Notifications: React.FC = () => {
  const notifications = useNotificationStore((s) => s.notifications)
  const markAsRead = useNotificationStore((s) => s.markAsRead)
  const markAllAsRead = useNotificationStore((s) => s.markAllAsRead)
  const archive = useNotificationStore((s) => s.archive)
  const navigate = useNavigate()
  const [filterType, setFilterType] = React.useState<FilterType>('all')
  const [filterRead, setFilterRead] = React.useState<FilterRead>('all')

  const visible = notifications.filter((n) => {
    if (filterType !== 'all' && n.type !== filterType) return false
    if (filterRead === 'unread' && (n.read || n.archived)) return false
    if (filterRead === 'archived' && !n.archived) return false
    if (filterRead === 'all' && n.archived) return false
    return true
  })

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Activity</div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          Notification centre
        </h1>

        <div className="mt-7 grid lg:grid-cols-[220px_1fr] gap-6">
          {/* Filter rail */}
          <div className="space-y-5">
            <div>
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                Type
              </div>
              <div className="space-y-1">
                {(['all', 'agent', 'system', 'reply', 'team', 'billing'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilterType(t)}
                    className={cn(
                      'block w-full text-left text-xs px-2.5 py-1.5 rounded-sm transition-colors',
                      filterType === t
                        ? 'bg-jade-50 text-jade-500 font-medium'
                        : 'text-mist-500 hover:bg-mist-50',
                    )}
                  >
                    {t === 'all' ? 'All' : TYPE_LABEL[t as Notification['type']]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                Read state
              </div>
              <div className="space-y-1">
                {(['all', 'unread', 'archived'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setFilterRead(r)}
                    className={cn(
                      'block w-full text-left text-xs px-2.5 py-1.5 rounded-sm transition-colors capitalize',
                      filterRead === r
                        ? 'bg-jade-50 text-jade-500 font-medium'
                        : 'text-mist-500 hover:bg-mist-50',
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <Button size="sm" variant="ghost" fullWidth onClick={() => markAllAsRead()}>
              Mark all as read
            </Button>
          </div>

          <Card padding="none">
            <div className="divide-y divide-mist-100">
              {visible.length === 0 && (
                <div className="px-5 py-16 text-center text-sm text-mist-400">
                  Nothing here.
                </div>
              )}
              {visible.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i, 12) * 0.03, duration: 0.22 }}
                  className={cn(
                    'px-5 py-4 hover:bg-mist-50/40 cursor-pointer relative',
                    !n.read && 'bg-mist-50/20',
                  )}
                  onClick={() => {
                    markAsRead(n.id)
                    navigate(n.deepLink)
                  }}
                >
                  {!n.read && (
                    <span className="absolute left-0 top-0 bottom-0 w-0.5 bg-jade-500" />
                  )}
                  <div className="flex items-start gap-3">
                    <StatusPip tone={PIP_TONE[n.severity]} size="md" className="mt-1.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="font-medium text-forest-500">{n.title}</div>
                        <span className="text-[0.6875rem] text-mist-400 font-mono tabular-nums flex-shrink-0">
                          {formatRelative(n.createdAt)}
                        </span>
                      </div>
                      <div className="text-sm text-mist-500 mt-0.5">{n.body}</div>
                      {n.actorName && (
                        <div className="mt-2 flex items-center gap-2">
                          <Avatar name={n.actorName} size={24} />
                          <span className="text-xs text-mist-400">{n.actorName}</span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        archive(n.id)
                      }}
                      className="text-xs text-mist-400 hover:text-forest-500"
                    >
                      Archive
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
