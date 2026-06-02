import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Plus,
  ChevronRight,
  Activity,
  TrendingUp,
  Mail,
  Sparkles,
  Brain,
  Inbox,
  Flame,
  ArrowUpRight,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import { Card } from '@/components/primitives/Card'
import { StatusPill } from '@/components/primitives/Badge'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { MorningBriefingModal } from '@/components/briefing/MorningBriefingModal'

const STEP_ROUTE: Record<string, string> = {
  brief: 'plan',
  plan: 'plan',
  discovery: 'discovery',
  targets: 'targets',
  rewrite: 'rewrite',
  review: 'review',
  dispatch: 'dispatch',
  inbox: 'inbox',
  analytics: 'analytics',
}

const STEP_INDEX: Record<string, number> = {
  brief: 0,
  plan: 1,
  discovery: 2,
  targets: 3,
  rewrite: 4,
  review: 5,
  dispatch: 6,
  inbox: 7,
  analytics: 8,
}

const STEP_LABEL: Record<string, string> = {
  brief: 'Brief',
  plan: 'Plan',
  discovery: 'Discovery',
  targets: 'Targets',
  rewrite: 'Rewrite',
  review: 'Review',
  dispatch: 'Dispatch',
  inbox: 'Inbox',
  analytics: 'Analytics',
}

function MiniStepper({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className={
            i < index
              ? 'h-1.5 w-4 bg-forest-500 rounded-full'
              : i === index
              ? 'h-1.5 w-6 bg-jade-500 rounded-full'
              : 'h-1.5 w-4 bg-mist-200 rounded-full'
          }
        />
      ))}
    </div>
  )
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const points = data.map((v, i) => ({ i, v }))
  return (
    <ResponsiveContainer width="100%" height={36}>
      <AreaChart data={points} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`spark-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.45} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={1.5}
          fill={`url(#spark-${color})`}
          isAnimationActive
          animationDuration={700}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

const KPI_DATA = [
  { day: 'Mon', replies: 8, sent: 142, hot: 2 },
  { day: 'Tue', replies: 12, sent: 167, hot: 3 },
  { day: 'Wed', replies: 9, sent: 134, hot: 2 },
  { day: 'Thu', replies: 15, sent: 189, hot: 4 },
  { day: 'Fri', replies: 18, sent: 212, hot: 5 },
  { day: 'Sat', replies: 11, sent: 98, hot: 3 },
  { day: 'Sun', replies: 14, sent: 156, hot: 4 },
]

const ACTIVITY = [
  { time: '07:42', icon: Mail, label: 'Reply from Vatsala Kapoor · Lotus Atelier', tone: 'jade' },
  { time: '06:18', icon: Brain, label: 'Profiler indexed 14 new orgs in “regenerative homestays”', tone: 'forest' },
  { time: '05:55', icon: Sparkles, label: 'Rewriter produced 28 personalized drafts', tone: 'mint' },
  { time: '04:31', icon: Flame, label: '2 hot leads escalated · Studio 31 brief', tone: 'jade' },
]

// Session-scoped flag to fire briefing once per session
let briefingShown = false

export const CampaignHome: React.FC = () => {
  const campaigns = useCampaignStore((s) => s.campaigns)
  const order = useCampaignStore((s) => s.order)
  const navigate = useNavigate()
  const [briefingOpen, setBriefingOpen] = React.useState(false)

  React.useEffect(() => {
    if (!briefingShown) {
      briefingShown = true
      const t = window.setTimeout(() => setBriefingOpen(true), 320)
      return () => window.clearTimeout(t)
    }
  }, [])

  const sparkSent = KPI_DATA.map((d) => d.sent)
  const sparkReplies = KPI_DATA.map((d) => d.replies)
  const sparkHot = KPI_DATA.map((d) => d.hot)

  return (
    <PageTransition>
      <MorningBriefingModal open={briefingOpen} onClose={() => setBriefingOpen(false)} />
      <div className="px-6 lg:px-10 py-8 max-w-[1440px] mx-auto">
        {/* Hero ─ greeting + meta */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-500 font-semibold">
              Studio 31 · Maya Iyer · Tuesday
            </div>
            <h1 className="mt-2 font-display text-3xl lg:text-4xl font-semibold text-forest-500 tracking-tight">
              Welcome back.
            </h1>
            <p className="mt-1.5 text-sm text-mist-500 max-w-prose">
              While you slept, 4 agents ran 91 tasks. 18 replies waiting · 2 hot leads escalated.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-mist-400">
            <span className="h-1.5 w-1.5 rounded-full bg-jade-500 animate-pulse" />
            Live · synced 6s ago
          </div>
        </div>

        {/* Main two-column layout */}
        <div className="mt-8 grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8 space-y-6">
            {/* KPI grid with sparklines */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Active campaigns',
                  value: 3,
                  spark: [2, 2, 3, 3, 3, 3, 3],
                  color: '#1F6F5F',
                  delta: '+1 this week',
                },
                {
                  label: 'Targets in queue',
                  value: 1247,
                  spark: [820, 904, 1010, 1098, 1156, 1210, 1247],
                  color: '#2FA084',
                  delta: '+427 indexed',
                },
                {
                  label: 'Reply rate · 30 d',
                  value: '18.2%' as const,
                  literal: true,
                  spark: sparkReplies,
                  color: '#6FCF97',
                  delta: '+3.4 pp vs Apollo',
                },
                {
                  label: 'Hot leads · this week',
                  value: 14,
                  spark: sparkHot,
                  color: '#2FA084',
                  delta: '+9 vs last week',
                },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Card padding="md">
                    <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">
                      {s.label}
                    </div>
                    <div className="mt-3 font-display tabular-nums text-4xl font-semibold text-forest-500 leading-none">
                      {s.literal ? s.value : <AnimatedCounter to={s.value as number} duration={0.9} />}
                    </div>
                    <div className="mt-1 text-[0.6875rem] text-jade-500 font-mono">{s.delta}</div>
                    <div className="mt-3 -mx-1">
                      <Sparkline data={s.spark} color={s.color} />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Primary CTA · gradient */}
            <Card surface="deep" padding="md" className="relative overflow-hidden">
              <div
                aria-hidden
                className="absolute inset-0 opacity-30 mix-blend-overlay"
                style={{
                  background:
                    'radial-gradient(circle at 80% 0%, rgba(255,255,255,0.4) 0%, transparent 60%)',
                }}
              />
              <div className="relative flex items-center justify-between gap-6">
                <div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-100 font-semibold">
                    One prompt
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold leading-tight">
                    Start a new campaign in 10 seconds.
                  </div>
                  <div className="mt-1 text-sm text-mint-50/80">
                    The Planner Agent finds prospects, drafts proposals, and books meetings. You approve.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/app/new')}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-forest-500 px-5 h-11 text-sm font-medium hover:bg-mint-50 transition-colors shadow-sm"
                >
                  <Plus className="h-4 w-4" />
                  New campaign
                </button>
              </div>
            </Card>

            {/* Campaign list */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-forest-500 tracking-tight">
                  Campaigns
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/app/analytics')}
                  className="text-xs text-mist-500 hover:text-forest-500 inline-flex items-center gap-1 transition-colors"
                >
                  View analytics
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-2.5">
                {order.map((id, i) => {
                  const c = campaigns[id]
                  if (!c) return null
                  const target = STEP_ROUTE[c.currentStep] ?? 'plan'
                  const stepIdx = STEP_INDEX[c.currentStep] ?? 0
                  const sparkData = sparkSent.map((v) => v * (0.5 + (stepIdx % 3) * 0.25))
                  return (
                    <motion.button
                      key={c.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04, duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => navigate(`/app/campaign/${c.id}/${target}`)}
                      className="w-full text-left group"
                    >
                      <Card className="hover:-translate-y-0.5 hover:shadow-md hover:border-jade-300 transition-all duration-fast ease-standard">
                        <div className="grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-12 lg:col-span-4">
                            <div className="font-medium text-forest-500">{c.name}</div>
                            <div className="text-xs text-mist-400 mt-1 truncate">{c.icpSummary}</div>
                          </div>
                          <div className="col-span-6 lg:col-span-2">
                            <MiniStepper index={stepIdx} />
                            <div className="mt-1.5 text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                              {STEP_LABEL[c.currentStep] ?? c.currentStep}
                            </div>
                          </div>
                          <div className="col-span-6 lg:col-span-2">
                            <Sparkline data={sparkData} color="#2FA084" />
                          </div>
                          <div className="col-span-8 lg:col-span-3 grid grid-cols-3 gap-3 text-xs">
                            <div>
                              <div className="text-mist-400">Targets</div>
                              <div className="tabular-nums font-mono text-forest-500 font-medium">
                                {c.targetCountDisplay}
                              </div>
                            </div>
                            <div>
                              <div className="text-mist-400">Sent</div>
                              <div className="tabular-nums font-mono text-forest-500 font-medium">
                                {c.analytics.sent}
                              </div>
                            </div>
                            <div>
                              <div className="text-mist-400">Replies</div>
                              <div className="tabular-nums font-mono text-jade-500 font-medium">
                                {c.analytics.replied}
                              </div>
                            </div>
                          </div>
                          <div className="col-span-4 lg:col-span-1 flex items-center justify-end gap-2">
                            <StatusPill status={c.status} />
                            <ChevronRight className="h-4 w-4 text-mist-400 group-hover:text-jade-500 group-hover:translate-x-0.5 transition-all" />
                          </div>
                        </div>
                      </Card>
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right rail */}
          <div className="col-span-12 xl:col-span-4 space-y-6">
            {/* Weekly outcome chart */}
            <Card padding="md">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-semibold">
                    Last 7 days
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-forest-500">
                    Reply volume
                  </div>
                </div>
                <TrendingUp className="h-4 w-4 text-jade-500" />
              </div>
              <div className="mt-4 h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={KPI_DATA} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
                    <defs>
                      <linearGradient id="rep-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2FA084" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#2FA084" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#EEEEEE" strokeDasharray="2 2" vertical={false} />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: '#9CA3A0', fontSize: 10 }}
                      tickLine={false}
                      axisLine={{ stroke: '#DDDDDD' }}
                    />
                    <YAxis
                      tick={{ fill: '#9CA3A0', fontSize: 10 }}
                      tickLine={false}
                      axisLine={false}
                      width={24}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #DDDDDD',
                        borderRadius: 6,
                        fontSize: 11,
                        color: '#1F6F5F',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="replies"
                      stroke="#2FA084"
                      strokeWidth={1.75}
                      fill="url(#rep-gradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Agent activity feed */}
            <Card padding="md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-jade-500" />
                  <div className="font-display text-lg font-semibold text-forest-500">
                    While you were away
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/app/notifications')}
                  className="text-[0.6875rem] uppercase tracking-[0.1em] text-jade-500 font-semibold hover:text-forest-500 transition-colors"
                >
                  All
                </button>
              </div>
              <ul className="space-y-2.5">
                {ACTIVITY.map((a, i) => {
                  const Icon = a.icon
                  return (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.32 }}
                      className="flex items-start gap-3 text-xs"
                    >
                      <span className="font-mono text-mist-400 tabular-nums w-10 flex-shrink-0 pt-1.5">
                        {a.time}
                      </span>
                      <span
                        className={
                          'h-7 w-7 rounded-md border flex items-center justify-center flex-shrink-0 ' +
                          (a.tone === 'jade'
                            ? 'bg-jade-50 border-jade-300 text-jade-500'
                            : a.tone === 'forest'
                            ? 'bg-mint-50 border-mint-300 text-forest-500'
                            : 'bg-mint-50 border-mint-300 text-jade-500')
                        }
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-mist-500 leading-snug pt-1">{a.label}</span>
                    </motion.li>
                  )
                })}
              </ul>
            </Card>

            {/* Inbox preview shortcut */}
            <button
              type="button"
              onClick={() => navigate('/app/campaign/c-1/inbox')}
              className="w-full text-left group"
            >
              <Card
                padding="md"
                className="border-jade-300 bg-mint-50/40 hover:border-jade-500 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-full bg-white border border-jade-300 flex items-center justify-center">
                    <Inbox className="h-4 w-4 text-jade-500" />
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-forest-500">
                      18 new replies need triage
                    </div>
                    <div className="text-xs text-mist-500">
                      5 positive · 9 neutral · 4 needs decision
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-jade-500 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Card>
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
