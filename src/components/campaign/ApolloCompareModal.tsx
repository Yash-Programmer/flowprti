import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Filter, Building2, ChevronDown, Info } from 'lucide-react'
import { useCampaignStore } from '@/store/campaignStore'
import { ConfidenceBadge } from '@/components/primitives/Badge'
import { Wordmark } from '@/components/nav/Wordmark'

interface Props {
  open: boolean
  onClose: () => void
  campaignId?: string
}

// Faux Apollo UI uses blue + grey, intentionally distinct from our cream/oxblood.
export const ApolloCompareModal: React.FC<Props> = ({ open, onClose, campaignId = 'c1' }) => {
  const campaign = useCampaignStore((s) => s.campaigns[campaignId])
  const [apolloLoading, setApolloLoading] = React.useState(true)

  React.useEffect(() => {
    if (!open) return
    setApolloLoading(true)
    const t = window.setTimeout(() => setApolloLoading(false), 1200)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(t)
    }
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
          aria-labelledby="apollo-compare-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1100px] rounded-xl bg-white shadow-xl border border-mist-300 overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-mist-200 flex items-center justify-between">
              <div>
                <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
                  Comparison · same prompt, two platforms
                </div>
                <h2
                  id="apollo-compare-title"
                  className="mt-1 font-display text-xl font-semibold text-forest-500"
                >
                  "Find organic farms in Kerala with FSSAI export certifications"
                </h2>
              </div>
              <button
                onClick={onClose}
                className="text-mist-400 hover:text-forest-500 p-1"
                aria-label="Close comparison"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Two-pane body */}
            <div className="flex-1 grid grid-cols-2 overflow-hidden">
              {/* LEFT — Agentic OS view */}
              <div className="flex flex-col border-r border-mist-200 bg-mist-50/40">
                <div className="px-5 py-3 border-b border-mist-200 bg-mist-100/60">
                  <div className="flex items-center justify-between">
                    <Wordmark size="sm" />
                    <span className="text-xs font-mono text-success-600">● 511 entities</span>
                  </div>
                  <div className="mt-1 text-[0.6875rem] text-mist-400 font-mono">
                    Cited from 11 sources · APEDA · FSSAI · Spices Board · KSOM · …
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto divide-y divide-mist-100">
                  {campaign?.targets.slice(0, 10).map((t, i) => (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.22 }}
                      className="px-5 py-3 flex items-start gap-3 hover:bg-mist-50/60"
                    >
                      <div className="h-7 w-7 rounded-md bg-mist-100 border border-mist-200 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-3.5 w-3.5 text-forest-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-forest-500 truncate">{t.name}</div>
                        <div className="text-xs text-mist-400 truncate">
                          {t.geography.city}, {t.geography.state} · {t.industry}
                        </div>
                      </div>
                      <ConfidenceBadge score={t.confidence} size="sm" />
                    </motion.div>
                  ))}
                  <div className="px-5 py-3 text-center text-xs text-mist-400 italic">
                    … and 501 more entities
                  </div>
                </div>
              </div>

              {/* RIGHT — Apollo view (faux, intentionally blue) */}
              <div className="flex flex-col bg-slate-50">
                <div className="px-5 py-3 border-b border-slate-200 bg-white">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-2">
                      <span className="inline-block h-5 w-5 rounded-sm bg-blue-600" />
                      <span className="font-sans text-slate-900 font-semibold text-sm tracking-tight">
                        Apollo.io
                      </span>
                    </div>
                    <span className="text-xs font-mono text-rose-600">● 0 results</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-2 py-1.5">
                    <Search className="h-3.5 w-3.5 text-slate-500" />
                    <span className="font-sans text-xs text-slate-700">
                      organic farms · Kerala · FSSAI export
                    </span>
                    <Filter className="h-3.5 w-3.5 text-slate-500 ml-auto" />
                    <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center px-6 py-12">
                  {apolloLoading ? (
                    <div className="space-y-3 w-full">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="h-7 w-7 rounded-md bg-slate-200 animate-pulse" />
                          <div className="flex-1 space-y-1.5">
                            <div className="h-3 rounded bg-slate-200 animate-pulse w-3/4" />
                            <div className="h-2 rounded bg-slate-200 animate-pulse w-1/2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center max-w-xs">
                      <div className="h-12 w-12 mx-auto rounded-full bg-slate-200 text-slate-500 flex items-center justify-center">
                        <Search className="h-5 w-5" />
                      </div>
                      <div className="mt-3 font-sans text-base font-semibold text-slate-900">
                        0 results
                      </div>
                      <p className="mt-1 text-sm text-slate-600 font-sans">
                        Try expanding your filters or check your spelling.
                      </p>
                      <div className="mt-4 text-left bg-blue-50 border border-blue-200 rounded-md p-3 text-xs text-slate-700 font-sans">
                        <div className="font-medium text-blue-700 inline-flex items-center gap-1 mb-1">
                          <Info className="h-3 w-3" /> Suggestions
                        </div>
                        <ul className="space-y-0.5 list-disc list-inside">
                          <li>Try removing "Kerala"</li>
                          <li>Try removing "FSSAI"</li>
                          <li>Search a broader industry</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-mist-200 bg-mist-50 flex items-center justify-between gap-4">
              <p className="text-sm text-mist-500 max-w-2xl">
                Same prompt. Apollo: <span className="font-mono tabular-nums text-rose-600">0</span>.
                Agentic Relationship OS: <span className="font-mono tabular-nums text-success-600">511</span>.
                These entities exist — they just aren't in any commercial database.
              </p>
              <button
                onClick={onClose}
                className="text-xs font-medium text-jade-500 hover:underline flex-shrink-0"
              >
                Close →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
