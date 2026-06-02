import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, ShieldCheck, ArrowRight, MapPin, Mail } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Badge, ConfidenceBadge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { cn } from '@/lib/cn'

type Filter = 'all' | 'high' | 'mid' | 'flagged'

const FILTERS: { id: Filter; label: string; count: (n: number) => string }[] = [
  { id: 'all', label: 'All', count: () => '511' },
  { id: 'high', label: 'High confidence', count: () => '487' },
  { id: 'mid', label: 'Mid', count: () => '19' },
  { id: 'flagged', label: 'Flagged', count: () => '5' },
]

export const TargetList: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const setStep = useCampaignStore((s) => s.setStep)
  const [filter, setFilter] = React.useState<Filter>('all')
  const [hoveredCitation, setHoveredCitation] = React.useState<string | null>(null)

  if (!campaign) return null

  const visible = campaign.targets.filter((t) => {
    if (filter === 'high') return t.confidence >= 0.85
    if (filter === 'mid') return t.confidence >= 0.7 && t.confidence < 0.85
    if (filter === 'flagged') return t.confidence < 0.7
    return true
  })

  const onContinue = () => {
    setStep(id ?? 'c1', 'rewrite')
    navigate(`/app/campaign/${id ?? 'c1'}/rewrite`)
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-6 max-w-container-app mx-auto">
        {/* Top: filter bar */}
        <div className="sticky top-0 z-10 -mx-6 lg:-mx-10 px-6 lg:px-10 py-3 bg-mist-100/95 backdrop-blur border-b border-mist-200 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-fast',
                  filter === f.id
                    ? 'bg-forest-500 text-mist-100'
                    : 'bg-mist-50 text-mist-500 border border-mist-200 hover:border-mist-300',
                )}
              >
                {f.label}
                <span className="tabular-nums font-mono opacity-70">({f.count(visible.length)})</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <div className="inline-flex p-0.5 rounded-md bg-mist-50 border border-mist-200">
              <button className="px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm bg-forest-500 text-mist-100">
                Cards
              </button>
              <button
                onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/targets/sheet`)}
                className="px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm text-mist-500 hover:text-forest-500"
              >
                Sheet
              </button>
            </div>
            <Button onClick={onContinue} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Continue to rewrite
            </Button>
          </div>
        </div>

        <div className="mt-6 mb-3 flex items-baseline justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-forest-500">
              511 targets · 487 high-confidence
            </h1>
            <p className="text-sm text-mist-400 mt-1">
              Sorted by confidence. Every claim cited. SMTP-verified contact per target.
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visible.map((t, i) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(0.04 * i, 0.4), duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/targets/${t.id}`)}
                className="w-full text-left group h-full"
              >
                <Card className="h-full transition-all duration-fast ease-standard hover:-translate-y-0.5 hover:shadow-lg hover:border-mist-300">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-md bg-mist-100 border border-mist-200 flex items-center justify-center flex-shrink-0">
                        <Building2 className="h-4 w-4 text-forest-500" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-forest-500 truncate">
                          {t.name}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-mist-400 mt-1">
                          <MapPin className="h-3 w-3" />
                          {t.geography.city}, {t.geography.state}
                        </div>
                      </div>
                    </div>
                    <ConfidenceBadge score={t.confidence} />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Badge variant="neutral" size="sm">{t.industry}</Badge>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm text-mist-500">
                    {t.evidence.map((e, idx) => (
                      <li key={e.id} className="flex items-start gap-2">
                        <span className="flex-shrink-0 mt-1.5 h-1 w-1 rounded-full bg-jade-500" />
                        <span className="flex-1">
                          {e.claim}{' '}
                          <span
                            className="inline-flex items-center text-[0.6875rem] font-mono text-jade-500 bg-jade-50 rounded-full px-1.5 py-0.5 cursor-help hover:bg-mint-100 transition relative align-middle"
                            onMouseEnter={() => setHoveredCitation(`${t.id}-${e.id}`)}
                            onMouseLeave={() => setHoveredCitation(null)}
                          >
                            #{idx + 1}
                            {hoveredCitation === `${t.id}-${e.id}` && (
                              <motion.span
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.18 }}
                                className="absolute left-0 top-full mt-1 w-72 z-20 bg-white border border-mist-300 rounded-md shadow-lg p-3 text-left font-sans"
                              >
                                <div className="text-[0.6875rem] font-mono text-mist-400 break-all">
                                  {e.sources[0]?.url}
                                </div>
                                <div className="mt-1.5 text-[0.6875rem] text-mist-400">
                                  Crawled {e.sources[0]?.crawledAt} · extraction conf {e.sources[0]?.extractionConfidence.toFixed(2)}
                                </div>
                              </motion.span>
                            )}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-mist-100 flex items-center gap-3 justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <Mail className="h-3.5 w-3.5 text-mist-400 flex-shrink-0" />
                      <span className="text-mist-500 truncate">
                        {t.contact.name} · {t.contact.role}
                      </span>
                    </div>
                    {t.contact.smtpVerified && (
                      <span className="inline-flex items-center gap-1 text-success-600">
                        <ShieldCheck className="h-3.5 w-3.5" /> SMTP
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-[0.6875rem] font-mono text-mist-400 truncate">
                    {t.contact.email}
                  </div>

                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-fast text-xs text-jade-500 font-medium flex items-center gap-1">
                    View dossier <ArrowRight className="h-3 w-3" />
                  </div>
                </Card>
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-mist-400">
          Showing {visible.length} of 511 targets · the rest are paginated
        </div>
      </div>
    </PageTransition>
  )
}
