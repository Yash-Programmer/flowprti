import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ShieldCheck, Lock, ArrowRight, Globe, Clock, Sparkles, ChevronDown } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Badge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { mockService } from '@/lib/mock/service'
import { detectPromptCategory } from '@/lib/mock/service'
import { REASONING_TRACES } from '@/lib/mock/data/reasoning-traces'
import { cn } from '@/lib/cn'

export const PlanReview: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const setStep = useCampaignStore((s) => s.setStep)
  const setStatus = useCampaignStore((s) => s.setStatus)
  const [approving, setApproving] = React.useState(false)
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set(campaign.plan.subQueries.map((q) => q.id)))
  const [reasoningOpen, setReasoningOpen] = React.useState(true)
  const [costMathOpen, setCostMathOpen] = React.useState(false)
  const trace = REASONING_TRACES[detectPromptCategory(campaign.prompt)]

  if (!campaign) return null

  const toggle = (qid: string) => {
    const next = new Set(expanded)
    if (next.has(qid)) next.delete(qid)
    else next.add(qid)
    setExpanded(next)
  }

  const onApprove = async () => {
    setApproving(true)
    await mockService.approvePlan(id ?? 'c1')
    setStep(id ?? 'c1', 'discovery')
    setStatus(id ?? 'c1', 'live')
    navigate(`/app/campaign/${id ?? 'c1'}/discovery`)
  }

  const plan = campaign.plan

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* LEFT — task tree */}
          <div className="lg:col-span-7">
            <div className="text-[0.6875rem] uppercase tracking-[0.12em] text-jade-500 font-semibold">Plan</div>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
              The Planner Agent's decomposition.
            </h1>
            <p className="mt-3 text-sm text-mist-500 max-w-[60ch]">
              Sub-queries · sources · expected counts. Every claim that reaches a recipient will be
              cited back to one of these pages.
            </p>

            <Card padding="lg" className="mt-6">
              <div className="flex items-start gap-3 pb-5 border-b border-mist-200">
                <div className="h-7 w-7 rounded-md bg-jade-50 text-jade-500 flex items-center justify-center font-mono text-xs flex-shrink-0">
                  ⌖
                </div>
                <div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.12em] text-jade-500 font-semibold">Root prompt</div>
                  <div className="mt-1 text-sm text-forest-500">{campaign.prompt}</div>
                </div>
              </div>

              <ul className="mt-5 space-y-2">
                {plan.subQueries.map((q, i) => {
                  const isOpen = expanded.has(q.id)
                  return (
                    <motion.li
                      key={q.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.32 }}
                      className="rounded-md border border-mist-200 bg-mist-50"
                    >
                      <button
                        type="button"
                        onClick={() => toggle(q.id)}
                        className="w-full px-4 py-3 flex items-center gap-3 text-left"
                      >
                        <ChevronRight
                          className={cn(
                            'h-4 w-4 text-mist-400 transition-transform duration-fast',
                            isOpen && 'rotate-90',
                          )}
                        />
                        <span className="font-mono text-xs text-jade-500 tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm text-forest-500 flex-1">{q.label}</span>
                        <Badge variant="neutral" size="sm">
                          {q.sources.length} sources
                        </Badge>
                      </button>
                      {isOpen && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="border-t border-mist-100 px-4 py-3 space-y-1.5"
                        >
                          {q.sources.map((s) => (
                            <li
                              key={s.id}
                              className="flex items-center gap-3 text-xs text-mist-500 py-1.5 group cursor-default"
                              title={`Last successful crawl: ${s.lastSuccessfulCrawl} · ${Math.round(
                                s.extractionSuccessRate * 100,
                              )}% extraction success`}
                            >
                              <Globe className="h-3.5 w-3.5 text-mist-400 flex-shrink-0" />
                              <span className="font-mono text-[0.78rem] text-forest-500 group-hover:text-jade-500 transition">
                                {s.url}
                              </span>
                              <span className="ml-auto font-mono tabular-nums text-mist-400">
                                est. {s.expectedCount}
                              </span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </motion.li>
                  )
                })}
              </ul>
            </Card>

            {/* Planner reasoning trace */}
            <Card padding="lg" className="mt-5">
              <button
                type="button"
                onClick={() => setReasoningOpen((o) => !o)}
                className="w-full flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-jade-500" />
                  <h3 className="font-display text-base font-semibold text-forest-500">
                    How the Planner thought about this
                  </h3>
                </div>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-mist-400 transition-transform',
                    reasoningOpen && 'rotate-180',
                  )}
                />
              </button>
              <AnimatePresence>
                {reasoningOpen && (
                  <motion.ol
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.32 }}
                    className="mt-4 space-y-3 text-sm text-mist-500"
                  >
                    {trace.considerations.map((c, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 * i, duration: 0.32 }}
                        className="flex gap-3"
                      >
                        <span className="font-mono text-xs text-jade-500 tabular-nums mt-0.5 flex-shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{c}</span>
                      </motion.li>
                    ))}
                  </motion.ol>
                )}
              </AnimatePresence>
            </Card>
          </div>

          {/* RIGHT — sticky cost panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <Card padding="lg">
                <h3 className="font-display text-xl font-semibold text-forest-500">Plan summary</h3>

                <dl className="mt-5 space-y-3 text-sm">
                  {[
                    ['Targets (estimated)', plan.estimatedTargets.toLocaleString()],
                    ['Sources to crawl', plan.subQueries.reduce((a, q) => a + q.sources.length, 0)],
                    ['Avg pages per target', '6–8'],
                    ['Compute cost (est)', `$${plan.estimatedCostUsd.toFixed(2)}`],
                    ['Runtime (est)', `~${plan.estimatedRuntimeMin} minutes`],
                    ['Confidence floor', `≥ ${plan.confidenceFloor.toFixed(2)} per target`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-mist-100 pb-2.5">
                      <dt className="text-mist-400">{k}</dt>
                      <dd className="tabular-nums font-mono text-forest-500">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 pt-5 border-t border-mist-200 space-y-2.5 text-xs">
                  {[
                    'DPDP-compliant (public registries only)',
                    'GDPR not triggered (no EU data subjects)',
                    'Robots.txt respected for all sources',
                  ].map((c) => (
                    <div key={c} className="flex items-center gap-2 text-mist-500">
                      <ShieldCheck className="h-3.5 w-3.5 text-success-600 flex-shrink-0" />
                      {c}
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-5 border-t border-mist-200">
                  <div className="text-[0.6875rem] uppercase tracking-[0.12em] text-jade-500 font-semibold mb-2">
                    Locked sections in deck
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {plan.locks.map((l) => (
                      <span
                        key={l.slide}
                        className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-mist-100 text-mist-500"
                      >
                        <Lock className="h-3 w-3" />
                        {l.reason}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  size="lg"
                  fullWidth
                  className="mt-6"
                  loading={approving}
                  onClick={onApprove}
                  rightIcon={!approving && <ArrowRight className="h-4 w-4" />}
                >
                  Approve plan (${plan.estimatedCostUsd.toFixed(2)})
                </Button>
                <button
                  type="button"
                  className="mt-3 text-xs text-mist-400 hover:text-forest-500 w-full text-center"
                >
                  Edit plan
                </button>

                <div className="mt-6 flex items-center gap-2 text-[0.6875rem] text-mist-400 font-mono">
                  <Clock className="h-3 w-3" />
                  The agent shows its work before it spends a dollar.
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
