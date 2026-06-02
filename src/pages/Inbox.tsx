import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ExternalLink, Network, Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { useNotificationStore } from '@/store/notificationStore'
import { INBOX_REPLY_STREAM } from '@/lib/mock/data/notifications'
import { formatRelative } from '@/lib/format'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

type Filter = 'all' | 'positive' | 'referral' | 'objection' | 'not-interested' | 'oof'

const FILTERS: { id: Filter; label: string; counter: number }[] = [
  { id: 'all', label: 'All', counter: 42 },
  { id: 'positive', label: 'Positive', counter: 23 },
  { id: 'referral', label: 'Referral', counter: 5 },
  { id: 'objection', label: 'Objection', counter: 9 },
  { id: 'not-interested', label: 'Not interested', counter: 5 },
]

const CLASS_BADGE: Record<string, 'success' | 'warn' | 'error' | 'neutral' | 'primary'> = {
  positive: 'success',
  referral: 'primary',
  objection: 'warn',
  'not-interested': 'error',
  oof: 'neutral',
}

export const Inbox: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const addNotif = useNotificationStore((s) => s.add)
  const [filter, setFilter] = React.useState<Filter>('positive')
  const [expanded, setExpanded] = React.useState<string | null>(null)
  const [streamedCount, setStreamedCount] = React.useState(0)

  // Stream reply arrivals: 5 toasts over 30 seconds after mount
  React.useEffect(() => {
    const timers = INBOX_REPLY_STREAM.map((s, i) =>
      window.setTimeout(() => {
        addNotif(s.notification)
        toast.success(s.notification.title, { duration: 4000 })
        setStreamedCount(i + 1)
      }, s.delayMs),
    )
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [addNotif])

  if (!campaign) return null

  const replies = campaign.inbox
  const visible = filter === 'all' ? replies : replies.filter((r) => r.classification === filter)
  const hotLeads = replies.filter((r) => r.hotLead)

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-micro uppercase tracking-[0.12em] text-jade-500"
        >
          48 hours later
        </motion.div>
        <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
          Replies, classified.
        </h1>

        {/* KPI strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Sent', value: 511 },
            { label: 'Delivered', value: 507, suffix: '(99.2%)' },
            { label: 'Replies', value: 42, suffix: '(8.3%)' },
            { label: 'Hot leads', value: 2 },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.42 }}
            >
              <Card>
                <div className="text-micro uppercase tracking-[0.08em] text-mist-400">{s.label}</div>
                <div className="mt-2 font-display tabular-nums text-4xl font-semibold text-forest-500">
                  <AnimatedCounter to={s.value} duration={1.0} />
                </div>
                {s.suffix && <div className="text-xs text-mist-400 mt-1">{s.suffix}</div>}
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          {/* LEFT — reply list */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    'text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-fast',
                    filter === f.id
                      ? 'bg-forest-500 text-mist-100'
                      : 'bg-mist-50 text-mist-500 border border-mist-200 hover:border-mist-300',
                  )}
                >
                  {f.label} <span className="opacity-70 tabular-nums font-mono">({f.counter})</span>
                </button>
              ))}
            </div>

            <Card padding="none">
              <ul className="divide-y divide-mist-100">
                <AnimatePresence initial={false}>
                  {visible.map((r) => {
                    const isOpen = expanded === r.id
                    return (
                      <motion.li
                        key={r.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                      >
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : r.id)}
                          className="w-full px-5 py-4 flex items-center gap-3 hover:bg-mist-50/40 text-left"
                        >
                          <Avatar name={r.sender.name} size={32} />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-forest-500 truncate">
                              {r.sender.name}{' '}
                              <span className="text-mist-400 font-normal">· {r.sender.org}</span>
                            </div>
                            <div className="text-xs text-mist-400 truncate">{r.subject}</div>
                          </div>
                          <Badge variant={CLASS_BADGE[r.classification]} size="sm">
                            {r.classification}
                          </Badge>
                          <span className="text-[0.6875rem] text-mist-400 font-mono tabular-nums w-14 text-right">
                            {formatRelative(r.receivedAt)}
                          </span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 text-mist-400 transition-transform duration-fast',
                              isOpen && 'rotate-180',
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.26 }}
                              className="bg-white border-t border-mist-100"
                            >
                              <div className="px-5 py-4">
                                <pre className="whitespace-pre-wrap font-sans text-sm text-forest-500 leading-relaxed">
                                  {r.body}
                                </pre>
                                <div className="mt-5 pt-4 border-t border-mist-100 text-xs text-mist-400 italic">
                                  Classifier reasoning: {r.reasoning}
                                </div>
                                <div className="mt-4 flex gap-2">
                                  <Button
                                    size="sm"
                                    onClick={() => toast.success('Lead written to HubSpot.')}
                                  >
                                    Add to CRM
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={() => toast('Draft saved to your outbox.', { icon: '✎' })}
                                  >
                                    Draft response
                                  </Button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    )
                  })}
                </AnimatePresence>
              </ul>
            </Card>
          </div>

          {/* RIGHT — hot leads + agent suggestion */}
          <div className="lg:col-span-5 space-y-4">
            {/* Agent suggestion */}
            <Card className="border-mint-300 bg-jade-50/30">
              <div className="flex items-center gap-2 text-micro uppercase tracking-[0.1em] text-jade-500">
                <Sparkles className="h-3.5 w-3.5" /> Agent suggestion
              </div>
              <div className="mt-3 text-sm text-forest-500 leading-relaxed">
                Profiling Agent suggests grouping <span className="font-medium">Aranyam · Kuttanad · Wayanad Coffee</span> into a "High-intent Wayanad cluster" follow-up sequence — all three share geography and have replied positive in 12 hours.
              </div>
              <div className="mt-4 flex gap-2">
                <Button
                  size="sm"
                  onClick={() => toast.success('Cluster created · 3-target sequence drafted')}
                  rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                >
                  Accept
                </Button>
                <Button size="sm" variant="ghost" onClick={() => toast('Suggestion dismissed.', { icon: '×' })}>
                  Dismiss
                </Button>
              </div>
            </Card>

            <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
              Hot leads ({hotLeads.length})
            </div>
            {hotLeads.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card surface="deep" padding="lg">
                  <div className="text-micro uppercase tracking-[0.12em] text-mist-100/70">
                    Hot lead #{i + 1}
                  </div>
                  <div className="mt-2 font-display text-xl font-semibold text-mist-100">
                    {r.sender.org}
                  </div>
                  <div className="text-sm text-mist-100/70 mt-0.5">
                    {r.sender.name}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-mist-100/90 border-l-2 border-mint-300 pl-3">
                    "{r.body.split('\n').slice(2, 4).join(' ').slice(0, 200).trim()}…"
                  </blockquote>
                  <div className="mt-4 text-xs text-mist-100/70">
                    Classifier confidence{' '}
                    <span className="font-mono tabular-nums text-mist-100">
                      {r.classifierConfidence.toFixed(2)}
                    </span>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => navigate(`/app/campaign/${campaign.id}/inbox/lead/${r.id}`)}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Open lead detail
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-mist-100 hover:bg-forest-700"
                      onClick={() => toast('Calendar link sent.', { icon: '📅' })}
                    >
                      Schedule meeting
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}

            <Card className="mt-2 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-forest-500">View the knowledge graph</div>
                <div className="text-xs text-mist-400 mt-0.5">511 new entities indexed.</div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => navigate('/app/knowledge-graph')}
                rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
              >
                <Network className="h-3.5 w-3.5 mr-1.5" /> Open graph
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
