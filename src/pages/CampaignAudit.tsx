import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShieldCheck, Pencil, MessageSquare, Send, FileCheck, RefreshCw, Plug, Settings, MailCheck } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'
import { Avatar } from '@/components/primitives/Avatar'
import { Input } from '@/components/primitives/Input'
import { Badge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { AUDIT_C1 } from '@/lib/mock/data/audit'
import { formatRelative } from '@/lib/format'
import type { AuditEvent, AuditEventType } from '@/types/v2'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

const EVENT_ICON: Record<AuditEventType, React.ComponentType<{ className?: string }>> = {
  plan: FileCheck,
  discovery: Search,
  approval: ShieldCheck,
  dispatch: Send,
  reply: MailCheck,
  edit: Pencil,
  comment: MessageSquare,
  're-research': RefreshCw,
  integration: Plug,
  'setting-change': Settings,
  template: FileCheck,
}

export const CampaignAudit: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [filterEvent, setFilterEvent] = React.useState<'all' | AuditEventType>('all')
  const [filterActor, setFilterActor] = React.useState<'all' | 'human' | 'agent'>('all')
  const [query, setQuery] = React.useState('')
  const [openId, setOpenId] = React.useState<string | null>(null)

  const events = AUDIT_C1.filter((e) => e.campaignId === (id ?? 'c1'))

  const visible = events.filter((e) => {
    if (filterEvent !== 'all' && e.eventType !== filterEvent) return false
    if (filterActor !== 'all' && e.actorType !== filterActor) return false
    if (query && !`${e.label} ${e.actorName}`.toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Audit</div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          Per-campaign audit trail
        </h1>

        <div className="mt-7 grid lg:grid-cols-[220px_1fr] gap-6">
          {/* Filter rail */}
          <div className="space-y-5">
            <div>
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                Actor
              </div>
              <div className="space-y-1">
                {(['all', 'human', 'agent'] as const).map((a) => (
                  <button
                    key={a}
                    onClick={() => setFilterActor(a)}
                    className={cn(
                      'block w-full text-left text-xs px-2.5 py-1.5 rounded-sm transition-colors capitalize',
                      filterActor === a
                        ? 'bg-jade-50 text-jade-500 font-medium'
                        : 'text-mist-500 hover:bg-mist-50',
                    )}
                  >
                    {a === 'all' ? 'All' : a === 'human' ? 'Humans' : 'Agents'}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-2">
                Event type
              </div>
              <div className="space-y-1">
                {(['all', 'plan', 'discovery', 'edit', 'comment', 'approval', 'dispatch', 'reply', 're-research'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilterEvent(t as 'all' | AuditEventType)}
                    className={cn(
                      'block w-full text-left text-xs px-2.5 py-1.5 rounded-sm transition-colors capitalize',
                      filterEvent === t
                        ? 'bg-jade-50 text-jade-500 font-medium'
                        : 'text-mist-500 hover:bg-mist-50',
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <Button size="sm" variant="ghost" fullWidth onClick={() => toast.success('Audit log exported · audit-c1.csv')}>
              Export CSV
            </Button>
          </div>

          <div>
            <div className="mb-3 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-mist-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter events…"
                className="pl-9 h-10"
              />
            </div>
            <Card padding="none">
              <div className="divide-y divide-mist-100">
                {visible.map((e, i) => {
                  const Icon = EVENT_ICON[e.eventType] ?? Search
                  const isOpen = openId === e.id
                  return (
                    <motion.div
                      key={e.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: Math.min(i, 12) * 0.02, duration: 0.22 }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : e.id)}
                        className={cn(
                          'w-full px-5 py-3 flex items-start gap-3 hover:bg-mist-50/40 text-left transition-colors',
                          i % 2 === 0 && 'bg-mist-50/40',
                        )}
                      >
                        <div className="h-8 w-8 rounded-md bg-mist-100 border border-mist-200 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-3.5 w-3.5 text-forest-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="text-[0.6875rem] font-mono text-mist-400 tabular-nums w-16 flex-shrink-0">
                              {formatRelative(e.createdAt)}
                            </span>
                            {e.actorType === 'human' ? (
                              <Avatar name={e.actorName} size={24} />
                            ) : (
                              <Badge variant="primary" size="sm">{e.actorName}</Badge>
                            )}
                            <span className="text-sm text-forest-500 truncate">{e.label}</span>
                          </div>
                        </div>
                        {e.deepLink && (
                          <span
                            onClick={(ev) => {
                              ev.stopPropagation()
                              navigate(e.deepLink!)
                            }}
                            className="text-xs text-jade-500 hover:underline flex-shrink-0"
                          >
                            view →
                          </span>
                        )}
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="bg-white border-t border-mist-100 overflow-hidden"
                          >
                            <pre className="px-5 py-4 text-[0.75rem] font-mono text-mist-500 whitespace-pre-wrap">
                              {JSON.stringify(e.payload, null, 2)}
                            </pre>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
                {visible.length === 0 && (
                  <div className="px-5 py-16 text-center text-sm text-mist-400">No events match the filters.</div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
