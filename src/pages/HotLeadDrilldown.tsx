import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Send,
  Mail,
  CheckCircle2,
  CalendarClock,
  TrendingUp,
  Building2,
  ExternalLink,
  X,
} from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { ConfidenceBadge } from '@/components/primitives/Badge'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { LEAD_OUTCOMES, CAMPAIGN_TOTAL_COST_USD, type LeadOutcomeEvent } from '@/lib/mock/data/lead-outcomes'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

const EVENT_ICON: Record<LeadOutcomeEvent['type'], React.ComponentType<{ className?: string }>> = {
  sent: Send,
  replied: Mail,
  meeting: CalendarClock,
  forecast: TrendingUp,
  crm: CheckCircle2,
}

export const HotLeadDrilldown: React.FC = () => {
  const { id, leadId } = useParams()
  const navigate = useNavigate()
  const lead = LEAD_OUTCOMES[leadId ?? 'r-001']
  const [scenarioLabel, setScenarioLabel] = React.useState<'Best' | 'Expected' | 'Worst'>(
    lead?.defaultScenario ?? 'Expected',
  )
  const [replyOpen, setReplyOpen] = React.useState(false)

  if (!lead) {
    return (
      <div className="px-6 lg:px-10 py-12 max-w-container-tight mx-auto text-center">
        <div className="text-sm text-mist-400">Lead not found.</div>
        <Button
          variant="ghost"
          className="mt-4"
          onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/inbox`)}
        >
          Back to inbox
        </Button>
      </div>
    )
  }

  const scenario = lead.scenarios.find((s) => s.label === scenarioLabel)!
  const expectedRevenue = scenario.ltvUsd * scenario.closeRate * scenario.commissionRate
  const roiMultiple = expectedRevenue / CAMPAIGN_TOTAL_COST_USD

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-6 max-w-container-app mx-auto">
        <button
          type="button"
          onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/inbox`)}
          className="text-xs text-mist-400 hover:text-forest-500 inline-flex items-center gap-1.5 mb-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to inbox
        </button>

        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-lg bg-mist-50 border border-mist-200 flex items-center justify-center flex-shrink-0">
              <Building2 className="h-6 w-6 text-forest-500" />
            </div>
            <div>
              <div className="text-micro uppercase tracking-[0.08em] text-jade-500">Hot lead</div>
              <h1 className="mt-1 font-display text-display-lg font-semibold text-forest-500 leading-tight">
                {lead.targetName}
              </h1>
              <p className="mt-1 text-sm text-mist-500">
                {lead.contactName} · {lead.contactRole} ·{' '}
                <span className="font-mono">{lead.contactEmail}</span>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant="success" size="md">
                  <CheckCircle2 className="h-3 w-3 mr-1" /> Meeting booked
                </Badge>
                <ConfidenceBadge score={lead.confidence} size="md" />
                <Badge variant="primary" size="sm">
                  Variant {lead.variantUsed} · {lead.variantLabel}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 grid lg:grid-cols-[1fr_360px] gap-6">
          {/* LEFT — Timeline + ROI */}
          <div className="space-y-6">
            {/* Timeline */}
            <Card padding="lg">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-4">
                Outreach → Meeting · timeline
              </div>
              <ol className="space-y-5 relative">
                <span className="absolute left-[19px] top-2 bottom-2 w-px bg-mist-200" aria-hidden />
                {lead.events.map((e, i) => {
                  const Icon = EVENT_ICON[e.type]
                  return (
                    <motion.li
                      key={e.id}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.32 }}
                      className="flex items-start gap-4 relative"
                    >
                      <span
                        className={cn(
                          'h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10',
                          e.type === 'forecast'
                            ? 'bg-jade-500 text-mist-100'
                            : 'bg-mist-50 border border-mist-300 text-forest-500',
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="flex-1 min-w-0 pt-1.5">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-mono text-mist-400 tabular-nums">
                            {e.timeLabel}
                          </span>
                          <span className="text-sm font-medium text-forest-500">{e.headline}</span>
                        </div>
                        <p className="mt-1 text-sm text-mist-500">{e.subline}</p>
                        {e.type === 'replied' && (
                          <button
                            type="button"
                            onClick={() => setReplyOpen(true)}
                            className="mt-2 text-xs text-jade-500 hover:underline inline-flex items-center gap-1"
                          >
                            View reply text <ExternalLink className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </motion.li>
                  )
                })}
              </ol>
            </Card>

            {/* ROI Forecast */}
            <Card padding="lg">
              <div className="flex items-baseline justify-between mb-4">
                <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
                  ROI forecast · if this deal closes
                </div>
                <div className="inline-flex p-0.5 rounded-md bg-mist-100 border border-mist-200">
                  {(['Worst', 'Expected', 'Best'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setScenarioLabel(s)}
                      className={cn(
                        'px-2.5 py-1 text-[0.6875rem] font-medium rounded-sm transition-colors',
                        scenarioLabel === s
                          ? 'bg-forest-500 text-mist-100'
                          : 'text-mist-500 hover:text-forest-500',
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400">
                    Campaign investment
                  </div>
                  <div className="mt-1 font-display tabular-nums text-3xl font-semibold text-forest-500">
                    {formatCurrency(CAMPAIGN_TOTAL_COST_USD, 2)}
                  </div>
                  <div className="text-xs text-mist-400 mt-1">research + rewrites + sending</div>
                </div>
                <div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400">
                    Expected revenue
                  </div>
                  <div className="mt-1 font-display tabular-nums text-3xl font-semibold text-success-600">
                    <AnimatedCounter
                      to={expectedRevenue}
                      duration={0.6}
                      format={(n) => formatCurrency(n, 0)}
                    />
                  </div>
                  <div className="text-xs text-mist-400 mt-1">
                    {formatCurrency(scenario.ltvUsd, 0)} LTV × {(scenario.closeRate * 100).toFixed(0)}% × {(scenario.commissionRate * 100).toFixed(0)}%
                  </div>
                </div>
                <div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400">
                    ROI multiple
                  </div>
                  <div className="mt-1 font-display tabular-nums text-3xl font-semibold text-jade-500">
                    <AnimatedCounter to={roiMultiple} duration={0.6} format={(n) => `${Math.round(n)}×`} />
                  </div>
                  <div className="text-xs text-mist-400 mt-1">{scenario.contractMonths}-month window</div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-mist-100">
                <div className="text-xs text-mist-500 italic">{scenario.note}</div>
              </div>

              {/* Investment vs return bar */}
              <div className="mt-5">
                <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 mb-2">
                  Investment vs expected return
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs text-mist-500 mb-1">
                      <span>Investment</span>
                      <span className="font-mono tabular-nums">{formatCurrency(CAMPAIGN_TOTAL_COST_USD, 2)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-mist-200 overflow-hidden">
                      <div className="h-full bg-mist-500" style={{ width: '0.3%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-mist-500 mb-1">
                      <span>Expected revenue</span>
                      <span className="font-mono tabular-nums">{formatCurrency(expectedRevenue, 0)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-mist-200 overflow-hidden">
                      <motion.div
                        className="h-full bg-success-600"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* RIGHT — CRM hand-off card */}
          <div className="space-y-4">
            <Card surface="deep" padding="lg">
              <div className="text-micro uppercase tracking-[0.12em] text-mist-100/70">
                Handed off to CRM
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="inline-block h-6 w-6 rounded-sm bg-orange-500" aria-hidden />
                <span className="font-display text-lg font-semibold text-mist-100">HubSpot</span>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-mist-100/70">HubSpot ID</dt>
                  <dd className="font-mono tabular-nums text-mist-100">{lead.hubspotId}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-mist-100/70">Stage</dt>
                  <dd className="text-mist-100 text-right">{lead.hubspotStage}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-mist-100/70">Owner</dt>
                  <dd className="text-mist-100">Maya Iyer</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-mist-100/70">Meeting</dt>
                  <dd className="text-mist-100 text-right">{lead.meetingDuration} · {lead.meetingChannel}</dd>
                </div>
                <div className="pt-3 border-t border-forest-700/40">
                  <dt className="text-mist-100/70 mb-1">Next action</dt>
                  <dd className="text-mist-100 text-sm">{lead.nextAction}</dd>
                  <dd className="text-mist-100/60 text-xs mt-1">due {lead.nextActionDue}</dd>
                </div>
              </dl>
              <Button
                size="sm"
                fullWidth
                variant="ghost"
                className="mt-5 text-mist-100 hover:bg-forest-700"
                onClick={() => toast.success('Opening HubSpot · c1-aranyam-001')}
                rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
              >
                Open in HubSpot
              </Button>
            </Card>

            <Card padding="md">
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-2">
                Composer details
              </div>
              <ul className="space-y-2 text-xs">
                <li className="flex justify-between">
                  <span className="text-mist-400">Variant</span>
                  <span className="text-forest-500">{lead.variantUsed} · {lead.variantLabel}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-mist-400">Deliverability</span>
                  <span className="font-mono tabular-nums text-forest-500">{lead.deliverabilityScore}/100</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-mist-400">Reply latency</span>
                  <span className="font-mono tabular-nums text-forest-500">2h 16m</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>

      {/* Reply text modal */}
      <AnimatePresence>
        {replyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[50] bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setReplyOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-xl bg-white shadow-xl border border-mist-300 overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-mist-200 flex items-center justify-between bg-mist-50/50">
                <div className="flex items-center gap-3">
                  <Avatar name={lead.contactName} size={32} />
                  <div>
                    <div className="text-sm font-medium text-forest-500">{lead.contactName}</div>
                    <div className="text-xs text-mist-400 font-mono">{lead.contactEmail}</div>
                  </div>
                </div>
                <button onClick={() => setReplyOpen(false)} className="text-mist-400 hover:text-forest-500">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="px-5 py-4">
                <p className="text-sm text-forest-500 whitespace-pre-wrap leading-relaxed">{lead.replyExcerpt}</p>
              </div>
              <div className="px-5 py-3 border-t border-mist-200 bg-mist-50/40 text-xs text-mist-400 italic">
                Profiling Agent classified this as <strong>positive intent</strong> with {(lead.confidence * 100).toFixed(0)}% confidence.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  )
}
