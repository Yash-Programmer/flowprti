import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Building2, ShieldCheck, ArrowRight, Globe, Lock, Wand2, X } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Badge, ConfidenceBadge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { cn } from '@/lib/cn'

type Tab = 'evidence' | 'contact' | 'risk'

export const TargetDetail: React.FC = () => {
  const { id, targetId } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const target = campaign?.targets.find((t) => t.id === targetId)
  const [tab, setTab] = React.useState<Tab>('evidence')
  const [snippetOpen, setSnippetOpen] = React.useState<{
    url: string
    snippet: string
    crawledAt: string
  } | null>(null)

  if (!campaign || !target) {
    return (
      <div className="px-6 py-12 text-center text-mist-400">
        Target not found.
        <button onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/targets`)} className="text-jade-500 ml-2">
          Back to list
        </button>
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <button
          onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/targets`)}
          className="text-xs text-mist-400 hover:text-forest-500 mb-4"
        >
          ← Back to target list
        </button>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-lg bg-mist-50 border border-mist-200 flex items-center justify-center flex-shrink-0">
                <Building2 className="h-6 w-6 text-forest-500" />
              </div>
              <div>
                <h1 className="font-display text-display-lg leading-tight font-semibold text-forest-500">
                  {target.name}
                </h1>
                <div className="mt-2 text-sm text-mist-500">
                  {target.geography.city}, {target.geography.state} · {target.industry}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <ConfidenceBadge score={target.confidence} size="lg" />
              <span className="text-xs text-mist-400">
                · {target.evidence.length} cited claim{target.evidence.length === 1 ? '' : 's'} · 11 sources
              </span>
            </div>

            {/* Tabs */}
            <div className="mt-8 border-b border-mist-200 flex gap-6">
              {[
                { id: 'evidence', label: 'Evidence packet' },
                { id: 'contact', label: 'Contact intelligence' },
                { id: 'risk', label: 'Risk check' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id as Tab)}
                  className={cn(
                    'relative py-3 text-sm font-medium transition-colors',
                    tab === t.id ? 'text-forest-500' : 'text-mist-400 hover:text-mist-500',
                  )}
                >
                  {t.label}
                  {tab === t.id && (
                    <motion.span
                      layoutId="target-tab"
                      className="absolute inset-x-0 -bottom-px h-0.5 bg-jade-500"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="mt-6 space-y-4">
              {tab === 'evidence' &&
                target.evidence.map((e, i) => (
                  <Card key={e.id} padding="md">
                    <div className="flex items-start gap-3">
                      <span className="text-micro font-mono text-jade-500 tabular-nums mt-0.5">
                        0{i + 1}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm text-forest-500">{e.claim}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {e.sources.map((s) => (
                            <button
                              key={s.url}
                              type="button"
                              onClick={() =>
                                setSnippetOpen({
                                  url: s.url,
                                  snippet: s.snippet,
                                  crawledAt: s.crawledAt,
                                })
                              }
                              className="inline-flex items-center gap-1.5 text-[0.6875rem] font-mono bg-jade-50 text-jade-500 px-2 py-1 rounded-full hover:bg-mint-100 transition"
                            >
                              <Globe className="h-3 w-3" />
                              {s.url.length > 56 ? s.url.slice(0, 53) + '…' : s.url}
                            </button>
                          ))}
                          <span className="text-[0.6875rem] text-mist-400">
                            · claim confidence {e.claimConfidence.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}

              {tab === 'contact' && (
                <Card padding="md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-display text-xl font-semibold text-forest-500">
                        {target.contact.name}
                      </div>
                      <div className="text-sm text-mist-500">{target.contact.role}</div>
                      <div className="mt-3 font-mono text-sm text-forest-500">
                        {target.contact.email}{' '}
                        {target.contact.smtpVerified && (
                          <span className="inline-flex items-center gap-1 text-success-600 text-xs ml-1">
                            <ShieldCheck className="h-3 w-3" /> SMTP verified
                          </span>
                        )}
                      </div>
                      <div className="mt-2 text-xs text-mist-400">
                        Years in role: 7 ·{' '}
                        <a href="#" className="text-jade-500 underline-offset-2 hover:underline">
                          {target.contact.linkedinUrl}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 pt-4 border-t border-mist-100 text-xs text-mist-400">
                    Pattern source: domain pattern <code className="font-mono text-forest-500">firstname@{target.contact.email.split('@')[1]}</code>{' '}
                    validated against 3 known contacts.
                  </div>
                </Card>
              )}

              {tab === 'risk' && (
                <Card padding="md">
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center justify-between">
                      <span className="text-mist-500">DNC list status</span>
                      <span className="text-success-600 inline-flex items-center gap-1">
                        <ShieldCheck className="h-4 w-4" /> Not on any DNC
                      </span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-mist-500">Spam complaint history</span>
                      <span className="font-mono tabular-nums">0 events</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-mist-500">Domain reputation</span>
                      <span className="font-mono tabular-nums">{target.riskCheck.domainRep} / 100</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span className="text-mist-500">Compliance regime applied</span>
                      <Badge variant="primary" size="sm">
                        {target.riskCheck.regime}
                      </Badge>
                    </li>
                  </ul>
                </Card>
              )}
            </div>
          </div>

          {/* RIGHT — rewrite preview */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Card padding="lg">
                <div className="flex items-center gap-2 text-micro uppercase tracking-[0.1em] text-jade-500">
                  <Wand2 className="h-3.5 w-3.5" /> Section-level rewrite preview
                </div>
                <div className="mt-3 text-sm text-mist-500">
                  Three slides will be re-written for {target.name}. Pricing and Compliance slides are locked.
                </div>
                <ul className="mt-5 space-y-2.5">
                  {target.rewrites.map((r) => (
                    <li
                      key={r.slide}
                      className="rounded-md border border-mist-200 bg-white p-3"
                    >
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono text-mist-400">Slide {r.slide}</span>
                        <span className="text-forest-500 font-medium">{r.title}</span>
                      </div>
                      <div className="mt-1 text-xs text-mist-400 truncate">
                        Becomes: "{r.rewritten.slice(0, 64)}…"
                      </div>
                    </li>
                  ))}
                  {[7, 9].map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-mist-100 bg-mist-100/40 p-3 flex items-center gap-2 text-xs text-mist-400"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Slide {s} · locked
                    </li>
                  ))}
                </ul>
                <Button
                  fullWidth
                  className="mt-6"
                  onClick={() => navigate(`/app/campaign/${id}/rewrite`)}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Open in rewrite
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Source snippet modal */}
      <AnimatePresence>
        {snippetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSnippetOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full"
            >
              <Card surface="modal" padding="none" className="overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-mist-200">
                  <div>
                    <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Source snippet</div>
                    <div className="mt-1 font-mono text-sm text-forest-500 break-all">{snippetOpen.url}</div>
                  </div>
                  <button onClick={() => setSnippetOpen(null)} className="p-1 hover:bg-mist-100 rounded">
                    <X className="h-4 w-4 text-mist-400" />
                  </button>
                </div>
                <div className="p-5 bg-mist-50 max-h-[60vh] overflow-auto">
                  <pre className="font-mono text-xs leading-relaxed text-forest-500 whitespace-pre-wrap">
                    {snippetOpen.snippet}
                  </pre>
                </div>
                <div className="p-4 border-t border-mist-200 text-xs text-mist-400 flex items-center justify-between">
                  <span>Crawled {snippetOpen.crawledAt}</span>
                  <span>The extracted DOM portion, as it appeared on the source page.</span>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
