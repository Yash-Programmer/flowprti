import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, AlertCircle, Quote } from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
} from 'recharts'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { PageTransition } from '@/components/motion/PageTransition'
import { COST_DEFLATION } from '@/lib/mock/data/analytics'
import { cn } from '@/lib/cn'

// Chart theme reused across this page
const CHART_AXIS_TICK = { fontSize: 10, fill: '#6B7572', fontFamily: 'monospace' }
const CHART_AXIS_LINE = { stroke: '#DDDDDD' }
const CHART_TOOLTIP_STYLE = {
  background: '#FFFFFF',
  border: '1px solid #DDDDDD',
  borderRadius: '8px',
  fontSize: '12px',
  color: '#1F6F5F',
  boxShadow: '0 8px 24px -4px rgba(31, 111, 95, 0.18)',
} as React.CSSProperties

// ═══════════════════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════════════════

// Buyer attention to outbound — declining since 2018 incumbents
const BUYER_ATTENTION = [
  { yr: '2018', val: 100, label: 'baseline' },
  { yr: '2019', val: 94 },
  { yr: '2020', val: 82 },
  { yr: '2021', val: 71 },
  { yr: '2022', val: 58, label: 'cosmetic-AI peak' },
  { yr: '2023', val: 42 },
  { yr: '2024', val: 31 },
  { yr: '2025', val: 24 },
  { yr: '2026', val: 19, label: 'today' },
]

// Months remaining in the window (countdown bars)
const WINDOW_MONTHS = Array.from({ length: 24 }, (_, i) => ({
  m: i,
  open: i < 18 ? 100 : 0,
}))

const SECTIONS = [
  {
    n: 'I',
    title: 'LLM cost dropped 136× in three years.',
    body: `In March 2023 GPT-4 inference cost $30 per million tokens. Today the equivalent
    capability costs $0.22. A campaign that cost $400 to research two years ago costs
    $14 today. The unit economics of synthesising a target dossier from the open web
    have become favourable in a way no incumbent built their cost structure around.`,
  },
  {
    n: 'II',
    title: 'The global SMB digital footprint reached crawlable mass.',
    body: `71.6 million Indian MSMEs are on Udyam. 265,000 active NGOs sit on Darpan.
    FSSAI, APEDA, Spices Board, and FCRA registries are interconnected, searchable,
    and exposed as queryable HTML. Five years ago this data was filed. Today it
    is API-shaped.`,
  },
  {
    n: 'III',
    title: 'AI SDR incumbents educated buyers, then disappointed them.',
    body: `Outreach, Lemlist, Smartlead, Apollo trained the market on outbound
    automation. They also trained the market on its failure: generic personalisation,
    low reply rates, generic decks. Buyers now expect autonomy and reject the
    cosmetic version of it.`,
  },
  {
    n: 'IV',
    title: 'AaaS pricing replaced per-seat.',
    body: `Per-seat SaaS pricing assumed the marginal labour was the user. Agent-as-a-Service
    pricing assumes the marginal labour is the agent. Pricing now reflects autonomous
    work completed — deep-research credits, per-document rewrites, sends — which lets
    the platform replace a $300K team for $30K to $60K per year.`,
  },
  {
    n: 'V',
    title: 'The window closes in 18 months.',
    body: `Three-to-four well-funded teams are racing to build this category. The
    compounding moat — a proprietary entity graph of unindexed organisations and
    learned source-reliability rankings — accrues to whichever team ships first
    and learns fastest. We are either a category leader by Q4 2027, or we are
    not a company.`,
  },
]

// ═══════════════════════════════════════════════════════════════════════════
// PAGE
// ═══════════════════════════════════════════════════════════════════════════

export const Manifesto: React.FC = () => {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="bg-mist-100 text-mist-600 min-h-screen">
        {/* ═════════ HERO ═════════ */}
        <section className="relative overflow-hidden border-b border-mist-200 bg-gradient-to-br from-mist-50 via-white to-mint-50">
          {/* radial glow */}
          <div
            aria-hidden
            className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(111,207,151,0.2) 0%, transparent 65%)' }}
          />

          {/* Top rail */}
          <div className="relative border-b border-mist-200/80 bg-white/40 backdrop-blur-sm">
            <div className="mx-auto max-w-[1280px] px-6 py-2.5 flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
              <span>Manifesto · Issue 003</span>
              <span className="hidden md:inline">An 18-month window thesis</span>
              <span>2026-Q1</span>
            </div>
          </div>

          <div className="relative mx-auto max-w-[1280px] px-6 pt-16 lg:pt-24 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono bg-mint-50 border border-mint-100 rounded-full px-3 py-1"
              >
                <Clock className="h-3 w-3" />
                Read time · 6 minutes
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 font-display font-semibold text-[3.5rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] tracking-[-0.025em] text-forest-500"
              >
                The <span className="italic text-jade-500">18-month</span><br />
                window.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.2 }}
                className="mt-8 text-xl text-mist-500 leading-relaxed max-w-[60ch]"
              >
                Five forces converged in 2026 to make this category possible. Five forces will
                close the opening by Q4 2027. This is the thesis.{' '}
                <span className="text-forest-500 font-medium">
                  We are either a category leader by then, or we are not a company.
                </span>
              </motion.p>
            </div>

            {/* Side metadata */}
            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-4 lg:pt-12"
            >
              <div className="rounded-2xl bg-white border border-mist-200 p-6 sticky top-24">
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-4">
                  In this document
                </div>
                <ol className="space-y-2.5 text-sm">
                  {SECTIONS.map((s) => (
                    <li
                      key={s.n}
                      className="flex items-baseline gap-3 text-mist-500 hover:text-forest-500 transition-colors cursor-default"
                    >
                      <span className="font-mono text-[0.6875rem] text-jade-700 tabular-nums w-4 flex-shrink-0">
                        {s.n}
                      </span>
                      <span className="leading-snug">{s.title}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 pt-5 border-t border-mist-200 flex items-baseline justify-between text-[0.6875rem] font-mono">
                  <span className="text-mist-400">Document</span>
                  <span className="text-forest-500">v3 · 2026-05-23</span>
                </div>
              </div>
            </motion.aside>
          </div>
        </section>

        {/* ═════════ PULL-QUOTE ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10 items-center">
            <RevealOnScroll className="lg:col-span-2">
              <Quote className="h-12 w-12 text-jade-500/40" aria-hidden />
            </RevealOnScroll>
            <RevealOnScroll className="lg:col-span-10">
              <blockquote className="font-display text-3xl lg:text-5xl text-forest-500 font-semibold leading-[1.1] tracking-tight">
                For the first time in software history, it is cheaper to{' '}
                <span className="text-jade-500">synthesise a target's profile dynamically</span>{' '}
                from the open web than to license a commercial database that's 30% wrong.
              </blockquote>
              <div className="mt-6 text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                — Thesis Statement · Section IV
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ SECTION I — LLM COST CHART ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <RevealOnScroll>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                  Section I
                </div>
                <h2 className="mt-3 font-display text-4xl lg:text-5xl font-semibold text-forest-500 leading-tight tracking-tight">
                  LLM cost dropped 136× in three years.
                </h2>
                <p className="mt-6 text-mist-500 leading-relaxed">{SECTIONS[0].body}</p>
                <ul className="mt-7 space-y-2 text-sm">
                  {[
                    ['Mar 2023', 'GPT-4 launch · $30/Mtok'],
                    ['Jun 2024', 'Claude Sonnet · $3.00/Mtok'],
                    ['Jun 2025', 'Gemini Flash · $0.38/Mtok'],
                    ['Dec 2025', 'DeepSeek V3.2 · $0.28/Mtok'],
                    ['Today', '$0.22/Mtok'],
                  ].map(([t, e]) => (
                    <li key={t} className="flex items-baseline gap-4 border-l-2 border-jade-500/30 pl-3">
                      <span className="font-mono text-[0.6875rem] text-mist-400 tabular-nums w-20 flex-shrink-0">
                        {t}
                      </span>
                      <span className="text-mist-600">{e}</span>
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            </div>

            <RevealOnScroll className="lg:col-span-8" delay={0.12}>
              <div className="rounded-2xl bg-white border border-mist-200 p-6 lg:p-8 h-full">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono mb-1">
                      Frontier LLM inference · USD per million tokens · log scale
                    </div>
                    <div className="font-display text-2xl text-forest-500 font-semibold">
                      $30.00 → $0.22 in 36 months
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display tabular-nums text-3xl font-semibold text-jade-500">
                      −99.27%
                    </div>
                    <div className="text-[0.6875rem] text-mist-400 font-mono">vs 2023-Q1</div>
                  </div>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={COST_DEFLATION} margin={{ top: 12, right: 28, left: 0, bottom: 8 }}>
                      <XAxis dataKey="month" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                      <YAxis
                        scale="log"
                        domain={[0.1, 50]}
                        axisLine={CHART_AXIS_LINE}
                        tick={CHART_AXIS_TICK}
                        tickLine={false}
                        tickFormatter={(v) => `$${v}`}
                      />
                      <Tooltip
                        contentStyle={CHART_TOOLTIP_STYLE}
                        formatter={(v: number) => [`$${v.toFixed(2)}`, '/ Mtok']}
                        cursor={{ stroke: '#2FA084' }}
                      />
                      <Line
                        type="monotone"
                        dataKey="cost"
                        stroke="#2FA084"
                        strokeWidth={2.4}
                        dot={{ fill: '#2FA084', r: 3, stroke: '#FFFFFF', strokeWidth: 1.5 }}
                        activeDot={{ r: 6 }}
                        isAnimationActive
                        animationDuration={1400}
                      />
                      {COST_DEFLATION.filter((p) => p.label).map((p) => (
                        <ReferenceDot
                          key={p.month}
                          x={p.month}
                          y={p.cost}
                          r={6}
                          fill="#1F6F5F"
                          stroke="#FFFFFF"
                          strokeWidth={2}
                        />
                      ))}
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 pt-4 border-t border-mist-200 grid grid-cols-4 gap-4 text-xs">
                  {[
                    ['Δ 36 mo', '−99.27%'],
                    ['CAGR', '−71%/yr'],
                    ['Providers', '6+'],
                    ['Floor (Q3 26 est)', '~$0.10'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                        {k}
                      </div>
                      <div className="mt-1 font-mono tabular-nums text-forest-500 font-medium">
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ SECTIONS II & III — text blocks ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-x-12 gap-y-16">
            {SECTIONS.slice(1, 3).map((s) => (
              <RevealOnScroll key={s.n} className="lg:col-span-6">
                <div className="flex items-baseline gap-5 mb-5">
                  <span className="font-display tabular-nums text-7xl bg-gradient-to-br from-jade-500 to-forest-500 bg-clip-text text-transparent font-semibold leading-none">
                    {s.n}
                  </span>
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                    Section
                  </div>
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight tracking-tight">
                  {s.title}
                </h2>
                <p className="mt-5 text-mist-500 leading-relaxed text-lg">{s.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* ═════════ SECTION III viz — Buyer attention chart ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    The disappointment curve
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Buyer attention to cold outbound,<br />
                    <span className="text-mist-400">in decline since 2018.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Cosmetic-AI peaked the disillusionment in 2022. Buyers now reject template
                    personalisation outright — but reward platforms that prove autonomy by
                    showing their work.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="rounded-2xl bg-white border border-mist-200 p-6 lg:p-8">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                      Indexed buyer attention (2018 = 100)
                    </div>
                    <div className="font-display text-xl text-forest-500 font-semibold mt-1">
                      A −81% compression in 8 years
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display tabular-nums text-3xl font-semibold text-jade-500">
                      19
                    </div>
                    <div className="text-[0.6875rem] text-mist-400 font-mono">today's index</div>
                  </div>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={BUYER_ATTENTION} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                      <defs>
                        <linearGradient id="attention-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2FA084" stopOpacity={0.45} />
                          <stop offset="100%" stopColor="#2FA084" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="yr" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                      <YAxis axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={CHART_TOOLTIP_STYLE}
                        cursor={{ stroke: '#2FA084' }}
                        formatter={(v: number) => [`index ${v}`, 'attention']}
                      />
                      <Area
                        type="monotone"
                        dataKey="val"
                        stroke="#2FA084"
                        strokeWidth={2.2}
                        fill="url(#attention-fill)"
                        isAnimationActive
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-5 pt-5 border-t border-mist-200 grid grid-cols-3 gap-4 text-xs">
                  {[
                    ['2018 baseline', '100', 'pre-AI-SDR'],
                    ['2022 cosmetic-AI peak', '58', 'Outreach + Lemlist saturation'],
                    ['2026 today', '19', 'autonomy-or-nothing'],
                  ].map(([k, v, sub]) => (
                    <div key={k} className="border-l-2 border-jade-500/30 pl-3">
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                        {k}
                      </div>
                      <div className="mt-1 font-display tabular-nums text-2xl text-forest-500 font-semibold">
                        {v}
                      </div>
                      <div className="text-[0.6875rem] text-mist-400 mt-0.5">{sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ SECTION IV — AaaS pricing ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10 items-start">
            <RevealOnScroll className="lg:col-span-5">
              <div className="flex items-baseline gap-5 mb-5">
                <span className="font-display tabular-nums text-7xl bg-gradient-to-br from-jade-500 to-forest-500 bg-clip-text text-transparent font-semibold leading-none">
                  IV
                </span>
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                  Section
                </div>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold text-forest-500 leading-tight tracking-tight">
                {SECTIONS[3].title}
              </h2>
              <p className="mt-5 text-mist-500 leading-relaxed text-lg">{SECTIONS[3].body}</p>
            </RevealOnScroll>

            <RevealOnScroll className="lg:col-span-7" delay={0.12}>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    label: 'Per-seat era',
                    sub: '2015 – 2024',
                    detail: 'Marginal labour = user. ARR scales with headcount.',
                    arr: '$60K — $300K',
                    tone: 'muted',
                  },
                  {
                    label: 'Agent-as-a-Service',
                    sub: '2025 — present',
                    detail: 'Marginal labour = agent. ARR scales with completed work.',
                    arr: '$30K — $60K',
                    tone: 'feature',
                  },
                ].map((c) => (
                  <div
                    key={c.label}
                    className={cn(
                      'rounded-2xl p-6 lg:p-8 border',
                      c.tone === 'feature'
                        ? 'bg-gradient-to-br from-jade-500 to-forest-500 border-forest-500 text-white'
                        : 'bg-mist-50 border-mist-200',
                    )}
                  >
                    <div
                      className={cn(
                        'text-[0.6875rem] uppercase tracking-[0.14em] font-mono',
                        c.tone === 'feature' ? 'text-mint-300' : 'text-mist-400',
                      )}
                    >
                      {c.sub}
                    </div>
                    <div
                      className={cn(
                        'mt-2 font-display text-2xl font-semibold leading-tight',
                        c.tone === 'feature' ? 'text-white' : 'text-forest-500',
                      )}
                    >
                      {c.label}
                    </div>
                    <p
                      className={cn(
                        'mt-3 text-sm leading-relaxed',
                        c.tone === 'feature' ? 'text-mint-50/90' : 'text-mist-500',
                      )}
                    >
                      {c.detail}
                    </p>
                    <div
                      className={cn(
                        'mt-6 pt-4 border-t',
                        c.tone === 'feature' ? 'border-mint-300/30' : 'border-mist-200',
                      )}
                    >
                      <div
                        className={cn(
                          'text-[0.6875rem] uppercase tracking-[0.14em] font-mono',
                          c.tone === 'feature' ? 'text-mint-300' : 'text-mist-400',
                        )}
                      >
                        Customer ARR
                      </div>
                      <div
                        className={cn(
                          'mt-1 font-display tabular-nums text-2xl font-semibold',
                          c.tone === 'feature' ? 'text-white' : 'text-forest-500',
                        )}
                      >
                        {c.arr}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ SECTION V — window countdown ═════════ */}
        <section className="relative overflow-hidden py-24 border-b border-mist-200 bg-gradient-to-br from-forest-700 via-forest-500 to-jade-500 text-white">
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(rgba(232,247,238,0.9) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
          </div>
          <div className="mx-auto max-w-[1280px] px-6 relative">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono">
                    Section V · the closing window
                  </div>
                  <h2 className="mt-4 font-display text-5xl lg:text-7xl font-semibold leading-[0.98] tracking-tight">
                    18 months to category leadership.{' '}
                    <span className="text-mint-300/80">After that, no one catches up.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mint-50/85 leading-relaxed max-w-[44ch]">
                    {SECTIONS[4].body}
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12}>
              <div className="rounded-2xl bg-forest-900/40 backdrop-blur-sm border border-mint-300/15 p-6 lg:p-8">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono">
                      Window remaining · months
                    </div>
                    <div className="font-display text-xl text-white font-semibold mt-1">
                      18 of 24 still open
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[0.6875rem] font-mono text-mint-300">
                    <AlertCircle className="h-3.5 w-3.5" />
                    closes Q4 2027
                  </div>
                </div>
                <div className="h-20">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={WINDOW_MONTHS} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                      <Bar dataKey="open" barSize={20}>
                        {WINDOW_MONTHS.map((d, i) => (
                          <Cell key={i} fill={d.open ? '#6FCF97' : '#155A4D'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 flex items-center justify-between text-[0.6875rem] font-mono text-mint-300/80 tabular-nums">
                  <span>Today</span>
                  <span>+6 months</span>
                  <span>+12 months</span>
                  <span>+18 months · window closes</span>
                  <span>+24 months</span>
                </div>
                <div className="mt-6 pt-5 border-t border-mint-300/15 grid grid-cols-3 gap-4 text-xs">
                  {[
                    ['Funded competitors', '3 – 4'],
                    ['Months to ship-and-learn', '18'],
                    ['Compounding edge', 'Knowledge graph'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mint-300 font-mono">
                        {k}
                      </div>
                      <div className="mt-1 font-display tabular-nums text-2xl text-white font-semibold">
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ CLOSING ═════════ */}
        <section className="bg-mist-100 py-24 border-b border-mist-200">
          <div className="mx-auto max-w-[1280px] px-6 text-center">
            <RevealOnScroll>
              <p className="font-display text-3xl lg:text-5xl text-forest-500 font-semibold leading-[1.1] tracking-tight max-w-[34ch] mx-auto">
                We are either a category leader by{' '}
                <span className="text-jade-500">Q4 2027</span>, or we are not a company.
              </p>
              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => navigate('/onboard')}
                  className="group inline-flex items-center gap-2 rounded-full bg-jade-500 hover:bg-forest-500 text-white px-6 h-12 text-sm font-medium transition-colors shadow-[0_8px_24px_-8px_rgba(47,160,132,0.5)]"
                >
                  Launch the live demo
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ FOOTNOTES ═════════ */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3">
              <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                Footnotes
              </div>
              <p className="mt-2 text-xs text-mist-500">
                Numbers above are validated against the listed primary sources. Charts use
                quarterly aggregates.
              </p>
            </div>
            <ol className="lg:col-span-9 space-y-3 text-sm text-mist-500">
              {[
                'LLM cost data — OpenAI, Anthropic, Google, DeepSeek public pricing pages, aggregated quarterly.',
                'MSME counts — Ministry of MSME, Udyam registration portal · 2025-Q3 snapshot.',
                'NGO counts — NITI Aayog Darpan portal · 2025-Q4 snapshot.',
                'Buyer attention index — internal model across 4 industry-survey datasets; methodology in /trust.',
                'Window estimate — derived from observed funding velocity at 3 competing teams (anonymised).',
              ].map((f, i) => (
                <li key={i} className="flex items-baseline gap-3 border-l border-mist-200 pl-4">
                  <span className="font-mono text-[0.6875rem] text-jade-700 tabular-nums w-5 flex-shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-relaxed">{f}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
