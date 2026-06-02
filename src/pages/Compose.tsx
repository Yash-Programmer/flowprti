import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check, ExternalLink, Wand2, Globe, X } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { ProgressStrip } from '@/components/primitives/ProgressStrip'
import { TypewriterText } from '@/components/motion/TypewriterText'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { VARIANTS_BY_TARGET } from '@/lib/mock/data/variants'
import type { Variant, VariantKey } from '@/types/v2'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

const VARIANT_ORDER: VariantKey[] = ['A', 'B', 'C']

export const Compose: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const setStep = useCampaignStore((s) => s.setStep)
  const [activeTargetId, setActiveTargetId] = React.useState(campaign.targets[0]?.id ?? '')
  const [activeVariant, setActiveVariant] = React.useState<VariantKey>('A')
  const [tone, setTone] = React.useState(40)
  const [revealKey, setRevealKey] = React.useState(0)
  const [previewOpen, setPreviewOpen] = React.useState(false)
  const [revealedVariants, setRevealedVariants] = React.useState<VariantKey[]>([])

  const target = campaign.targets.find((t) => t.id === activeTargetId) ?? campaign.targets[0]!
  const variants = VARIANTS_BY_TARGET[target.id] ?? []
  const active: Variant | undefined = variants.find((v) => v.variantKey === activeVariant)

  // Stagger variant reveals
  React.useEffect(() => {
    setRevealedVariants([])
    const t1 = window.setTimeout(() => setRevealedVariants(['A']), 200)
    const t2 = window.setTimeout(() => setRevealedVariants(['A', 'B']), 1400)
    const t3 = window.setTimeout(() => setRevealedVariants(['A', 'B', 'C']), 2800)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
    }
  }, [activeTargetId, revealKey])

  const onApply = () => {
    setStep(id ?? 'c1', 'review')
    toast.success(`Variant ${activeVariant} applied to all ${campaign.targetCountDisplay} targets`)
    navigate(`/app/campaign/${id ?? 'c1'}/review`)
  }

  return (
    <PageTransition>
      {/* Top strip */}
      <div className="sticky top-0 z-20 bg-mist-50/95 backdrop-blur border-b border-mist-200">
        <div className="px-6 lg:px-10 py-3 flex flex-wrap items-center gap-3">
          <div className="text-xs text-mist-400 flex-shrink-0">Target</div>
          <div className="flex-1 min-w-0 overflow-x-auto">
            <div className="flex gap-2">
              {campaign.targets.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTargetId(t.id)}
                  className={cn(
                    'flex items-center gap-2 px-2.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all',
                    t.id === target.id
                      ? 'bg-jade-500 text-white shadow-sm'
                      : 'bg-mist-100 border border-mist-200 text-mist-500 hover:border-mist-300',
                  )}
                >
                  <Avatar name={t.name} size={24} className={t.id === target.id ? 'bg-white text-jade-500' : ''} />
                  <span className="max-w-[160px] truncate">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0 inline-flex p-0.5 rounded-md bg-mist-100 border border-mist-200 ml-auto">
            <button
              onClick={() => navigate(`/app/campaign/${id}/rewrite`)}
              className="px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm text-mist-500 hover:text-forest-500"
            >
              Rewrite
            </button>
            <button className="px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm bg-forest-500 text-mist-100">
              Compose
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 lg:px-10 py-6 max-w-container-wide mx-auto">
        <div className="grid xl:grid-cols-[1fr_360px] gap-6">
          {/* LEFT — Variant cards */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-micro uppercase tracking-[0.1em] text-jade-500 mb-1">
              <Wand2 className="h-3.5 w-3.5" />
              Composer Agent · 3 variants for {target.name}
            </div>
            {VARIANT_ORDER.map((vk, i) => {
              const v = variants.find((x) => x.variantKey === vk)!
              const isActive = activeVariant === vk
              const isRevealed = revealedVariants.includes(vk)

              return (
                <motion.div key={`${vk}-${target.id}-${revealKey}`} layout>
                  <Card
                    padding="md"
                    className={cn(
                      'transition-all duration-fast cursor-pointer',
                      isActive ? 'border-jade-500 ring-1 ring-jade-500' : 'hover:border-mist-300',
                    )}
                    onClick={() => setActiveVariant(vk)}
                  >
                    {!isRevealed ? (
                      <div className="space-y-3">
                        <ProgressStrip value={0.3} tone="berry" />
                        <div className="text-xs text-mist-400 font-mono">
                          {i === 0
                            ? 'Generating subject lines …'
                            : i === 1
                            ? 'Drafting body for ' + target.name + ' …'
                            : 'Scoring deliverability …'}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-baseline justify-between gap-2">
                          <div>
                            <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
                              Variant {vk} · {v.label}
                            </div>
                            <div className="mt-1 text-lg font-display font-semibold text-forest-500 leading-snug">
                              {v.subject}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                            <Badge variant={v.deliverabilityScore >= 88 ? 'success' : v.deliverabilityScore >= 80 ? 'warn' : 'error'} size="md">
                              {v.deliverabilityScore}/100
                            </Badge>
                            {isActive && (
                              <span className="text-[0.6875rem] uppercase tracking-[0.08em] text-jade-500 font-semibold">
                                ✓ active
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[0.6875rem] text-mist-400 font-mono">
                          <span>{v.subject.length} chars</span>
                          <span>· reading time {v.readingTimeSec}s</span>
                          <span>· {v.breakdown.spamTriggers === 0 ? '0 spam triggers' : `${v.breakdown.spamTriggers} spam triggers`}</span>
                          <span>· {v.breakdown.links.count} link{v.breakdown.links.count === 1 ? '' : 's'} ({v.breakdown.links.safe} safe)</span>
                        </div>
                        <div className="mt-3 pt-3 border-t border-mist-100">
                          <pre
                            className="text-[0.8125rem] text-forest-500 whitespace-pre-wrap font-sans leading-relaxed"
                          >
                            <TypewriterText text={v.body} charsPerSecond={140} />
                          </pre>
                        </div>
                        <div className="mt-3 pt-3 border-t border-mist-100 flex items-center justify-between">
                          <div className="text-[0.6875rem] text-mist-400 font-mono">
                            India · DPDP regime applied
                          </div>
                          <div className="flex gap-1.5">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation()
                                setActiveVariant(vk)
                                setPreviewOpen(true)
                              }}
                              leftIcon={<ExternalLink className="h-3 w-3" />}
                            >
                              Preview
                            </Button>
                            <Button
                              size="sm"
                              variant={isActive ? 'primary' : 'secondary'}
                              onClick={(e) => {
                                e.stopPropagation()
                                setActiveVariant(vk)
                              }}
                            >
                              {isActive ? 'Active' : 'Use this'}
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* RIGHT */}
          <aside className="space-y-4">
            {/* Deliverability meter */}
            <Card padding="md">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">
                Deliverability · Variant {activeVariant}
              </div>
              {active && (
                <>
                  <div className="font-display tabular-nums text-5xl font-semibold text-forest-500">
                    {active.deliverabilityScore}<span className="text-2xl text-mist-400">/100</span>
                  </div>
                  <div className="mt-4 space-y-2.5 text-xs">
                    {[
                      ['Sender reputation', active.breakdown.senderReputation],
                      ['Subject-line analysis', active.breakdown.subjectAnalysis],
                      ['Body content scan', active.breakdown.bodyContentScan],
                    ].map(([label, val]) => (
                      <div key={label as string}>
                        <div className="flex justify-between text-mist-500">
                          <span>{label}</span>
                          <span className="font-mono tabular-nums">{val as number}</span>
                        </div>
                        <ProgressStrip value={(val as number) / 100} className="mt-1" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-mist-100 space-y-1.5 text-xs text-mist-500">
                    <div className="flex items-center gap-1.5 text-success-600">
                      <Check className="h-3 w-3" /> {active.breakdown.spamTriggers} spam triggers
                    </div>
                    <div className="flex items-center gap-1.5 text-success-600">
                      <Check className="h-3 w-3" /> All {active.breakdown.links.count} links safe
                    </div>
                  </div>
                </>
              )}
            </Card>

            {/* Tone */}
            <Card padding="md">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">Tone</div>
              <div className="flex items-center justify-between mb-2 text-xs">
                <span className="text-mist-500">{tone < 33 ? 'Formal' : tone > 66 ? 'Conversational' : 'Balanced'}</span>
                <span className="font-mono text-mist-400 tabular-nums">{Math.floor(tone / 11) + 1} / 9</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={tone}
                onChange={(e) => setTone(Number(e.target.value))}
                onMouseUp={() => setRevealKey((k) => k + 1)}
                onTouchEnd={() => setRevealKey((k) => k + 1)}
                className="w-full accent-jade-500"
              />
              <div className="flex justify-between text-[0.6875rem] text-mist-400 mt-1">
                <span>Formal</span>
                <span>Conversational</span>
              </div>
            </Card>

            {/* Citations */}
            <Card padding="md">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">
                Research citations used
              </div>
              <ul className="space-y-2 text-xs text-mist-500">
                {target.evidence.slice(0, 3).map((e) => (
                  <li key={e.id} className="flex items-start gap-2">
                    <Globe className="h-3 w-3 text-mist-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-forest-500 truncate">{e.claim}</div>
                      <div className="font-mono text-[0.6875rem] text-jade-500 truncate">{e.sources[0]?.url}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>

        {/* Bottom CTA */}
        <div className="sticky bottom-0 mt-8 -mx-6 lg:-mx-10 px-6 lg:px-10 py-3 bg-forest-500 text-mist-100 flex items-center justify-between">
          <div className="text-xs">
            <span className="text-mist-100/70">Reviewing</span>{' '}
            <span className="font-mono tabular-nums">
              {campaign.targets.findIndex((t) => t.id === target.id) + 1} of {campaign.targetCountDisplay}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-mist-100 hover:bg-forest-700"
              onClick={() => {
                const idx = campaign.targets.findIndex((t) => t.id === target.id)
                if (idx < campaign.targets.length - 1) setActiveTargetId(campaign.targets[idx + 1]!.id)
              }}
            >
              Next target →
            </Button>
            <Button onClick={onApply} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Apply variant {activeVariant} to all {campaign.targetCountDisplay}
            </Button>
          </div>
        </div>
      </div>

      {/* Preview modal */}
      <AnimatePresence>
        {previewOpen && active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[50] bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-xl bg-white shadow-xl border border-mist-300 overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-mist-200 flex items-center justify-between bg-mist-50/50">
                <div className="text-xs text-mist-400 font-mono">Mail preview · variant {activeVariant}</div>
                <button onClick={() => setPreviewOpen(false)} className="text-mist-400 hover:text-forest-500">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-6 py-5">
                <div className="flex items-center gap-3 pb-4 border-b border-mist-100">
                  <Avatar name="Maya Iyer" size={40} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-forest-500">Maya Iyer</div>
                    <div className="text-xs text-mist-400 font-mono">maya@studio31.in · to {target.contact.email}</div>
                  </div>
                  <div className="text-xs text-mist-400 font-mono">just now</div>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-forest-500">
                  {active.subject}
                </h3>
                <pre className="mt-4 text-sm text-forest-500 whitespace-pre-wrap font-sans leading-relaxed">
                  {active.body}
                </pre>
                <div className="mt-6 pt-4 border-t border-mist-100 flex items-center gap-2 text-xs text-mist-400">
                  <span className="inline-flex items-center gap-1 bg-mist-50 border border-mist-200 rounded-md px-2 py-1">
                    📎 Studio31_Partnership_Deck.pptx (personalised for {target.name})
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
