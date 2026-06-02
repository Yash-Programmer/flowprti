import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ShieldCheck, ArrowLeft, ArrowRight, AlertCircle, PlayCircle } from 'lucide-react'
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import { Button } from '@/components/primitives/Button'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { mockService } from '@/lib/mock/service'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/cn'

const PREFLIGHT_CHECKS = [
  { label: 'DNS alignment', durationMs: 220 },
  { label: 'SPF / DKIM / DMARC records', durationMs: 320 },
  { label: 'SMTP warm-up status', durationMs: 280 },
  { label: 'Content scan (511 messages)', durationMs: 480 },
  { label: 'Recipient scrub vs DNC lists', durationMs: 380 },
  { label: 'Throttle plan computed', durationMs: 260 },
  { label: 'Idempotency tokens issued', durationMs: 320 },
]

type Throttle = { label: string; emailsPerHour: number; hours: string }
const THROTTLE_PRESETS: Throttle[] = [
  { label: 'Conservative', emailsPerHour: 40, hours: '12.8h' },
  { label: 'Standard', emailsPerHour: 80, hours: '6.4h' },
  { label: 'Aggressive', emailsPerHour: 160, hours: '3.2h' },
  { label: 'Burst', emailsPerHour: 320, hours: '1.6h' },
]

const THROTTLE = [
  { hour: '10:00', sent: 80 },
  { hour: '11:00', sent: 80 },
  { hour: '12:00', sent: 80 },
  { hour: '13:00', sent: 80 },
  { hour: '14:00', sent: 80 },
  { hour: '15:00', sent: 80 },
  { hour: '16:00', sent: 31 },
]

export const ApprovalReview: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const campaign = useCampaignStore((s) => s.campaigns[id ?? 'c1'])
  const approvals = campaign?.approvals ?? {}
  const approveAllStore = useCampaignStore((s) => s.approveAll)
  const setStep = useCampaignStore((s) => s.setStep)
  const [dispatching, setDispatching] = React.useState(false)
  const [preflightStage, setPreflightStage] = React.useState(-1) // -1 idle, 0..6 running, 7 done
  const [throttleIdx, setThrottleIdx] = React.useState(1)

  if (!campaign) return null

  const allApproved = campaign.targets.every((t) => approvals[t.id]?.status === 'approved')
  const approvedCount = Object.values(approvals).filter((a) => a.status === 'approved').length
  const preflightDone = preflightStage >= PREFLIGHT_CHECKS.length

  const onApproveAll = () => {
    approveAllStore(id ?? 'c1')
  }

  const onRunPreflight = () => {
    setPreflightStage(0)
    let acc = 0
    const timers: number[] = []
    PREFLIGHT_CHECKS.forEach((s, i) => {
      acc += s.durationMs
      timers.push(window.setTimeout(() => setPreflightStage(i + 1), acc))
    })
    return () => timers.forEach((t) => window.clearTimeout(t))
  }

  const onDispatch = async () => {
    setDispatching(true)
    await mockService.approveAll(id ?? 'c1')
    setStep(id ?? 'c1', 'dispatch')
    navigate(`/app/campaign/${id ?? 'c1'}/dispatch`)
  }

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-6 max-w-container-app mx-auto">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Review</div>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
              Approve before dispatch.
            </h1>
            <p className="mt-2 text-sm text-mist-500">
              Nothing sends without explicit approval. Compliance is checked per recipient geography.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* LEFT — queue */}
          <div className="lg:col-span-7">
            <Card padding="none">
              <div className="px-5 py-4 border-b border-mist-200 flex items-center justify-between bg-mist-100/40">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="rounded-sm accent-jade-500"
                    checked={allApproved}
                    onChange={onApproveAll}
                    title="Select / approve all"
                  />
                  <span className="text-sm text-forest-500 font-medium">
                    {approvedCount} of {campaign.targetCountDisplay} approved
                  </span>
                </div>
                <Button variant="primary" size="sm" onClick={onApproveAll}>
                  Approve all 511
                </Button>
              </div>
              <div className="divide-y divide-mist-100">
                {campaign.targets.map((t, i) => {
                  const a = approvals[t.id]
                  const approved = a?.status === 'approved'
                  return (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: approved ? i * 0.04 : 0, duration: 0.22 }}
                      className="px-5 py-3.5 flex items-center gap-3 hover:bg-mist-50/50 transition"
                    >
                      <Avatar name={t.name} size={32} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-forest-500 truncate">
                          {t.name}
                        </div>
                        <div className="text-xs text-mist-400 truncate">
                          {t.contact.email} · {t.emailSubject}
                        </div>
                      </div>
                      <div className="hidden lg:flex items-center gap-2.5 text-xs text-mist-400">
                        <span className="inline-flex items-center gap-1 text-success-600" title="Email content ready">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="inline-flex items-center gap-1 text-success-600" title="Proposal rewritten">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <Badge variant="primary" size="sm">
                          {t.riskCheck.regime.split(' · ')[1]}
                        </Badge>
                      </div>
                      <div className={cn('h-7 w-7 rounded-full flex items-center justify-center transition-all duration-base', approved ? 'bg-success-600 text-white' : 'bg-mist-100 text-mist-400')}>
                        <Check className="h-3.5 w-3.5" />
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </Card>
          </div>

          {/* RIGHT — send-side health */}
          <div className="lg:col-span-5 space-y-4">
            <Card>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
                Domain health
              </div>
              <div className="mt-2 flex items-baseline gap-3">
                <div className="font-display tabular-nums text-5xl font-semibold text-success-600">
                  <AnimatedCounter to={94} duration={0.9} />
                </div>
                <span className="text-sm text-mist-400">/ 100</span>
              </div>
              <div className="mt-1 text-xs text-mist-400">studio31.in · 14-day warming complete</div>
            </Card>

            <Card>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">
                Compliance roster
              </div>
              <ul className="space-y-2 text-sm text-mist-500">
                {[
                  ['DPDP · Indian recipients', '411'],
                  ['GDPR · N/A (no EU subjects)', '0'],
                  ['CAN-SPAM · US recipients', '32'],
                  ['One-click unsubscribe (RFC 8058)', '511'],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-success-600" />
                      {k}
                    </span>
                    <span className="tabular-nums font-mono text-forest-500">{v}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-1">
                Throttle plan
              </div>
              <div className="text-sm text-mist-500 mb-3">
                {THROTTLE_PRESETS[throttleIdx]!.emailsPerHour} emails / hour over {THROTTLE_PRESETS[throttleIdx]!.hours}.
              </div>
              <div className="inline-flex p-0.5 rounded-md bg-mist-100 border border-mist-200 mb-3">
                {THROTTLE_PRESETS.map((p, i) => (
                  <button
                    key={p.label}
                    onClick={() => setThrottleIdx(i)}
                    className={cn(
                      'px-2 py-1 text-[0.6875rem] font-medium rounded-sm transition-colors',
                      throttleIdx === i
                        ? 'bg-forest-500 text-mist-100'
                        : 'text-mist-500 hover:text-forest-500',
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={THROTTLE} margin={{ top: 6, right: 0, left: -24, bottom: 0 }}>
                    <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#9CA3A0' }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ background: '#FFFFFF', border: '1px solid #DDDDDD', borderRadius: 8, fontSize: 11, color: '#1F6F5F' }} />
                    <Bar dataKey="sent" fill="#2FA084" radius={[3, 3, 0, 0]} isAnimationActive animationDuration={800} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">
                Estimated cost
              </div>
              <ul className="text-sm text-mist-500 space-y-1.5">
                {[
                  ['Research', '$14.20'],
                  ['Rewrites · 511 × $0.30', '$153.30'],
                  ['Sending · 511 × $0.002', '$1.02'],
                ].map(([k, v]) => (
                  <li key={k} className="flex justify-between">
                    <span>{k}</span>
                    <span className="tabular-nums font-mono">{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 pt-3 border-t border-mist-200 flex items-baseline justify-between">
                <span className="font-medium text-forest-500">Total</span>
                <span className="font-display tabular-nums text-2xl font-semibold text-forest-500">
                  {formatCurrency(168.52)}
                </span>
              </div>
            </Card>
          </div>
        </div>

        {/* Pre-flight checks */}
        <Card padding="lg" className="mt-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400">
                Dispatch readiness
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-forest-500">
                Pre-flight checks · {PREFLIGHT_CHECKS.length} stages
              </h3>
            </div>
            <Button
              onClick={onRunPreflight}
              disabled={preflightStage >= 0 && !preflightDone}
              loading={preflightStage >= 0 && !preflightDone}
              leftIcon={!preflightDone && preflightStage < 0 ? <PlayCircle className="h-4 w-4" /> : undefined}
            >
              {preflightDone ? '✓ All checks passed' : preflightStage < 0 ? 'Run pre-flight checks' : 'Running…'}
            </Button>
          </div>
          <AnimatePresence>
            {preflightStage >= 0 && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32 }}
                className="mt-5 space-y-2"
              >
                {PREFLIGHT_CHECKS.map((c, i) => {
                  const done = preflightStage > i
                  const active = preflightStage === i
                  return (
                    <motion.li
                      key={c.label}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-center gap-3 text-sm"
                    >
                      {done ? (
                        <span className="h-5 w-5 rounded-full bg-success-600 text-mist-100 inline-flex items-center justify-center flex-shrink-0">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      ) : active ? (
                        <span className="h-5 w-5 rounded-full border-2 border-jade-500 border-r-transparent animate-spin flex-shrink-0" />
                      ) : (
                        <span className="h-5 w-5 rounded-full border border-mist-300 flex-shrink-0" />
                      )}
                      <span className={cn(done && 'text-forest-500', active && 'text-forest-500 font-medium', !done && !active && 'text-mist-400')}>
                        {i + 1}. {c.label}
                      </span>
                    </motion.li>
                  )
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </Card>

        {/* Bottom actions */}
        <div className="sticky bottom-4 mt-8 flex items-center justify-between rounded-md bg-white shadow-lg border border-mist-200 p-3">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate(`/app/campaign/${id ?? 'c1'}/rewrite`)}
          >
            Back to rewrite
          </Button>
          <div className="flex items-center gap-3">
            {!allApproved && (
              <span className="text-xs text-warn-600 inline-flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5" />
                Approve all before dispatch
              </span>
            )}
            {!preflightDone && allApproved && (
              <span className="text-xs text-warn-600 inline-flex items-center gap-1.5">
                <AlertCircle className="h-3.5 w-3.5" />
                Run pre-flight first
              </span>
            )}
            <Button
              size="lg"
              disabled={!allApproved || !preflightDone}
              loading={dispatching}
              onClick={onDispatch}
              rightIcon={!dispatching && <ArrowRight className="h-4 w-4" />}
            >
              Dispatch {campaign.targetCountDisplay} messages
            </Button>
          </div>
        </div>
        <div className="mt-3 text-[0.6875rem] text-mist-400 font-mono text-center">
          Idempotent send · re-running this dispatch will not duplicate any of the {campaign.targetCountDisplay} messages.
        </div>
      </div>
    </PageTransition>
  )
}
