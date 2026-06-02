import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Globe, Brain, X, ArrowRight, ShieldCheck, Bell } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { MORNING_BRIEFING, type BriefingEvent } from '@/lib/mock/data/morning-briefing'

const ICONS: Record<BriefingEvent['icon'], React.ComponentType<{ className?: string }>> = {
  mail: Mail,
  globe: Globe,
  brain: Brain,
  shield: ShieldCheck,
}

interface Props {
  open: boolean
  onClose: () => void
}

export const MorningBriefingModal: React.FC<Props> = ({ open, onClose }) => {
  const navigate = useNavigate()
  const [expandedId, setExpandedId] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[55] bg-forest-900/55 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="briefing-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[640px] rounded-xl bg-white shadow-xl border border-mist-200 overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-mist-200 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-micro uppercase tracking-[0.12em] text-jade-500">
                  <Bell className="h-3.5 w-3.5" />
                  Morning briefing · while you were away
                </div>
                <h2
                  id="briefing-title"
                  className="mt-2 font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight"
                >
                  <AnimatedCounter to={MORNING_BRIEFING.stats.newReplies} duration={0.9} /> new replies.{' '}
                  <AnimatedCounter to={MORNING_BRIEFING.stats.hotLeads} duration={0.9} /> hot leads.
                </h2>
                <p className="mt-2 text-sm text-mist-500">
                  Compiled by the Profiling Agent ·{' '}
                  <span className="font-mono">{MORNING_BRIEFING.stats.overnightRuntimeLabel}</span>{' '}
                  overnight runtime ·{' '}
                  <AnimatedCounter to={MORNING_BRIEFING.stats.newEntities} duration={0.9} /> new
                  entities indexed.
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-mist-400 hover:text-forest-500 p-1 flex-shrink-0"
                aria-label="Close briefing"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="text-[0.75rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-3">
                Top events
              </div>
              <ul className="space-y-2">
                {MORNING_BRIEFING.events.map((e, i) => {
                  const Icon = ICONS[e.icon] ?? Globe
                  const isOpen = expandedId === e.id
                  return (
                    <motion.li
                      key={e.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.32 }}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : e.id)}
                        className="w-full flex items-start gap-3 rounded-md border border-mist-200 hover:border-mist-200 bg-mist-50 p-3 text-left transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span className="font-mono text-xs text-mist-400 tabular-nums w-12 flex-shrink-0 mt-0.5">
                          {e.time}
                        </span>
                        <span className="h-8 w-8 rounded-md bg-mint-50 border border-mist-200 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-3.5 w-3.5 text-forest-500" aria-hidden />
                        </span>
                        <span className="flex-1 text-sm text-forest-500">{e.headline}</span>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <p className="ml-[60px] mt-2 mb-2 text-sm text-mist-500 leading-relaxed">
                              {e.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="mt-6 text-[0.75rem] uppercase tracking-[0.08em] text-mist-400 font-semibold mb-3">
                Suggested actions
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {MORNING_BRIEFING.suggestions.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.32 }}
                  >
                    <Card padding="md" className="h-full flex flex-col bg-jade-50 border-jade-300">
                      <div className="text-sm font-medium text-forest-500">{s.title}</div>
                      <p className="text-xs text-mist-500 mt-1 flex-1">{s.body}</p>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="mt-3 self-start"
                        onClick={() => {
                          onClose()
                          navigate(s.deepLink)
                        }}
                        rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      >
                        {s.cta}
                      </Button>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-mist-200 bg-mist-50 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onClose()
                  navigate('/app/notifications')
                }}
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                View all activity
              </Button>
              <Button onClick={onClose}>Continue to today's campaigns</Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
