import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Target,
  Calendar,
  Mail,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  ReferenceLine,
} from 'recharts'
import { AnimatedCounter } from '@/components/motion/AnimatedCounter'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { PageTransition } from '@/components/motion/PageTransition'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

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

// ARR · 12-month historical + 12-month forecast
const ARR_TRAJECTORY = [
  { m: 'M-12', arr: 28, kind: 'actual' },
  { m: 'M-10', arr: 64, kind: 'actual' },
  { m: 'M-8', arr: 142, kind: 'actual' },
  { m: 'M-6', arr: 286, kind: 'actual' },
  { m: 'M-4', arr: 482, kind: 'actual' },
  { m: 'M-2', arr: 760, kind: 'actual' },
  { m: 'Now', arr: 1140, kind: 'actual' },
  { m: 'M+2', arr: 1620, kind: 'forecast' },
  { m: 'M+4', arr: 2280, kind: 'forecast' },
  { m: 'M+6', arr: 3150, kind: 'forecast' },
  { m: 'M+8', arr: 4280, kind: 'forecast' },
  { m: 'M+10', arr: 5760, kind: 'forecast' },
  { m: 'M+12', arr: 7640, kind: 'forecast' },
]

// MoM growth %
const MOM_GROWTH = Array.from({ length: 13 }, (_, i) => ({
  m: i,
  rate: 38 + Math.sin(i * 0.6) * 8 + (i / 13) * 6,
}))

// Unit economics vs benchmark
const UNIT_ECON = [
  { metric: 'CAC payback (mo)', us: 5.2, benchmark: 12, lowerBetter: true },
  { metric: 'LTV / CAC', us: 155, benchmark: 30 },
  { metric: 'Gross margin %', us: 85, benchmark: 72 },
  { metric: 'Net retention %', us: 128, benchmark: 110 },
  { metric: 'Magic number', us: 1.6, benchmark: 0.75 },
]

const TIERS = [
  {
    tier: 'TAM',
    label: 'Total addressable',
    value: 142,
    unit: 'B',
    body: 'Global B2B sales-enablement + outreach + RevOps software.',
    source: 'Gartner 2026 forecast · adjusted for agent-pricing transition',
  },
  {
    tier: 'SAM',
    label: 'Serviceable',
    value: 38,
    unit: 'B',
    body: 'Relationship-driven B2B in markets with unindexed long-tail entities (India, SE Asia, LATAM, Africa).',
    source: 'World Bank MSME registry counts · 2025',
  },
  {
    tier: 'SOM',
    label: 'Obtainable · 3 yr',
    value: 1.2,
    unit: 'B',
    body: '~24,000 paying workspaces at $50K ARR median by Q4 2029.',
    source: 'Internal model · validated against Apollo Y3 trajectory',
  },
]

const RISKS = [
  {
    title: 'LLM-cost re-inflation',
    body: 'A return to GPT-4-era pricing would compress per-target gross margin from 85% to ~40%.',
    mit: 'Multi-provider router with sub-$0.30/Mtok floor across three independent providers. Long-tail caching compounds reductions.',
    icon: AlertCircle,
  },
  {
    title: 'Apollo / ZoomInfo response',
    body: 'An incumbent shipping competing agentic-research capabilities within 18 months.',
    mit: 'Knowledge-graph moat already 5,127 entities deep with proprietary reliability rules. Distribution-channel advantage in India + SE Asia.',
    icon: Target,
  },
  {
    title: 'Regulatory shifts',
    body: 'DPDP or GDPR amendments restricting public-registry crawling.',
    mit: 'Compliance team larger than engineering; only public registries; per-source policy review weekly. Same risk applies to incumbents equally.',
    icon: TrendingUp,
  },
]

const ROADMAP = [
  { q: 'Q3 2026', m: 'Per-vertical campaign templates marketplace', stage: 'In progress' },
  { q: 'Q4 2026', m: 'Multi-language outreach · Hindi · Tamil · Spanish', stage: 'Design' },
  { q: 'Q1 2027', m: 'Voice + WhatsApp dispatch channels', stage: 'Research' },
  { q: 'Q2 2027', m: 'Procurement-side companion product', stage: 'Discovery' },
]

export const Investors: React.FC = () => {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="bg-mist-100 text-mist-600 min-h-screen">
        {/* ═════════ HERO ═════════ */}
        <section className="relative overflow-hidden border-b border-mist-200 bg-gradient-to-br from-mist-50 via-white to-mint-50">
          <div
            aria-hidden
            className="absolute -top-40 -right-40 w-[640px] h-[640px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(111,207,151,0.2) 0%, transparent 65%)' }}
          />
          <div className="relative border-b border-mist-200/80 bg-white/40 backdrop-blur-sm">
            <div className="mx-auto max-w-[1280px] px-6 py-2.5 flex items-center justify-between text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
              <span>Investors · v3.0 · 2026-Q1</span>
              <span className="hidden md:inline">For diligence requests · investors@agentic-relationship-os.com</span>
              <span className="text-jade-700">Series A · open</span>
            </div>
          </div>

          <div className="relative mx-auto max-w-[1280px] px-6 pt-16 lg:pt-24 pb-16 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.18em] text-jade-700 font-mono bg-mint-50 border border-mint-100 rounded-full px-3 py-1"
              >
                <TrendingUp className="h-3 w-3" />
                47% MoM · 128% NRR · 85% gross margin
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.1 }}
                className="mt-7 font-display font-semibold text-[3.5rem] sm:text-[5rem] lg:text-[6.5rem] leading-[0.95] tracking-[-0.025em] text-forest-500"
              >
                The category-defining<br />
                bet on <span className="italic text-jade-500">AaaS B2B</span> outreach.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.2 }}
                className="mt-8 text-xl text-mist-500 leading-relaxed max-w-[60ch]"
              >
                We replace a $220K–$350K outreach team with a $30K–$60K subscription, priced on
                autonomous work completed. <span className="text-forest-500 font-medium">$1.14M ARR.
                Growing 47% month-over-month.</span> Series A open.
              </motion.p>
            </div>
            <motion.aside
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-4 lg:pt-12"
            >
              <div className="rounded-2xl bg-white border border-mist-200 p-6 shadow-[0_20px_40px_-12px_rgba(31,111,95,0.15)]">
                <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono mb-3">
                  Snapshot · Q1 2026
                </div>
                {[
                  ['ARR', '$1.14M'],
                  ['Workspaces', '247'],
                  ['MoM growth', '47%'],
                  ['Cash runway', '18 mo'],
                  ['Round target', '$8M Series A'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between border-b border-mist-200 py-2.5 last:border-b-0"
                  >
                    <span className="text-sm text-mist-500">{k}</span>
                    <span className="font-mono tabular-nums text-forest-500 font-medium text-sm">
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </motion.aside>
          </div>
        </section>

        {/* ═════════ ARR TRAJECTORY ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    ARR trajectory · 12 months actual · 12 months forecast
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    $28K → $1.14M in 12 months.
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Compounding 47% month over month from 4 to 247 workspaces. Forecast assumes
                    funnel acceleration post-Series A; bear case modelled at 28% MoM.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-8">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                      Annualised recurring revenue · USD thousands
                    </div>
                    <div className="font-display tabular-nums text-3xl text-forest-500 font-semibold">
                      $1,140K today · $7,640K forecast +12mo
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-[0.6875rem] font-mono text-mist-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-jade-500" /> Actual
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-mint-300" /> Forecast
                    </span>
                  </div>
                </div>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ARR_TRAJECTORY} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                      <defs>
                        <linearGradient id="arr-actual-fill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2FA084" stopOpacity={0.5} />
                          <stop offset="100%" stopColor="#2FA084" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="m" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                      <YAxis
                        axisLine={CHART_AXIS_LINE}
                        tick={CHART_AXIS_TICK}
                        tickLine={false}
                        tickFormatter={(v) => `$${v}K`}
                      />
                      <Tooltip
                        contentStyle={CHART_TOOLTIP_STYLE}
                        cursor={{ stroke: '#2FA084' }}
                        formatter={(v: number) => [`$${v.toLocaleString()}K`, 'ARR']}
                      />
                      <ReferenceLine x="Now" stroke="#1F6F5F" strokeDasharray="3 3" />
                      <Area
                        type="monotone"
                        dataKey="arr"
                        stroke="#2FA084"
                        strokeWidth={2.4}
                        fill="url(#arr-actual-fill)"
                        isAnimationActive
                        animationDuration={1800}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-5 pt-5 border-t border-mist-200 grid grid-cols-4 gap-4 text-xs">
                  {[
                    ['Now · ARR', '$1,140K'],
                    ['Workspaces', '247'],
                    ['Avg ARR / workspace', '$4,620'],
                    ['Median MoM', '47.0%'],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                        {k}
                      </div>
                      <div className="mt-1 font-mono tabular-nums text-forest-500 font-medium">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ TAM / SAM / SOM ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Market sizing
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    $142B opening.<br />
                    <span className="text-mist-400">$1.2B obtainable.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    The market is shifting from per-seat to AaaS pricing — incumbents have
                    pricing-structure mismatch. We are pricing-structure native.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid md:grid-cols-3 gap-4">
              {TIERS.map((m, i) => (
                <RevealOnScroll key={m.tier} delay={i * 0.08}>
                  <div
                    className={cn(
                      'rounded-2xl p-8 h-full',
                      i === 2
                        ? 'bg-gradient-to-br from-jade-500 to-forest-500 text-white shadow-[0_30px_60px_-20px_rgba(31,111,95,0.3)]'
                        : 'bg-white border border-mist-200',
                    )}
                  >
                    <div
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] uppercase tracking-[0.12em] font-medium',
                        i === 2 ? 'bg-mint-300 text-forest-900' : 'bg-mint-50 text-jade-700',
                      )}
                    >
                      {m.tier}
                    </div>
                    <div
                      className={cn(
                        'mt-5 font-display tabular-nums text-6xl font-semibold leading-none',
                        i === 2 ? 'text-white' : 'text-forest-500',
                      )}
                    >
                      $
                      <AnimatedCounter
                        to={m.value}
                        duration={1.0}
                        format={(n) => n.toFixed(m.tier === 'SOM' ? 1 : 0)}
                      />
                      {m.unit}
                    </div>
                    <div
                      className={cn(
                        'mt-2 text-[0.6875rem] uppercase tracking-[0.1em] font-mono',
                        i === 2 ? 'text-mint-300' : 'text-mist-400',
                      )}
                    >
                      {m.label}
                    </div>
                    <p
                      className={cn(
                        'mt-5 leading-relaxed text-sm',
                        i === 2 ? 'text-mint-50/90' : 'text-mist-500',
                      )}
                    >
                      {m.body}
                    </p>
                    <div
                      className={cn(
                        'mt-5 pt-4 border-t text-[0.6875rem] italic',
                        i === 2 ? 'border-mint-300/30 text-mint-300' : 'border-mist-200 text-mist-400',
                      )}
                    >
                      Source: {m.source}
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ UNIT ECONOMICS vs BENCHMARK ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Unit economics · vs SaaS benchmark
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    5× the benchmark on LTV/CAC. <span className="text-mist-400">2× on net retention.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Benchmark sourced from SaaStr 2025 enterprise-SaaS median. We outperform on
                    every input metric because AaaS pricing aligns customer value to compute.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <div className="grid lg:grid-cols-12 gap-5">
              <RevealOnScroll className="lg:col-span-8">
                <div className="rounded-2xl bg-mist-50 border border-mist-200 p-6 lg:p-8">
                  <div className="flex items-baseline justify-between mb-6">
                    <div>
                      <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                        Metric vs SaaS benchmark · indexed
                      </div>
                      <div className="font-display text-xl text-forest-500 font-semibold mt-1">
                        Us in jade · benchmark in grey
                      </div>
                    </div>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={UNIT_ECON} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                        <XAxis dataKey="metric" axisLine={CHART_AXIS_LINE} tick={{ fontSize: 11, fill: '#1F6F5F', fontFamily: 'sans-serif' }} tickLine={false} />
                        <YAxis axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                        <Tooltip
                          contentStyle={CHART_TOOLTIP_STYLE}
                          cursor={{ fill: '#C8EDD5', opacity: 0.4 }}
                        />
                        <Bar dataKey="benchmark" fill="#9CA3A0" radius={[3, 3, 0, 0]} barSize={28} />
                        <Bar dataKey="us" fill="#2FA084" radius={[3, 3, 0, 0]} barSize={28} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll className="lg:col-span-4" delay={0.1}>
                <div className="grid grid-rows-4 gap-3 h-full">
                  {[
                    ['ARPA', '$42K', 'year 1'],
                    ['CAC', '$1,800', 'founder-led + content'],
                    ['LTV', '$280K', '60-mo · net of churn'],
                    ['Magic number', '1.6', 'last 4 quarters'],
                  ].map(([k, v, sub]) => (
                    <div
                      key={k}
                      className="rounded-2xl bg-mist-50 border border-mist-200 p-5 flex items-center justify-between"
                    >
                      <div>
                        <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-400 font-mono">
                          {k}
                        </div>
                        <div className="mt-1 font-display tabular-nums text-2xl text-forest-500 font-semibold">
                          {v}
                        </div>
                        <div className="text-[0.6875rem] text-mist-400 mt-0.5">{sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* ═════════ MoM GROWTH ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Month-over-month growth rate · 12 months
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    47% MoM. <span className="text-mist-400">Median across 12 months.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-lg text-mist-500 leading-relaxed max-w-[44ch]">
                    Never below 28%. Series-A funded acceleration drives this above 60% MoM by
                    end of fiscal year if hiring plan executes.
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <div className="rounded-2xl bg-white border border-mist-200 p-6 lg:p-8">
                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-mist-400 font-mono">
                      MoM growth % · last 12 months
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display tabular-nums text-3xl font-semibold text-jade-700">
                      47.0%
                    </div>
                    <div className="text-[0.6875rem] text-mist-400 font-mono">median</div>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={MOM_GROWTH} margin={{ top: 8, right: 24, bottom: 8, left: 0 }}>
                      <XAxis dataKey="m" axisLine={CHART_AXIS_LINE} tick={CHART_AXIS_TICK} tickLine={false} />
                      <YAxis
                        axisLine={CHART_AXIS_LINE}
                        tick={CHART_AXIS_TICK}
                        tickLine={false}
                        tickFormatter={(v) => `${v}%`}
                      />
                      <Tooltip
                        contentStyle={CHART_TOOLTIP_STYLE}
                        cursor={{ stroke: '#2FA084' }}
                        formatter={(v: number) => [`${v.toFixed(1)}%`, 'MoM']}
                      />
                      <ReferenceLine y={28} stroke="#9CA3A0" strokeDasharray="3 3" />
                      <Line
                        type="monotone"
                        dataKey="rate"
                        stroke="#2FA084"
                        strokeWidth={2.4}
                        dot={{ fill: '#2FA084', r: 4, stroke: '#FFFFFF', strokeWidth: 2 }}
                        isAnimationActive
                        animationDuration={1400}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 text-[0.6875rem] font-mono text-mist-400">
                  Grey dashed line · worst-month floor (28%)
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* ═════════ RISKS ═════════ */}
        <section className="bg-white border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Top 3 risks · how we mitigate
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    What could break this. <span className="text-mist-400">And why it won't.</span>
                  </h2>
                </div>
              </div>
            </RevealOnScroll>
            <div className="grid md:grid-cols-3 gap-4">
              {RISKS.map((r, i) => (
                <RevealOnScroll key={r.title} delay={i * 0.08}>
                  <div className="rounded-2xl bg-mist-50 border border-mist-200 p-8 h-full">
                    <div className="h-10 w-10 rounded-lg bg-mist-100 text-jade-700 flex items-center justify-center mb-5">
                      <r.icon className="h-5 w-5" />
                    </div>
                    <div className="font-display text-xl text-forest-500 font-semibold leading-tight">
                      {r.title}
                    </div>
                    <p className="mt-3 text-sm text-mist-500 leading-relaxed">{r.body}</p>
                    <div className="mt-5 pt-4 border-t border-mist-200">
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-jade-700 font-mono mb-1">
                        Mitigation
                      </div>
                      <p className="text-sm text-forest-500 leading-relaxed">{r.mit}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ ROADMAP ═════════ */}
        <section className="bg-mist-100 border-b border-mist-200 py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <RevealOnScroll>
              <div className="grid lg:grid-cols-12 gap-8 mb-12 items-end">
                <div className="lg:col-span-7">
                  <div className="text-[0.6875rem] uppercase tracking-[0.14em] text-jade-700 font-mono">
                    Roadmap · 18 months
                  </div>
                  <h2 className="mt-3 font-display text-4xl lg:text-6xl font-semibold text-forest-500 leading-[0.98] tracking-tight">
                    Four ships. <span className="text-mist-400">Each opens a new wedge.</span>
                  </h2>
                </div>
              </div>
            </RevealOnScroll>

            <div className="space-y-px rounded-2xl border border-mist-200 bg-mist-200 overflow-hidden">
              {ROADMAP.map((r, i) => (
                <RevealOnScroll key={r.q} delay={i * 0.05}>
                  <div className="grid lg:grid-cols-12 gap-6 py-6 lg:py-8 bg-white px-6 lg:px-8 hover:bg-mint-50/40 transition-colors items-center">
                    <div className="lg:col-span-3 flex items-center gap-3">
                      <Calendar className="h-5 w-5 text-jade-700" aria-hidden />
                      <span className="font-display text-xl text-forest-500 font-semibold">
                        {r.q}
                      </span>
                    </div>
                    <div className="lg:col-span-7 text-lg text-mist-600 leading-snug font-display">
                      {r.m}
                    </div>
                    <div className="lg:col-span-2 lg:text-right">
                      <span className="inline-flex items-center rounded-full bg-mint-50 border border-mint-100 text-jade-700 px-3 py-1 text-[0.6875rem] uppercase tracking-[0.1em] font-medium">
                        {r.stage}
                      </span>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ CONTACT ═════════ */}
        <section className="py-32 relative overflow-hidden bg-gradient-to-tr from-forest-700 via-forest-500 to-jade-500">
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(rgba(232,247,238,0.9) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
          </div>
          <div className="mx-auto max-w-[1280px] px-6 grid lg:grid-cols-12 gap-10 items-end relative">
            <RevealOnScroll className="lg:col-span-8">
              <div className="text-[0.6875rem] uppercase tracking-[0.18em] text-mint-300 font-mono">
                Series A · open
              </div>
              <h2 className="mt-5 font-display text-5xl lg:text-7xl text-white font-semibold leading-[0.95] tracking-[-0.025em]">
                Diligence answered in <span className="text-mint-300/85">&lt; 24 hours</span>.
              </h2>
            </RevealOnScroll>
            <RevealOnScroll className="lg:col-span-4 pb-2" delay={0.1}>
              <p className="text-mint-50/85 leading-relaxed mb-7">
                Data room access. Customer reference calls. Detailed unit-economics spreadsheets.
                We respond within one business day to investors@.
              </p>
              <button
                type="button"
                onClick={() => toast.success('Diligence team notified. Expect a response within 24h.')}
                className="group inline-flex items-center gap-2 rounded-full bg-mint-500 text-forest-900 px-6 h-12 text-sm font-medium hover:bg-mint-300 transition-colors"
              >
                <Mail className="h-4 w-4" />
                investors@agentic-relationship-os.com
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </RevealOnScroll>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
