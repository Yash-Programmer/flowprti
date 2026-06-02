import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowLeft,
  RefreshCw,
  CheckCheck,
  Wand2,
} from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Avatar } from '@/components/primitives/Avatar'
import { SlideThumbnail } from '@/components/campaign/SlideThumbnail'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { BASE_DECK, SECTION_TO_SLIDE } from '@/lib/mock/data/proposals'
import { cn } from '@/lib/cn'

type ViewMode = 'split' | 'original' | 'rewritten'

export const Rewrite: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const setStep = useCampaignStore((s) => s.setStep)
  const [viewMode, setViewMode] = React.useState<ViewMode>('split')
  const [activeTargetId, setActiveTargetId] = React.useState(campaign.targets[0]?.id ?? '')
  const [tone, setTone] = React.useState(40) // 0=formal, 100=conversational
  const [revealKey, setRevealKey] = React.useState(0)

  if (!campaign) return null
  const active = campaign.targets.find((t) => t.id === activeTargetId) ?? campaign.targets[0]
  if (!active) return null

  // Build rewrite map for the active target
  const rewriteBySlide = new Map<number, string>()
  active.rewrites.forEach((r) => {
    rewriteBySlide.set(r.slide, r.rewritten)
  })

  // Re-trigger typewriter animation when target changes
  React.useEffect(() => {
    setRevealKey((k) => k + 1)
  }, [activeTargetId])

  const onSwitch = (tid: string) => {
    setActiveTargetId(tid)
  }

  const onApproveAll = () => {
    setStep(id ?? 'c1', 'review')
    navigate(`/app/campaign/${id ?? 'c1'}/review`)
  }

  return (
    <PageTransition>
      {/* Top strip */}
      <div className="sticky top-0 z-20 bg-mist-50/95 backdrop-blur border-b border-mist-200">
        <div className="px-6 lg:px-10 py-3 flex items-center gap-4">
          <div className="text-xs text-mist-400 flex-shrink-0">Target</div>
          <div className="flex-1 min-w-0 overflow-x-auto">
            <div className="flex gap-2">
              {campaign.targets.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onSwitch(t.id)}
                  className={cn(
                    'flex items-center gap-2 px-2.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all duration-fast',
                    t.id === active.id
                      ? 'bg-jade-500 text-white shadow-sm'
                      : 'bg-mist-100 border border-mist-200 text-mist-500 hover:border-mist-300',
                  )}
                >
                  <Avatar name={t.name} size={24} className={t.id === active.id ? 'bg-white text-jade-500' : ''} />
                  <span className="max-w-[160px] truncate">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0 inline-flex p-0.5 rounded-md bg-mist-100 border border-mist-200 ml-auto">
            {(['split', 'original', 'rewritten'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={cn(
                  'px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm transition-all duration-fast capitalize',
                  viewMode === m
                    ? 'bg-forest-500 text-mist-100'
                    : 'text-mist-500 hover:text-forest-500',
                )}
              >
                {m === 'split' ? 'Side by side' : m}
              </button>
            ))}
          </div>
          <div className="flex-shrink-0 inline-flex p-0.5 rounded-md bg-mist-100 border border-mist-200">
            <button className="px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm bg-forest-500 text-mist-100">
              Rewrite
            </button>
            <button
              onClick={() => navigate(`/app/campaign/${id}/compose`)}
              className="px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm text-mist-500 hover:text-forest-500"
            >
              Compose
            </button>
          </div>
          <div className="flex-shrink-0 text-[0.6875rem] text-mist-400 font-mono hidden md:block">
            Saved · 0s ago
          </div>
        </div>
      </div>

      <div className="px-6 lg:px-10 py-6">
        <div className="grid xl:grid-cols-[1fr_320px] gap-5 max-w-container-wide mx-auto">
          {/* Document viewer */}
          <div className={cn('grid gap-4', viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1')}>
            {viewMode !== 'rewritten' && (
              <section>
                <div className="text-micro uppercase tracking-[0.1em] text-mist-400 mb-3 font-mono">
                  Original deck
                </div>
                <div className="space-y-3.5">
                  {BASE_DECK.map((s) => (
                    <SlideThumbnail key={s.number} {...s} />
                  ))}
                </div>
              </section>
            )}
            {viewMode !== 'original' && (
              <section>
                <div className="text-micro uppercase tracking-[0.1em] text-jade-500 mb-3 font-mono flex items-center gap-1.5">
                  <Wand2 className="h-3.5 w-3.5" />
                  Rewritten for {active.name}
                </div>
                <div className="space-y-3.5">
                  {BASE_DECK.map((s) => {
                    const willChange =
                      s.number === SECTION_TO_SLIDE['value-prop'] ||
                      s.number === SECTION_TO_SLIDE['case-study'] ||
                      s.number === SECTION_TO_SLIDE['why-partner']
                    const rewriteText = rewriteBySlide.get(s.number)
                    return (
                      <SlideThumbnail
                        key={`${s.number}-${revealKey}`}
                        keySig={`${s.number}-${revealKey}`}
                        {...s}
                        rewriteText={rewriteText}
                        typing={!!rewriteText && willChange && !s.locked}
                        highlight={willChange && !s.locked}
                      />
                    )
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Right panel */}
          <aside className="hidden xl:block">
            <div className="sticky top-32 space-y-4">
              <div className="rounded-md border border-mist-200 bg-mist-50 p-5">
                <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">
                  Rewrite controls
                </div>
                <div className="text-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-mist-500">Tone</span>
                    <span className="text-[0.6875rem] font-mono text-mist-400">
                      {tone < 33 ? 'Formal' : tone > 66 ? 'Conversational' : 'Balanced'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={tone}
                    onChange={(e) => setTone(Number(e.target.value))}
                    className="w-full accent-jade-500"
                  />
                  <div className="mt-1 flex justify-between text-[0.6875rem] text-mist-400">
                    <span>Formal</span>
                    <span>Conversational</span>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-mist-100 space-y-2">
                  <Button
                    fullWidth
                    onClick={onApproveAll}
                    rightIcon={<CheckCheck className="h-4 w-4" />}
                  >
                    Apply to all 511 targets
                  </Button>
                  <Button
                    fullWidth
                    variant="ghost"
                    leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                    onClick={() => setRevealKey((k) => k + 1)}
                  >
                    Regenerate this rewrite
                  </Button>
                </div>
              </div>

              <div className="rounded-md border border-mist-200 bg-mist-50 p-4">
                <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-2">
                  Section locks
                </div>
                <ul className="text-xs space-y-1.5 text-mist-500">
                  <li>Slide 7 · Pricing</li>
                  <li>Slide 9 · Compliance & Legal</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="sticky bottom-0 z-20 bg-forest-500 text-mist-100">
        <div className="px-6 lg:px-10 py-3 flex items-center justify-between max-w-container-wide mx-auto">
          <div className="text-xs">
            <span className="text-mist-100/70">Reviewing</span>{' '}
            <span className="font-mono tabular-nums">
              {campaign.targets.findIndex((t) => t.id === active.id) + 1} of {campaign.targetCountDisplay}
            </span>{' '}
            <span className="text-mist-100/70">targets</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-mist-100 hover:bg-forest-700"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              onClick={() => {
                const idx = campaign.targets.findIndex((t) => t.id === active.id)
                if (idx > 0) onSwitch(campaign.targets[idx - 1]!.id)
              }}
            >
              Previous
            </Button>
            <Button
              onClick={() => {
                const idx = campaign.targets.findIndex((t) => t.id === active.id)
                if (idx < campaign.targets.length - 1) onSwitch(campaign.targets[idx + 1]!.id)
                else onApproveAll()
              }}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Approve &amp; next
            </Button>
            <Button onClick={onApproveAll} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Approve all {campaign.targetCountDisplay}
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
